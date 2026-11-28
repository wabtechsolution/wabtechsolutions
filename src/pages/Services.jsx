import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, CodeXml, GraduationCap, Palette, Smartphone } from 'lucide-react';
import Seo from '../components/Seo';
import useReveal from '../hooks/useReveal';
import { serviceData } from '../data/serviceData';
import '../styles/Service.css';

const ICONS = { CodeXml, Smartphone, GraduationCap, Palette };

// Rendered from serviceData: one source of truth with the detail pages (also fixes the UI/UX card, which
// previously showed the Academic Projects feature list).
const Services = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Web, App, UI/UX & Academic Project Services | WebTechSolution"
        description="Web development, cross-platform app development, UI/UX design and final-year academic projects from a Mohali studio — production-grade code, documentation and viva prep."
        path="/services"
      />

      <section className="svc-hero">
        <div className="container rise">
          <p className="svc-pill">Our Services</p>
          <h1 className="svc-title">
            Everything you need to <span className="svc-gradient">Ship a Winning Project</span>
          </h1>
          <p className="svc-sub">Pick a domain — get a polished, production-grade build with full documentation.</p>
        </div>
      </section>

      <section className="container svc-list" aria-label="Services">
        {serviceData.map((service, i) => {
          const Icon = ICONS[service.icon];
          return (
            <article key={service.id} className="svc-card" data-reveal>
              <div className="svc-intro">
                <div className={`svc-icon svc-icon--${i + 1}`}>
                  <Icon color="white" size={26} aria-hidden="true" />
                </div>
                <h2 className="svc-name">{service.title}</h2>
                <p className="svc-desc">{service.subtitle}</p>
                <Link className="svc-link" to={`/services/${service.slug}`}>
                  View Full Details
                  <span className="visually-hidden"> for {service.title}</span>
                  <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>

              <div>
                <h3 className="svc-label">Features</h3>
                <ul className="svc-features">
                  {service.features.slice(0, 5).map((feature) => (
                    <li key={feature}>
                      <Check size={16} color="rgb(31, 190, 222)" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="svc-label">Technologies</h3>
                <ul className="svc-tags">
                  {service.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};

export default Services;
