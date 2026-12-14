import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import Seo from '../components/Seo';
import LeadForm from '../components/LeadForm';
import useReveal from '../hooks/useReveal';
import { serviceData } from '../data/serviceData';
import '../styles/Quotes.css';

const PERKS = ['No upfront payment to start', '100% confidential', 'Free revisions & viva help', 'Fixed price, no surprises'];

const Quotes = () => {
  const pageRef = useRef(null);
  useReveal(pageRef);

  // /quotes?service=webdevelopment pre-selects the service (used by links from service pages)
  const [params] = useSearchParams();
  const slug = (params.get('service') || '').toLowerCase();
  const preselected = serviceData.find((s) => s.slug === slug);

  return (
    <div className="qt-page" ref={pageRef}>
      <Seo
        title="Get a Free Quote | Web, App & Project Development | Crown Tech Studio"
        description="Tell us about your project and get a fixed-price proposal, timeline and deliverables within 24 hours. No upfront payment, no obligation."
        path="/quotes"
      />

      <div className="qt-wrap">
        <div className="qt-intro" data-reveal="left">
          <p className="qt-pill">Free Consultation</p>
          <h1 className="qt-title">
            Request a <span>Custom quote</span>
          </h1>
          <p className="qt-lead">
            Tell us about your project. We'll respond within 24 hours with a proposal, timeline and fixed price — no
            obligation.
          </p>
          <ul className="qt-perks">
            {PERKS.map((perk) => (
              <li key={perk}>
                <span className="qt-check">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="qt-card" data-reveal="right">
          <h2 className="qt-card-title">Your project details</h2>
          <LeadForm key={preselected?.slug || 'default'} variant="quote" defaultValues={{ service: preselected?.title }} />
        </div>
      </div>
    </div>
  );
};

export default Quotes;
