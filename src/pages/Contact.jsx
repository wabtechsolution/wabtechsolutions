import { useRef } from 'react';
import { Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import LeadForm from '../components/LeadForm';
import useReveal from '../hooks/useReveal';
import { SITE, whatsappLink } from '../lib/siteConfig';
import '../styles/Contact.css';

const Contact = () => {
  const pageRef = useRef(null);
  useReveal(pageRef);

  return (
    <div className="contact-page" ref={pageRef}>
      <Seo
        title="Contact WebTechSolution | Web & App Development in Mohali"
        description="Talk to our Mohali team about your website, app, UI/UX or academic project. Send a message and we respond within 24 hours."
        path="/contact"
      />

      <section className="contact-hero">
        <div className="contact-hero-inner rise">
          <span className="contact-tag">Get in Touch</span>
          <h1 className="contact-hero-title">
            Let's <span>talk</span>
          </h1>
          <p className="contact-hero-subtitle">Questions, ideas, or just curious? We respond within a day.</p>
        </div>
      </section>

      <div className="contact-content">
        <div className="contact-info" data-reveal="left">
          <div className="contact-about-card">
            <div className="contact-icon-badge">
              <Sparkles size={20} color="white" aria-hidden="true" />
            </div>
            <h2 className="contact-about-title">About us</h2>
            <p className="contact-about-text">
              WebTechSolution is a small studio of senior engineers and designers helping students ship academic and
              real-world projects that look and feel like production software. We treat every project — minor or major —
              with the same care: clean architecture, real tests, full docs, and a polished UI.
            </p>
            <p className="contact-about-text">
              Whether you need a viva-ready capstone or a startup MVP, we build it like it matters. Because it does.
            </p>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon-badge">
              <Mail size={20} color="white" aria-hidden="true" />
            </div>
            <div>
              <span className="contact-info-label">Email</span>
              <p className="contact-info-value">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon-badge">
              <Phone size={20} color="white" aria-hidden="true" />
            </div>
            <div>
              <span className="contact-info-label">WhatsApp</span>
              <p className="contact-info-value">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {SITE.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon-badge">
              <MapPin size={20} color="white" aria-hidden="true" />
            </div>
            <div>
              <span className="contact-info-label">Based in</span>
              <p className="contact-info-value">{SITE.location}</p>
            </div>
          </div>
        </div>

        <div className="contact-card" data-reveal="right">
          <h2 className="contact-form-title">Send us a message</h2>
          <p className="contact-form-subtitle">Fill in the form and we'll get back within 24 hours</p>
          <LeadForm variant="contact" />
        </div>
      </div>
    </div>
  );
};

export default Contact;
