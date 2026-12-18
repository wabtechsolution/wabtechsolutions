// // import { useRef } from 'react';
// // import { Link } from 'react-router-dom';
// // import { ArrowUpRight, Check, CodeXml, GraduationCap, Palette, Smartphone } from 'lucide-react';
// // import Seo from '../components/Seo';
// // import useReveal from '../hooks/useReveal';
// // import { serviceData } from '../data/serviceData';
// // import '../styles/Service.css';

// // const ICONS = { CodeXml, Smartphone, GraduationCap, Palette };

// // // Rendered from serviceData: one source of truth with the detail pages (also fixes the UI/UX card, which
// // // previously showed the Academic Projects feature list).
// // const Services = () => {
// //   const ref = useRef(null);
// //   useReveal(ref);

// //   return (
// //     <div ref={ref}>
// //       <Seo
// //         title="Web, App, UI/UX & Academic Project Services | Crown Tech Studio"
// //         description="Web development, cross-platform app development, UI/UX design and final-year academic projects from a studio — production-grade code, documentation and viva prep."
// //         path="/services"
// //       />

// //       <section className="svc-hero">
// //         <div className="container rise">
// //           <p className="svc-pill">Our Services</p>
// //           <h1 className="svc-title">
// //             Everything you need to <span className="svc-gradient">Ship a Winning Project</span>
// //           </h1>
// //           <p className="svc-sub">Pick a domain — get a polished, production-grade build with full documentation.</p>
// //         </div>
// //       </section>

// //       <section className="container svc-list" aria-label="Services">
// //         {serviceData.map((service, i) => {
// //           const Icon = ICONS[service.icon];
// //           return (
// //             <article key={service.id} className="svc-card" data-reveal>
// //               <div className="svc-intro">
// //                 <div className={`svc-icon svc-icon--${i + 1}`}>
// //                   <Icon color="white" size={26} aria-hidden="true" />
// //                 </div>
// //                 <h2 className="svc-name">{service.title}</h2>
// //                 <p className="svc-desc">{service.subtitle}</p>
// //                 <Link className="svc-link" to={`/services/${service.slug}`}>
// //                   View Full Details
// //                   <span className="visually-hidden"> for {service.title}</span>
// //                   <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
// //                 </Link>
// //               </div>

// //               <div>
// //                 <h3 className="svc-label">Features</h3>
// //                 <ul className="svc-features">
// //                   {service.features.slice(0, 5).map((feature) => (
// //                     <li key={feature}>
// //                       <Check size={16} color="rgb(31, 190, 222)" aria-hidden="true" />
// //                       <span>{feature}</span>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>

// //               <div>
// //                 <h3 className="svc-label">Technologies</h3>
// //                 <ul className="svc-tags">
// //                   {service.technologies.map((tech) => (
// //                     <li key={tech}>{tech}</li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             </article>
// //           );
// //         })}
// //       </section>
// //     </div>
// //   );
// // };

// // export default Services;

// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Code2,
//   Smartphone,
//   Palette,
//   ShoppingCart,
//   ArrowUpRight,
//   Check,
//   Sparkles,
// } from "lucide-react";
// import "../styles/Service.css";

// const services = [
//   {
//     // id: "web-development",
//     id: "web-development",
//     slug: "web-development",
//     number: "01",
//     title: "Web Development",
//     description:
//       "Full-stack websites and web applications built for performance, scalability and business growth.",
//     icon: Code2,
//     features: [
//       "Custom business websites",
//       "Web applications and dashboards",
//       "API and database integration",
//       "Responsive and SEO-friendly development",
//     ],
//     technologies: ["React", "Next.js", "Node.js", "MongoDB", "TypeScript"],
//   },
//   {
//     id: "app-development",
//     number: "02",
//     slug: "app-development",
//     title: "App Development",
//     description:
//       "Powerful mobile experiences that help your business connect with customers wherever they are.",
//     icon: Smartphone,
//     features: [
//       "Android and iOS applications",
//       "Intuitive user experiences",
//       "Backend and API integration",
//       "Testing and deployment support",
//     ],
//     technologies: ["React Native", "Flutter", "Firebase", "Node.js"],
//   },
//   {
//     id: "ui-ux-design",
//     number: "03",
//     slug: "ui-ux-design",
//     title: "UI/UX Design",
//     description:
//       "Thoughtful digital interfaces that combine beautiful visuals with intuitive user journeys.",
//     icon: Palette,
//     features: [
//       "Website and app interface design",
//       "Wireframes and prototypes",
//       "User-focused design systems",
//       "Responsive design experiences",
//     ],
//     technologies: ["Figma", "Adobe XD", "Illustrator", "Framer"],
//   },
//   {
//     id: "academic-projects",
//     number: "04",
//     slug: "academic-projects",
//     title: "Academic Projects",
//     description:
//       "Scalable online stores designed to simplify shopping and help businesses sell with confidence.",
//     icon: ShoppingCart,
//     features: [
//       "Custom online storefronts",
//       "Payment gateway integration",
//       "Product and order management",
//       "Secure and responsive checkout",
//     ],
//     technologies: ["Shopify", "React", "Node.js", "Stripe"],
//   },
// ];

