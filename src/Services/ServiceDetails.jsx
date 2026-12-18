// import { useId, useRef, useState } from "react";
// import { Link, Navigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   ChevronDown,
//   CodeXml,
//   GraduationCap,
//   Package,
//   Palette,
//   Smartphone,
//   Sparkles,
//   Wrench,
// } from "lucide-react";
// import Seo from "../components/Seo";
// import LeadForm from "../components/LeadForm";
// import ProcessTimeline from "../components/ProcessTimeline";
// import NotFound from "../pages/NotFound";
// import useReveal from "../hooks/useReveal";
// import { serviceData } from "../data/serviceData";
// import { SITE, absoluteUrl } from "../lib/siteConfig";
// import "../Servicestyles/ServiceDetails.css";

// const ICONS = { CodeXml, Smartphone, GraduationCap, Palette };
// const ICON_TONES = {
//   CodeXml: "a",
//   Smartphone: "a",
//   GraduationCap: "b",
//   Palette: "c",
// };
// const smallImage = (url) => url.replace("w=1200", "w=800");

// const FaqItem = ({ question, answer }) => {
//   const [open, setOpen] = useState(false);
//   const id = useId();
//   return (
//     <div className={`sd-faq${open ? " is-open" : ""}`}>
//       <h3>
//         <button
//           type="button"
//           id={`${id}-q`}
//           className="sd-faq-q"
//           aria-expanded={open}
//           aria-controls={`${id}-a`}
//           onClick={() => setOpen((o) => !o)}
//         >
//           {question}
//           <ChevronDown size={18} aria-hidden="true" />
//         </button>
//       </h3>
//       <div
//         id={`${id}-a`}
//         role="region"
//         aria-labelledby={`${id}-q`}
//         className="sd-faq-a"
//       >
//         <div>
//           <p>{answer}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ServiceDetails = () => {
//   const { slug = "" } = useParams();
//   const pageRef = useRef(null);
//   useReveal(pageRef);

//   // const service = serviceData.find((item) => item.slug === slug.toLowerCase());
//   // const service = serviceData.find((item) => item.id === slug.toLowerCase());
//   // const service = serviceData.find((item) => item.id === slug.toLowerCase());
//   const service = serviceData.find(
//   (item) => item.slug === slug.toLowerCase()
// );
//  console.log("URL SLUG:", slug);
// console.log("SERVICE DATA:", serviceData);
// console.log("MATCHED SERVICE:", service);
//   if (!service) return <NotFound />;
//   // /services/WebDevelopment -> /services/webdevelopment (one canonical URL per page)
//   // if (slug !== service.slug) return <Navigate to={`/services/${service.slug}`} replace />;
 
//   if (slug !== service.id)
//     return <Navigate to={`/services/${service.id}`} replace />;

//   const MainIcon = ICONS[service.icon];
//   const others = serviceData.filter((item) => item.slug !== service.slug);
//   // const path = `/services/${service.slug}`;
//   const path = `/services/${service.id}`;

//   const jsonLd = [
//     {
//       "@context": "https://schema.org",
//       "@type": "Service",
//       name: service.title,
//       serviceType: service.title,
//       description: service.subtitle,
//       url: absoluteUrl(path),
//       areaServed: { "@type": "Country", name: "India" },
//       provider: {
//         "@type": "ProfessionalService",
//         name: SITE.name,
//         url: SITE.url,
//       },
//     },
//     {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       itemListElement: [
//         {
//           "@type": "ListItem",
//           position: 1,
//           name: "Home",
//           item: absoluteUrl("/"),
//         },
//         {
//           "@type": "ListItem",
//           position: 2,
//           name: "Services",
//           item: absoluteUrl("/services"),
//         },
//         {
//           "@type": "ListItem",
//           position: 3,
//           name: service.title,
//           item: absoluteUrl(path),
//         },
//       ],
//     },
//     {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       mainEntity: service.faqs.map((f) => ({
//         "@type": "Question",
//         name: f.question,
//         acceptedAnswer: { "@type": "Answer", text: f.answer },
//       })),
//     },
//   ];

//   return (
//     <div ref={pageRef}>
//       <Seo
//         title={`${service.title} Services in India | ${SITE.name}`}
//         description={`${service.subtitle} Free consultation and a fixed-price quote within 24 hours.`}
//         path={path}
//         jsonLd={jsonLd}
//       />

