// Single source of truth for business details used across the UI and SEO tags.
// Override any value with a VITE_* variable (see .env.example) - no code edits needed.
const env = import.meta.env;
const val = (v) => (typeof v === 'string' ? v.trim() : '');

export const SITE = {
  name: 'WebTechSolution',
  url: (val(env.SITE_URL) || 'https://webtechsolution.in').replace(/\/+$/, ''),
  email: val(env.CONTACT_EMAIL) || 'wabtechsolution2026@gmail.com',
  phone: val(env.CONTACT_PHONE) || '+91 7508907832',
  whatsapp: (val(env.WHATSAPP_NUMBER) || '+91 7508907832').replace(/\D/g, ''),
  location: 'Mohali, Punjab',
  // Footer only renders the networks you actually fill in (no dead links to instagram.com etc.)
  social: {
    instagram: val(env.SOCIAL_INSTAGRAM),
    twitter: val(env.SOCIAL_TWITTER),
    linkedin: val(env.SOCIAL_LINKEDIN),
    github: val(env.SOCIAL_GITHUB),
  },
};

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
