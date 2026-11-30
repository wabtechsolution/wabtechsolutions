import { cleanMessage, cleanText, normalizePhone } from './validation';

/**
 * Lead submission (frontend-only architecture)
 * ------------------------------------------------
 * The browser POSTs JSON to a Google Apps Script web app (apps-script/Code.gs). That script - NOT this
 * bundle - holds every secret (Sheet ID, admin email, WhatsApp token) in Script Properties, re-validates
 * the data, appends the Google Sheet row, sends the HTML email and the WhatsApp message.
 * Nothing sensitive is ever shipped to the browser. The only public value is the endpoint URL.
 */
const ENDPOINT = (import.meta.env.VITE_LEAD_ENDPOINT || '').trim();

const COOLDOWN_MS = 30_000; // minimum gap between successful submissions from one browser
const MIN_FILL_MS = 1_200; // humans cannot fill + send faster than this
const TIMEOUT_MS = 20_000;
const STORAGE_KEY = 'wts:lastLeadAt';

export class LeadError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const lastSent = {
  get() {
    try {
      return Number(localStorage.getItem(STORAGE_KEY)) || 0;
    } catch {
      return 0;
    }
  },
  mark() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* private mode - ignore */
    }
  },
};

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const sanitize = (values) => ({
  name: cleanText(values.name),
  email: cleanText(values.email).toLowerCase(),
  phone: normalizePhone(values.phone),
  company: cleanText(values.company),
  service: cleanText(values.service),
  projectType: cleanText(values.projectType),
  budget: cleanText(values.budget),
  timeline: cleanText(values.timeline),
  message: cleanMessage(values.message),
});

export async function submitLead({ formType, values, startedAt, honeypot }) {
  // Bot traps: answer "success" so scripts learn nothing, but send nothing.
  if (honeypot) return { ok: true, silent: true };
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) return { ok: true, silent: true };

  if (Date.now() - lastSent.get() < COOLDOWN_MS) {
    throw new LeadError('cooldown', 'Please wait a few seconds before sending another request.');
  }
  if (!ENDPOINT) throw new LeadError('config', 'VITE_LEAD_ENDPOINT is not configured.');

  const body = JSON.stringify({
    formType,
    ...sanitize(values),
    page: window.location.pathname,
    submissionId: newId(), // lets the script ignore accidental repeats
    clientTime: new Date().toISOString(),
  });
  // text/plain keeps this a "simple" request: no CORS pre-flight, which Apps Script cannot answer.
  const headers = { 'Content-Type': 'text/plain;charset=utf-8' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let response;
    try {
      response = await fetch(ENDPOINT, { method: 'POST', headers, body, signal: controller.signal });
    } catch (err) {
      if (err?.name === 'AbortError') throw new LeadError('timeout', 'Request timed out.');
      // Response unreadable (CORS/redirect quirk). Fire once more in no-cors mode; the script de-duplicates
      // by submissionId, so a double delivery cannot create a double lead.
      await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers, body, signal: controller.signal });
      lastSent.mark();
      return { ok: true, opaque: true };
    }

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.ok) throw new LeadError('server', data?.error || `HTTP ${response.status}`);

    lastSent.mark();
    return { ok: true };
  } finally {
    clearTimeout(timer);
  }
}