//       {/* ───────── Hero ───────── */}
//       <section className="sd-hero">
//         <div className="container rise">
//           <Link to="/services" className="sd-back">
//             <ArrowLeft size={20} aria-hidden="true" /> Back to services
//           </Link>
//           <div className="sd-badge-row">
//             <span className="sd-icon">
//               <MainIcon color="white" size={26} aria-hidden="true" />
//             </span>
//             <span className="sd-pill">{service.heroTag}</span>
//           </div>
//           <h1 className="sd-title">{service.title}</h1>
//           <p className="sd-sub">{service.subtitle}</p>
//           <div className="sd-actions">
//             <a href="#consultation" className="sd-btn sd-btn--primary">
//               Get consultation <ArrowRight size={20} aria-hidden="true" />
//             </a>
//             <a href="#portfolio" className="sd-btn sd-btn--ghost">
//               View Projects
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* ───────── Features / Tech / Deliverables ───────── */}
//       <section className="container sd-section">
//         <div className="sd-cards">
//           <div className="sd-card" data-reveal>
//             <span className="sd-card-icon sd-card-icon--1">
//               <Sparkles
//                 color="rgb(116, 61, 245)"
//                 strokeWidth={1.5}
//                 aria-hidden="true"
//               />
//             </span>
//             <h2>Features</h2>
//             <ul className="sd-list">
//               {service.features.map((item) => (
//                 <li key={item}>
//                   <Check
//                     size={18}
//                     color="rgb(130, 81, 245)"
//                     aria-hidden="true"
//                   />
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="sd-card" data-reveal>
//             <span className="sd-card-icon sd-card-icon--2">
//               <Wrench
//                 color="rgb(8, 145, 178)"
//                 strokeWidth={1.5}
//                 aria-hidden="true"
//               />
//             </span>
//             <h2>Technologies</h2>
//             <ul className="sd-tags">
//               {service.technologies.map((tech) => (
//                 <li key={tech}>{tech}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="sd-card" data-reveal>
//             <span className="sd-card-icon sd-card-icon--3">
//               <Package
//                 color="rgb(219, 39, 119)"
//                 strokeWidth={1.5}
//                 aria-hidden="true"
//               />
//             </span>
//             <h2>Deliverables</h2>
//             <ul className="sd-list">
//               {service.deliverables.map((item) => (
//                 <li key={item}>
//                   <span className="sd-tick">
//                     <Check
//                       size={11}
//                       strokeWidth={3}
//                       color="rgb(219, 39, 119)"
//                       aria-hidden="true"
//                     />
//                   </span>
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* ───────── Process ───────── */}
//       <section className="container sd-section sd-center">
//         <div data-reveal>
//           <p className="sd-pill sd-pill--outline">Process</p>
//           <h2 className="sd-h2">
//             How it <span className="sd-gradient">works</span>
//           </h2>
//         </div>
//         <ProcessTimeline steps={service.steps} />
//       </section>

//       {/* ───────── Portfolio ───────── */}
//       <section className="container sd-section sd-center" id="portfolio">
//         <div data-reveal>
//           <p className="sd-pill sd-pill--outline">Portfolio</p>
//           <h2 className="sd-h2">
//             Recent <span className="sd-gradient">{service.title}</span> work
//           </h2>
//         </div>
//         <ul className="sd-works">
//           {service.portfolio.map((project) => (
//             <li key={project.title} className="sd-work" data-reveal>
//               <img
//                 src={smallImage(project.image)}
//                 alt={`${project.title} project preview`}
//                 width="800"
//                 height="560"
//                 loading="lazy"
//                 decoding="async"
//               />
//               <div className="sd-work-overlay" />
//               <div className="sd-work-content">
//                 <h3>{project.title}</h3>
//                 <div className="sd-work-tags">
//                   {project.tags.map((tag) => (
//                     <span key={tag}>{tag}</span>
//                   ))}
//                 </div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </section>

//       {/* ───────── FAQ ───────── */}
//       <section className="container sd-section sd-center">
//         <div data-reveal>
//           <p className="sd-pill sd-pill--outline">FAQ</p>
//           <h2 className="sd-h2">
//             Common <span className="sd-gradient">questions</span>
//           </h2>
//         </div>
//         <div className="sd-faqs">
//           {service.faqs.map((faq) => (
//             <FaqItem
//               key={faq.question}
//               question={faq.question}
//               answer={faq.answer}
//             />
//           ))}
//         </div>
//       </section>

