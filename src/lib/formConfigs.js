import { serviceData } from '../data/serviceData';

export const SERVICE_OPTIONS = [...serviceData.map((s) => s.title), 'Other'];
export const PROJECT_TYPE_OPTIONS = [
  'Final-year / major project',
  'Minor / semester project',
  'Business website',
  'Web application',
  'Mobile app',
  'UI/UX design',
  'Other',
];
export const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 - ₹25,000',
  '₹25,000 - ₹50,000',
  '₹50,000 - ₹1,00,000',
  'Above ₹1,00,000',
  'Not sure yet',
];
export const TIMELINE_OPTIONS = ['Urgent (under 1 week)', '1-2 weeks', '2-4 weeks', '1-2 months', 'Flexible'];

const NAME = { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'John Doe', autoComplete: 'name', minLength: 2, maxLength: 80, half: true };
const EMAIL = { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'john@example.com', autoComplete: 'email', inputMode: 'email', maxLength: 254, half: true };
const PHONE = { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210', autoComplete: 'tel', inputMode: 'tel', maxLength: 20, half: true };
const COMPANY = { name: 'company', label: 'Company / Business Name', type: 'text', placeholder: 'Optional', autoComplete: 'organization', maxLength: 120, half: true };
const SERVICE = { name: 'service', label: 'Service', type: 'select', placeholder: 'Select a service', options: SERVICE_OPTIONS, half: true };
const PROJECT_TYPE = { name: 'projectType', label: 'Project Type', type: 'select', placeholder: 'Select project type', options: PROJECT_TYPE_OPTIONS, half: true };
const BUDGET = { name: 'budget', label: 'Budget', type: 'select', placeholder: 'Select a budget range', options: BUDGET_OPTIONS, half: true };
const TIMELINE = { name: 'timeline', label: 'Expected Timeline', type: 'select', placeholder: 'Select a timeline', options: TIMELINE_OPTIONS, half: true };
const MESSAGE = { name: 'message', label: 'Message', type: 'textarea', required: true, rows: 5, minLength: 10, maxLength: 2000, placeholder: 'Tell us about your project...' };

export const FORM_CONFIGS = {
  contact: {
    formType: 'Contact',
    submitLabel: 'Send Message',
    submittingLabel: 'Sending...',
    fields: [NAME, EMAIL, PHONE, COMPANY, { ...SERVICE, label: 'Service Interested In', half: false }, MESSAGE],
  },
  quote: {
    formType: 'Quote Request',
    submitLabel: 'Submit Request',
    submittingLabel: 'Submitting...',
    fields: [
      NAME,
      EMAIL,
      { ...PHONE, required: true },
      COMPANY,
      { ...SERVICE, required: true },
      PROJECT_TYPE,
      BUDGET,
      TIMELINE,
      { ...MESSAGE, label: 'Project Description', placeholder: 'Describe what you want to build, key features, deadlines...' },
    ],
  },
  consultation: {
    formType: 'Consultation Request',
    submitLabel: 'Book Free Consultation',
    submittingLabel: 'Submitting...',
    fields: [
      NAME,
      EMAIL,
      { ...PHONE, required: true },
      { ...SERVICE, required: true },
      { ...BUDGET, half: false },
      { ...MESSAGE, label: 'Project Description' },
    ],
  },
};
