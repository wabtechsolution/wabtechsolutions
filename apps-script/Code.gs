/**
 * WebTechSolution - lead handler (Google Apps Script web app)
 *
 * Flow:  React form -> doPost -> validate -> Google Sheet row -> HTML email -> WhatsApp Cloud API
 *
 * ALL secrets live in Project Settings > Script Properties (never in the React app):
 *   ADMIN_EMAIL                 where lead emails go                       (required for email)
 *   SHEET_ID                    spreadsheet ID (omit if script is bound to the sheet)
 *   SHEET_NAME                  tab name, default "Leads"
 *   WHATSAPP_ACCESS_TOKEN       Meta permanent/system-user token           (optional)
 *   WHATSAPP_PHONE_NUMBER_ID    Meta phone-number ID                       (optional)
 *   WHATSAPP_RECIPIENT_NUMBER   admin number, digits only, e.g. 9198xxxxxxx (optional)
 *   WHATSAPP_TEMPLATE_NAME      approved template (needed to message the admin outside the 24h window)
 *   WHATSAPP_TEMPLATE_LANG      default "en"
 *   WHATSAPP_API_VERSION        default "v23.0"
 * Any channel without its properties is skipped, never an error.
 */

var HEADERS = ['Timestamp', 'Form Type', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Project Type',
  'Budget', 'Timeline', 'Message', 'Status', 'Page', 'Lead ID', 'Notifications'];
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var PHONE_RE = /^\+?\d{10,15}$/;
var FORM_TYPES = ['Contact', 'Quote Request', 'Consultation Request'];
var MAX_PER_EMAIL_PER_HOUR = 3;

function doGet() {
  return json_({ ok: true, service: 'webtechsolution-leads' });
}

function doPost(e) {
  try {
    var body = e && e.postData && e.postData.contents;
    if (!body) return json_({ ok: false, error: 'empty' });
    if (body.length > 12000) return json_({ ok: false, error: 'too_large' });

    var raw;
    try { raw = JSON.parse(body); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }

    if (raw.website) return json_({ ok: true }); // honeypot filled: pretend success

    var lead = normalize_(raw);
    var problem = validate_(lead);
    if (problem) return json_({ ok: false, error: problem });

    var cache = CacheService.getScriptCache();
    if (cache.get('lead:' + lead.id)) return json_({ ok: true, duplicate: true });
    if (rateLimited_(cache, lead.email)) return json_({ ok: false, error: 'rate_limited' });

    var results = { sheet: 'failed', email: 'failed', whatsapp: 'failed' };
    var row = 0;

    results.sheet = attempt_('sheet', function () { row = saveToSheet_(lead); });
    results.email = attempt_('email', function () { return sendEmail_(lead); });
    results.whatsapp = attempt_('whatsapp', function () { return sendWhatsApp_(lead); });

    if (row) {
      attempt_('status', function () {
        getSheet_().getRange(row, HEADERS.length).setValue(
          'sheet:' + results.sheet + ' email:' + results.email + ' whatsapp:' + results.whatsapp);
      });
    }

    var delivered = results.sheet === 'ok' || results.email === 'ok' || results.whatsapp === 'ok';
    if (delivered) cache.put('lead:' + lead.id, '1', 21600);
    return json_(delivered ? { ok: true } : { ok: false, error: 'unavailable' });
  } catch (err) {
    console.error('doPost fatal: ' + err);
    return json_({ ok: false, error: 'server' });
  }
}

/* ---------- helpers ---------- */

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function prop_(key) {
  return (PropertiesService.getScriptProperties().getProperty(key) || '').trim();
}

// Runs one channel; one failure never blocks the others. Logs the detail, returns only a status word.
function attempt_(name, fn) {
  try {
    return fn() || 'ok';
  } catch (err) {
    console.error(name + ' failed: ' + err);
    return 'failed';
  }
}

function str_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
}
function oneLine_(v, max) { return str_(v, max).replace(/\s+/g, ' '); }

function normalize_(r) {
  return {
    id: oneLine_(r.submissionId, 64) || Utilities.getUuid(),
    formType: oneLine_(r.formType, 40),
    name: oneLine_(r.name, 80),
    email: oneLine_(r.email, 254).toLowerCase(),
    phone: oneLine_(r.phone, 20).replace(/[\s\-().]/g, ''),
    company: oneLine_(r.company, 120),
    service: oneLine_(r.service, 80),
    projectType: oneLine_(r.projectType, 80),
    budget: oneLine_(r.budget, 80),
    timeline: oneLine_(r.timeline, 80),
    message: str_(r.message, 2000),
    page: oneLine_(r.page, 120)
  };
}

function validate_(l) {
  if (FORM_TYPES.indexOf(l.formType) === -1) return 'invalid_form';
  if (l.name.length < 2) return 'invalid_name';
  if (!EMAIL_RE.test(l.email)) return 'invalid_email';
  if (l.phone && !PHONE_RE.test(l.phone)) return 'invalid_phone';
  if (l.formType !== 'Contact' && !l.phone) return 'invalid_phone';
  if (l.message.length < 10) return 'invalid_message';
  return '';
}

function rateLimited_(cache, email) {
  var key = 'rl:' + email;
  var count = Number(cache.get(key) || 0);
  if (count >= MAX_PER_EMAIL_PER_HOUR) return true;
  cache.put(key, String(count + 1), 3600);
  return false;
}