//       {/* ───────── Consultation form ───────── */}
//       <section className="container sd-section sd-center" id="consultation">
//         <div data-reveal>
//           <p className="sd-pill sd-pill--outline">Get in touch</p>
//           <h2 className="sd-h2">
//             Book a free <span className="sd-gradient">consultation</span>
//           </h2>
//           <p className="sd-form-sub">{service.consultationText}</p>
//         </div>
//         <div className="sd-form-card">
//           {/* <LeadForm key={service.slug} variant="consultation" defaultValues={{ service: service.title }} /> */}
//           <LeadForm
//             key={service.id}
//             variant="consultation"
//             defaultValues={{ service: service.title }}
//           />
//         </div>
//       </section>

//       {/* ───────── Other services ───────── */}
//       <section className="container sd-section sd-center sd-last">
//         <h2 className="sd-h3">Explore other services</h2>
//         <ul className="sd-others">
//           {others.map((item) => {
//             const Icon = ICONS[item.icon];
//             return (
//               // <li key={item.slug}>
//               //   <Link to={`/services/${item.slug}`} className="sd-other">
//               <li key={item.id}>
//                 <Link to={`/services/${item.id}`} className="sd-other">
//                   <span
//                     className={`sd-other-icon sd-other-icon--${ICON_TONES[item.icon]}`}
//                   >
//                     <Icon size={22} color="white" aria-hidden="true" />
//                   </span>
//                   <h3>{item.title}</h3>
//                   <p>{item.tagline}</p>
//                   <span className="sd-other-link">
//                     Explore <ArrowRight size={16} aria-hidden="true" />
//                   </span>
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>
//       </section>
//     </div>
//   );
// };

// export default ServiceDetails;



import { useId, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CodeXml,
  GraduationCap,
  Package,
  Palette,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

import Seo from "../components/Seo";
import LeadForm from "../components/LeadForm";
import ProcessTimeline from "../components/ProcessTimeline";
import NotFound from "../pages/NotFound";
import useReveal from "../hooks/useReveal";
import { serviceData } from "../data/serviceData";
import { SITE, absoluteUrl } from "../lib/siteConfig";
import "../Servicestyles/ServiceDetails.css";

const ICONS = {
  CodeXml,
  Smartphone,
  GraduationCap,
  Palette,
};

const ICON_TONES = {
  CodeXml: "a",
  Smartphone: "a",
  GraduationCap: "b",
  Palette: "c",
};

const smallImage = (url) =>
  url ? url.replace("w=1200", "w=800") : "";

const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={`sd-faq${open ? " is-open" : ""}`}>
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          className="sd-faq-q"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((current) => !current)}
        >
          {question}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      </h3>

      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className="sd-faq-a"
      >
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
};

