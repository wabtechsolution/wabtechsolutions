// Single source of truth for business details used across the UI and SEO tags.
// Override any value with a VITE_* variable (see .env.example) - no code edits needed.
const env = import.meta.env;
const val = (v) => (typeof v === 'string' ? v.trim() : '');

export const SITE = {
  name: 'WebTechSolution',
  url: (val(env.VITE_SITE_URL) || 'https://webtechsolution.in').replace(/\/+$/, ''),
  email: val(env.VITE_CONTACT_EMAIL) || 'contact@webtechsolution.in',
  phone: val(env.VITE_CONTACT_PHONE) || '+91 98765 43210',
  whatsapp: (val(env.VITE_WHATSAPP_NUMBER) || '919876543210').replace(/\D/g, ''),
  location: 'Mohali, Punjab',
  // Footer only renders the networks you actually fill in (no dead links to instagram.com etc.)
  social: {
    instagram: val(env.VITE_SOCIAL_INSTAGRAM),
    twitter: val(env.VITE_SOCIAL_TWITTER),
    linkedin: val(env.VITE_SOCIAL_LINKEDIN),
    github: val(env.VITE_SOCIAL_GITHUB),
  },
};

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