// Stops spreadsheet formula injection ("=HYPERLINK(...)" typed into a form field).
function cell_(v) {
  v = String(v || '');
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function now_() {
  return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
}

function getSheet_() {
  var id = prop_('SHEET_ID');
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  var name = prop_('SHEET_NAME') || 'Leads';
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function saveToSheet_(l) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var sheet = getSheet_();
    sheet.appendRow([now_(), l.formType, cell_(l.name), cell_(l.email), cell_(l.phone), cell_(l.company),
      cell_(l.service), cell_(l.projectType), cell_(l.budget), cell_(l.timeline), cell_(l.message),
      'New', l.page, l.id, '']);
    return sheet.getLastRow();
  } finally {
    lock.releaseLock();
  }
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function details_(l) {
  return [['Form Type', l.formType], ['Name', l.name], ['Email', l.email], ['Phone', l.phone],
    ['Company', l.company], ['Service', l.service], ['Project Type', l.projectType],
    ['Budget', l.budget], ['Timeline', l.timeline], ['Page', l.page]]
    .filter(function (r) { return r[1]; });
}

function sendEmail_(l) {
  var to = prop_('ADMIN_EMAIL');
  if (!to) return 'skipped';
  var ts = now_() + ' IST';
  var rows = details_(l).map(function (r) {
    return '<tr><td style="padding:8px 12px;color:#6b7280;border-bottom:1px solid #eee;white-space:nowrap">' + esc_(r[0]) +
      '</td><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600">' + esc_(r[1]) + '</td></tr>';
  }).join('');
  var html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">' +
    '<div style="background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;padding:20px 24px"><h2 style="margin:0">New Website Lead</h2>' +
    '<p style="margin:6px 0 0;opacity:.9">' + esc_(l.formType) + ' &middot; ' + esc_(ts) + '</p></div>' +
    '<table style="width:100%;border-collapse:collapse;font-size:14px">' + rows + '</table>' +
    '<div style="padding:16px 24px"><p style="margin:0 0 6px;color:#6b7280;font-size:13px">Message</p>' +
    '<p style="margin:0;white-space:pre-wrap;line-height:1.6">' + esc_(l.message) + '</p></div></div>';
  var plain = 'New Website Lead\n' + details_(l).map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') +
    '\n\nMessage:\n' + l.message + '\n\nTimestamp: ' + ts;
  MailApp.sendEmail({
    to: to,
    subject: 'New ' + l.formType + ' - ' + l.name,
    replyTo: l.email,
    name: 'WebTechSolution Website',
    htmlBody: html,
    body: plain
  });
}

function flat_(s, max) {
  return String(s || '').replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max || 900);
}

function sendWhatsApp_(l) {
  var token = prop_('WHATSAPP_ACCESS_TOKEN');
  var phoneId = prop_('WHATSAPP_PHONE_NUMBER_ID');
  var to = prop_('WHATSAPP_RECIPIENT_NUMBER').replace(/\D/g, '');
  if (!token || !phoneId || !to) return 'skipped';

  var template = prop_('WHATSAPP_TEMPLATE_NAME');
  var payload;
  if (template) {
    // Template messages are required to reach the admin outside WhatsApp's 24-hour customer-service window.
    var summary = [l.service, l.projectType, l.budget, l.timeline, l.message].filter(Boolean).join(' | ');
    var params = [l.formType, l.name, l.email + (l.phone ? ' / ' + l.phone : ''), summary].map(function (t) {
      return { type: 'text', text: flat_(t) };
    });
    payload = { messaging_product: 'whatsapp', to: to, type: 'template',
      template: { name: template, language: { code: prop_('WHATSAPP_TEMPLATE_LANG') || 'en' },
        components: [{ type: 'body', parameters: params }] } };
  } else {
    var text = '\uD83D\uDE80 New Website Lead\n\nForm: ' + l.formType + '\n\nName: ' + l.name + '\nEmail: ' + l.email +
      (l.phone ? '\nPhone: ' + l.phone : '') + (l.company ? '\n\nCompany: ' + l.company : '') +
      '\n' + (l.service ? '\nService: ' + l.service : '') + (l.projectType ? '\nProject Type: ' + l.projectType : '') +
      (l.budget ? '\nBudget: ' + l.budget : '') + (l.timeline ? '\nTimeline: ' + l.timeline : '') +
      '\n\nMessage:\n' + l.message + '\n\nTimestamp:\n' + now_() + ' IST';
    payload = { messaging_product: 'whatsapp', to: to, type: 'text', text: { preview_url: false, body: text.slice(0, 4000) } };
  }

  var version = prop_('WHATSAPP_API_VERSION') || 'v23.0';
  var res = UrlFetchApp.fetch('https://graph.facebook.com/' + version + '/' + phoneId + '/messages', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  var code = res.getResponseCode();
  if (code < 200 || code >= 300) throw new Error('WhatsApp API ' + code + ': ' + res.getContentText().slice(0, 300));
}

/* ---------- run these from the editor ---------- */

// Creates the sheet + headers and triggers the permission prompts (Sheets, Gmail, external requests).
function setup() {
  getSheet_();
  console.log('Sheet ready. Now Deploy > New deployment > Web app.');
}

// Sends a fake lead through every channel so you can verify the sheet row, email and WhatsApp.
function testSubmission() {
  var out = doPost({ postData: { contents: JSON.stringify({
    formType: 'Quote Request', name: 'Test Lead', email: 'test@example.com', phone: '+919876543210',
    company: 'ABC Technologies', service: 'Web Development', projectType: 'Business Website',
    budget: '₹50,000 - ₹1,00,000', timeline: '1-2 weeks', message: 'I need a website for my business.',
    page: '/quotes', submissionId: Utilities.getUuid()
  }) } });
  console.log(out.getContent());
}
