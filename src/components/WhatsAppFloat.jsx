import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../lib/siteConfig';
import '../styles/WhatsAppFloat.css';

// Inline icon instead of a third-party image: one less request, no layout shift, works offline.
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hi WebTechSolution! I would like to know more about your services.')}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}
