// Shared validation + sanitising helpers. The Apps Script re-validates everything server-side;
// this layer exists for fast, friendly feedback done.
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const cleanText = (v) => String(v ?? '').replace(CONTROL_CHARS, '').replace(/\s+/g, ' ').trim();

export const cleanMessage = (v) =>
  String(v ?? '')
    .replace(CONTROL_CHARS, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const normalizePhone = (v) => String(v ?? '').replace(/[\s\-().]/g, '');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?\d{10,15}$/;
const LINK_RE = /(https?:\/\/|www\.)\S+/gi;

export function validateField(field, raw) {
  const value = field.type === 'textarea' ? cleanMessage(raw) : cleanText(raw);

  if (!value) return field.required ? `${field.label} is required.` : '';

  if (field.minLength && value.length < field.minLength)
    return `${field.label} must be at least ${field.minLength} characters.`;
  if (field.maxLength && value.length > field.maxLength)
    return `${field.label} must be ${field.maxLength} characters or fewer.`;

  if (field.type === 'email' && !EMAIL_RE.test(value)) return 'Please enter a valid email address.';
  if (field.type === 'tel' && !PHONE_RE.test(normalizePhone(value)))
    return 'Please enter a valid phone number (10-15 digits, e.g. +91 98765 43210).';
  if (field.type === 'select' && field.options && !field.options.includes(value))
    return 'Please choose one of the listed options.';
  if (field.type === 'textarea' && (value.match(LINK_RE) || []).length > 2)
    return 'Please remove extra links from your message.';

  return '';
}

export function validateAll(fields, values) {
  const errors = {};
  fields.forEach((field) => {
    const message = validateField(field, values[field.name]);
    if (message) errors[field.name] = message;
  });
  return errors;
}
