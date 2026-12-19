// Single source of truth for business details used across the UI and SEO tags.
// Override any value with a VITE_* variable (see .env.example) - no code edits needed.
const env = import.meta.env;
const val = (v) => (typeof v === 'string' ? v.trim() : '');

export const SITE = {
  name: 'crowntechstudio',
  url: (val(env.VITE_SITE_URL) || 'https://crowntechstudio.co.in').replace(/\/+$/, ''),
  email: val(env.VITE_CONTACT_EMAIL) || 'contact.crowntechstudio@gmail.com',
  phone: val(env.VITE_CONTACT_PHONE) || '+91 90566 58330',
  whatsapp: (val(env.VITE_WHATSAPP_NUMBER) || '919056658330').replace(/\D/g, ''),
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