// function Services() {
//   return (
//     <main className="services-page">
//       {/* Hero */}
//       <section className="services-hero">
//         {/* <img src="../../public/assets/Futuristic Lavender Wave Technology Background.png" alt="error" /> */}
//         <div className="services-hero-content">
//           <span className="services-eyebrow">
//             <Sparkles size={15} />
//             WHAT WE DO
//           </span>

//           <h1>
//             Digital solutions
//             <br />
//             <span>built for what's next.</span>
//           </h1>

//           <p>
//             From strategy and design to development and deployment, we create
//             digital experiences that help businesses move forward.
//           </p>

//           <Link to="/contact" className="services-hero-btn">
//             Discuss Your Project
//             <ArrowUpRight size={18} />
//           </Link>
//         </div>
//       </section>

//       {/* Services */}
//       <section className="services-list-section">
//         <div className="services-list-heading">
//           <div>
//             <span className="services-section-label">OUR EXPERTISE</span>
//             <h2>What we can do for you.</h2>
//           </div>

//           <p>
//             Flexible technology and creative services to support your next idea,
//             product or business goal.
//           </p>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => {
//             const Icon = service.icon;

//             return (
//               <article className="service-item-card" key={service.id}>
//                 <div className="service-card-top">
//                   <div className="service-icon">
//                     <Icon size={25} strokeWidth={1.8} />
//                   </div>
//                   <span className="service-number">{service.number}</span>
//                 </div>

//                 <h3>{service.title}</h3>
//                 <p className="service-description">{service.description}</p>

//                 <div className="service-card-divider" />

//                 <div className="service-details-grid">
//                   <div className="service-features">
//                     <h4>What's included</h4>
//                     <ul>
//                       {service.features.map((feature) => (
//                         <li key={feature}>
//                           <Check size={16} />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div className="service-technologies">
//                     <h4>Technologies</h4>
//                     <div className="technology-tags">
//                       {service.technologies.map((technology) => (
//                         <span key={technology}>{technology}</span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* <Link
//                   to={`/services/${service.id}`}
//                   className="service-details-link"
//                 >
//                   Explore service
//                   <ArrowUpRight size={17} />
//                 </Link> */}
                
//                 <Link
//                   to={`/services/${service.slug}`}
//                   className="service-details-link"
//                 >
//                   Explore service
//                   <ArrowUpRight size={17} />
//                 </Link>
                
//               </article>
//             );
//           })}
//         </div>
//       </section>

//       {/* Bottom CTA */}
//       <section className="services-bottom-cta">
//         <div>
//           <span>HAVE A PROJECT IN MIND?</span>
//           <h2>Let's build something meaningful.</h2>
//           <p>
//             Tell us what you're planning. We'll help you find the right digital
//             solution.
//           </p>
//         </div>

//         <Link to="/contact" className="services-cta-btn">
//           Let's Talk
//           <ArrowUpRight size={18} />
//         </Link>
//       </section>
//     </main>
//   );
// }

// export default Services;



import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Smartphone,
  Palette,
  GraduationCap,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";
import { serviceData } from "../data/serviceData";
import "../styles/Service.css";

const SERVICE_ICONS = {
  CodeXml: Code2,
  Smartphone,
  Palette,
  GraduationCap,
};

function Services() {
  return (
    <main className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="services-hero-content">
          <span className="services-eyebrow">
            <Sparkles size={15} />
            WHAT WE DO
          </span>

          <h1>
            Digital solutions
            <br />
            <span>built for what's next.</span>
          </h1>

          <p>
            From strategy and design to development and deployment, we create
            digital experiences that help businesses move forward.
          </p>

          <Link to="/contact" className="services-hero-btn">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="services-list-section">
        <div className="services-list-heading">
          <div>
            <span className="services-section-label">OUR EXPERTISE</span>
            <h2>What we can do for you.</h2>
          </div>

          <p>
            Flexible technology and creative services to support your next idea,
            product or business goal.
          </p>
        </div>

        <div className="services-grid">
          {serviceData.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];

            return (
              <article className="service-item-card" key={service.id}>
                <div className="service-card-top">
                  <div className="service-icon">
                    {Icon && <Icon size={25} strokeWidth={1.8} />}
                  </div>

                  <span className="service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-card-divider" />

                <div className="service-details-grid">
                  <div className="service-features">
                    <h4>What's included</h4>

                    <ul>
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <Check size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-technologies">
                    <h4>Technologies</h4>

                    <div className="technology-tags">
                      {service.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to={`/services/${service.slug}`}
                  className="service-details-link"
                >
                  Explore service
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="services-bottom-cta">
        <div>
          <span>HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something meaningful.</h2>
          <p>
            Tell us what you're planning. We'll help you find the right digital
            solution.
          </p>
        </div>

        <Link to="/contact" className="services-cta-btn">
          Let's Talk
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Services;