const ServiceDetails = () => {
  const { slug = "" } = useParams();
  const pageRef = useRef(null);

  useReveal(pageRef);

  // Find service using its URL slug
  const service = serviceData.find(
    (item) => item.slug === slug.toLowerCase()
  );

  // Invalid slug
  if (!service) {
    return <NotFound />;
  }

  // Always redirect to the canonical slug URL
  if (slug !== service.slug) {
    return <Navigate to={`/services/${service.slug}`} replace />;
  }

  const MainIcon = ICONS[service.icon];
  const others = serviceData.filter(
    (item) => item.slug !== service.slug
  );

  // Canonical SEO path
  const path = `/services/${service.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.subtitle,
      url: absoluteUrl(path),
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "ProfessionalService",
        name: SITE.name,
        url: SITE.url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: absoluteUrl("/services"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title,
          item: absoluteUrl(path),
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div ref={pageRef}>
      <Seo
        title={`${service.title} Services in India | ${SITE.name}`}
        description={`${service.subtitle} Free consultation and a fixed-price quote within 24 hours.`}
        path={path}
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="sd-hero">
        <div className="container rise">
          <Link to="/services" className="sd-back">
            <ArrowLeft size={20} aria-hidden="true" />
            Back to services
          </Link>

          <div className="sd-badge-row">
            <span className="sd-icon">
              {MainIcon && (
                <MainIcon color="white" size={26} aria-hidden="true" />
              )}
            </span>

            <span className="sd-pill">{service.heroTag}</span>
          </div>

          <h1 className="sd-title">{service.title}</h1>
          <p className="sd-sub">{service.subtitle}</p>

          <div className="sd-actions">
            <a href="#consultation" className="sd-btn sd-btn--primary">
              Get consultation
              <ArrowRight size={20} aria-hidden="true" />
            </a>

            <a href="#portfolio" className="sd-btn sd-btn--ghost">
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* Features / Technologies / Deliverables */}
      <section className="container sd-section">
        <div className="sd-cards">
          <div className="sd-card" data-reveal>
            <span className="sd-card-icon sd-card-icon--1">
              <Sparkles
                color="rgb(116, 61, 245)"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <h2>Features</h2>

            <ul className="sd-list">
              {service.features.map((item) => (
                <li key={item}>
                  <Check
                    size={18}
                    color="rgb(130, 81, 245)"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-card" data-reveal>
            <span className="sd-card-icon sd-card-icon--2">
              <Wrench
                color="rgb(8, 145, 178)"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <h2>Technologies</h2>

            <ul className="sd-tags">
              {service.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className="sd-card" data-reveal>
            <span className="sd-card-icon sd-card-icon--3">
              <Package
                color="rgb(219, 39, 119)"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <h2>Deliverables</h2>

            <ul className="sd-list">
              {service.deliverables.map((item) => (
                <li key={item}>
                  <span className="sd-tick">
                    <Check
                      size={11}
                      strokeWidth={3}
                      color="rgb(219, 39, 119)"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container sd-section sd-center">
        <div data-reveal>
          <p className="sd-pill sd-pill--outline">Process</p>

          <h2 className="sd-h2">
            How it <span className="sd-gradient">works</span>
          </h2>
        </div>

        <ProcessTimeline steps={service.steps} />
      </section>

      {/* Portfolio */}
      <section
        className="container sd-section sd-center"
        id="portfolio"
      >
        <div data-reveal>
          <p className="sd-pill sd-pill--outline">Portfolio</p>

          <h2 className="sd-h2">
            Recent <span className="sd-gradient">{service.title}</span> work
          </h2>
        </div>

        <ul className="sd-works">
          {service.portfolio.map((project) => (
            <li
              key={project.title}
              className="sd-work"
              data-reveal
            >
              <img
                src={smallImage(project.image)}
                alt={`${project.title} project preview`}
                width="800"
                height="560"
                loading="lazy"
                decoding="async"
              />

              <div className="sd-work-overlay" />

              <div className="sd-work-content">
                <h3>{project.title}</h3>

                <div className="sd-work-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="container sd-section sd-center">
        <div data-reveal>
          <p className="sd-pill sd-pill--outline">FAQ</p>

          <h2 className="sd-h2">
            Common <span className="sd-gradient">questions</span>
          </h2>
        </div>

        <div className="sd-faqs">
          {service.faqs.map((faq) => (
            <FaqItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </section>

      {/* Consultation Form */}
      <section
        className="container sd-section sd-center"
        id="consultation"
      >
        <div data-reveal>
          <p className="sd-pill sd-pill--outline">Get in touch</p>

          <h2 className="sd-h2">
            Book a free{" "}
            <span className="sd-gradient">consultation</span>
          </h2>

          <p className="sd-form-sub">
            {service.consultationText}
          </p>
        </div>

        <div className="sd-form-card">
          <LeadForm
            key={service.slug}
            variant="consultation"
            defaultValues={{ service: service.title }}
          />
        </div>
      </section>

      {/* Other Services */}
      <section className="container sd-section sd-center sd-last">
        <h2 className="sd-h3">Explore other services</h2>

        <ul className="sd-others">
          {others.map((item) => {
            const Icon = ICONS[item.icon];

            return (
              <li key={item.id}>
                <Link
                  to={`/services/${item.slug}`}
                  className="sd-other"
                >
                  <span
                    className={`sd-other-icon sd-other-icon--${ICON_TONES[item.icon]}`}
                  >
                    {Icon && (
                      <Icon
                        size={22}
                        color="white"
                        aria-hidden="true"
                      />
                    )}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.tagline}</p>

                  <span className="sd-other-link">
                    Explore
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default ServiceDetails;
