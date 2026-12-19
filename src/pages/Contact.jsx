// // import { useRef } from 'react';
// // import { Mail, MapPin, Phone, Sparkles } from 'lucide-react';
// // import Seo from '../components/Seo';
// // import LeadForm from '../components/LeadForm';
// // import useReveal from '../hooks/useReveal';
// // import { SITE, whatsappLink } from '../lib/siteConfig';
// // import '../styles/Contact.css';

// // const Contact = () => {
// //   const pageRef = useRef(null);
// //   useReveal(pageRef);

// //   return (
// //     <div className="contact-page" ref={pageRef}>
// //       <Seo
// //         title="Contact Crown Tech Studio | Best Web & App Development"
// //         description="Talk to our team about your website, app, UI/UX or academic project. Send a message and we respond within 24 hours."
// //         path="/contact"
// //       />

// //       <section className="contact-hero">
// //         <div className="contact-hero-inner rise">
// //           <span className="contact-tag">Get in Touch</span>
// //           <h1 className="contact-hero-title">
// //             Let's <span>talk</span>
// //           </h1>
// //           <p className="contact-hero-subtitle">Questions, ideas, or just curious? We respond within a day.</p>
// //         </div>
// //       </section>

// //       <div className="contact-content">
// //         <div className="contact-info" data-reveal="left">
// //           <div className="contact-about-card">
// //             <div className="contact-icon-badge">
// //               <Sparkles size={20} color="white" aria-hidden="true" />
// //             </div>
// //             <h2 className="contact-about-title">About us</h2>
// //             <p className="contact-about-text">
// //               crowntechstudio is a small studio of senior engineers and designers helping students ship academic and
// //               real-world projects that look and feel like production software. We treat every project — minor or major —
// //               with the same care: clean architecture, real tests, full docs, and a polished UI.
// //             </p>
// //             <p className="contact-about-text">
// //               Whether you need a viva-ready capstone or a startup MVP, we build it like it matters. Because it does.
// //             </p>
// //           </div>

// //           <div className="contact-info-card">
// //             <div className="contact-icon-badge">
// //               <Mail size={20} color="white" aria-hidden="true" />
// //             </div>
// //             <div>
// //               <span className="contact-info-label">Email</span>
// //               <p className="contact-info-value">
// //                 <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
// //               </p>
// //             </div>
// //           </div>

// //           <div className="contact-info-card">
// //             <div className="contact-icon-badge">
// //               <Phone size={20} color="white" aria-hidden="true" />
// //             </div>
// //             <div>
// //               <span className="contact-info-label">WhatsApp</span>
// //               <p className="contact-info-value">
// //                 <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
// //                   {SITE.phone}
// //                 </a>
// //               </p>
// //             </div>
// //           </div>

// //           <div className="contact-info-card">
// //             <div className="contact-icon-badge">
// //               <MapPin size={20} color="white" aria-hidden="true" />
// //             </div>
// //             <div>
// //               <span className="contact-info-label">Based in</span>
// //               <p className="contact-info-value">{SITE.location}</p>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="contact-card" data-reveal="right">
// //           <h2 className="contact-form-title">Send us a message</h2>
// //           <p className="contact-form-subtitle">Fill in the form and we'll get back within 24 hours</p>
// //           <LeadForm variant="contact" />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Contact;

// import { Link } from "react-router-dom";
// import {
//   ArrowUpRight,
//   Mail,
//   Phone,
//   MapPin,
//   Clock3,
//   Globe2,
//   Sparkles,
//   Send,
//   MessageCircle,
//   CheckCircle2,
// } from "lucide-react";

// import "../styles/Contact.css";

// function Contact() {
//   return (
//     <main className="contact-page">
//       {/* HERO */}
//       {/* <section className="contact-hero">
//         <div className="contact-hero-orb contact-orb-one"></div>
//         <div className="contact-hero-orb contact-orb-two"></div>

//         <div className="contact-hero-content">
//           <span className="contact-eyebrow">
//             <Sparkles size={15} />
//             GET IN TOUCH
//           </span>

//           <h1>
//             Let's build something
//             <br />
//             <span>extraordinary together.</span>
//           </h1>

//           <p>
//             Have a project in mind? Looking for a reliable technology partner?
//             Tell us what you envision, and let's make it happen.
//           </p>

//           <a href="#contact-details" className="contact-hero-btn">
//             Let's Talk
//             <ArrowUpRight size={18} />
//           </a>
//         </div>

//         <div className="contact-hero-footer">
//           <span>GOOD WORK. GREAT RELATIONSHIPS.</span>
//           <span>CROWN TECH STUDIO</span>
//         </div>
//       </section> */}
//       <section className="contact-hero">
//         <div className="contact-hero-content">
//           <span className="contact-tag">Get in Touch</span>
//           <h1>
//             Let's Build Something
//             <span> Extraordinary Together.</span>
//           </h1>
//           <p>
//             Have a project in mind? Looking for a reliable technology partner?
//             Tell us what you envision, and let's make it happen.
//           </p>
//           <a href="#contact-form" className="contact-hero-btn">
//             Let's Talk ↗
//           </a>
//         </div>
//       </section>

//       {/* CONTACT DETAILS + FORM */}
//       <section className="contact-main" id="contact-details">
//         <div className="contact-wrapper">
//           {/* LEFT SIDE */}
//           <div className="contact-left">
//             <span className="contact-label">CONTACT INFORMATION</span>

//             <h2>
//               Let's start a
//               <br />
//               <span>conversation.</span>
//             </h2>

//             <p className="contact-description">
//               Every great project starts with a conversation. Whether you need a
//               website, mobile application, custom software or an AI-powered
//               solution, our team is ready to help you move forward.
//             </p>

//             <div className="contact-detail-list">
//               <a
//                 href="mailto:contact.crowntechstudio@gmail.com"
//                 className="contact-detail-card"
//               >
//                 <div className="contact-detail-icon">
//                   <Mail size={21} />
//                 </div>

//                 <div>
//                   <span>Email us</span>
//                   <h3>contact.crowntechstudio@gmail.com</h3>
//                 </div>

//                 <ArrowUpRight className="contact-detail-arrow" size={18} />
//               </a>

//               <a
//                 href="https://wa.me/9056658330"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="contact-detail-card"
//               >
//                 <div className="contact-detail-icon">
//                   <MessageCircle size={21} />
//                 </div>

//                 <div>
//                   <span>WhatsApp</span>
//                   <h3>+91 90566 58330</h3>
//                 </div>

//                 <ArrowUpRight className="contact-detail-arrow" size={18} />
//               </a>

//               {/* <div className="contact-detail-card">
//                 <div className="contact-detail-icon">
//                   <MapPin size={21} />
//                 </div>
//               </div> */}

//               <div className="contact-detail-card">
//                 <div className="contact-detail-icon">
//                   <Globe2 size={21} />
//                 </div>

//                 <div>
//                   <span>Our Reach</span>
//                   <h3>Serving Clients Worldwide</h3>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-response-note">
//               <CheckCircle2 size={19} />

//               <p>
//                 We aim to respond to all project enquiries within one business
//                 day.
//               </p>
//             </div>
//           </div>

//           {/* RIGHT SIDE FORM */}
//           <div className="contact-form-card" id="contact-form">
//             <div className="contact-form-top">
//               <div className="contact-form-icon">
//                 <Send size={21} />
//               </div>

//               <div>
//                 <span>YOUR NEXT PROJECT</span>
//                 <h2>Tell us about it.</h2>
//                 <p>Share a few details and we'll get back to you.</p>
//               </div>
//             </div>

//             <form className="contact-form" action="/api/contact" method="POST">
//               <div className="contact-input-row">
//                 <div className="contact-field">
//                   <label htmlFor="full-name">
//                     Full Name <span>*</span>
//                   </label>

//                   <input
//                     type="text"
//                     id="full-name"
//                     name="name"
//                     placeholder="Enter your name"
//                     required
//                   />
//                 </div>

//                 <div className="contact-field">
//                   <label htmlFor="email">
//                     Email Address <span>*</span>
//                   </label>

//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     placeholder="you@example.com"
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="contact-input-row">
//                 <div className="contact-field">
//                   <label htmlFor="phone">Phone Number</label>

//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     placeholder="+91 98765 43210"
//                   />
//                 </div>

//                 <div className="contact-field">
//                   <label htmlFor="company">Company / Business</label>

//                   <input
//                     type="text"
//                     id="company"
//                     name="company"
//                     placeholder="Your company name"
//                   />
//                 </div>
//               </div>

//               <div className="contact-field">
//                 <label htmlFor="service">
//                   Service Interested In <span>*</span>
//                 </label>

//                 <select id="service" name="service" defaultValue="" required>
//                   <option value="" disabled>
//                     Choose a service
//                   </option>

//                   <option>Web Development</option>
//                   <option>Mobile App Development</option>
//                   <option>AI & Machine Learning</option>
//                   <option>UI/UX Design</option>
//                   <option>E-commerce Development</option>
//                   <option>Custom Software Development</option>
//                   <option>Digital Solutions</option>
//                   <option>Other</option>
//                 </select>
//               </div>

//               <div className="contact-field">
//                 {/* <label htmlFor="budget">
//                   Estimated Project Budget
//                 </label> */}

//                 {/* <select
//                   id="budget"
//                   name="budget"
//                   defaultValue=""
//                 >
//                   <option value="" disabled>
//                     Select your budget
//                   </option>

//                   <option>Under $500</option>
//                   <option>$500 – $1,000</option>
//                   <option>$1,000 – $5,000</option>
//                   <option>$5,000 – $10,000</option>
//                   <option>$10,000+</option>
//                   <option>Not decided yet</option>
//                 </select> */}
//               </div>

//               <div className="contact-field">
//                 <label htmlFor="message">
//                   Project Details <span>*</span>
//                 </label>

//                 <textarea
//                   id="message"
//                   name="message"
//                   rows="5"
//                   placeholder="Tell us about your project, goals and requirements..."
//                   required
//                 ></textarea>
//               </div>

//               <button type="submit" className="contact-submit">
//                 Send Your Enquiry
//                 <ArrowUpRight size={18} />
//               </button>

//               <p className="contact-form-note">
//                 Your information will only be used to respond to your enquiry.
//               </p>
//             </form>
//           </div>
//         </div>
//       </section>

//       {/* BOTTOM CTA */}
//       <section className="contact-cta">
//         <div className="contact-cta-content">
//           <span>LET'S MAKE IT HAPPEN</span>

//           <h2>
//             Great things start
//             <br />
//             with <span>one conversation.</span>
//           </h2>

//           <p>
//             Your vision deserves the right technology partner. Let's build
//             something meaningful.
//           </p>

//           <Link to="/portfolio" className="contact-cta-btn">
//             Explore Our Work
//             <ArrowUpRight size={18} />
//           </Link>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default Contact;
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Globe2,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";

import Seo from "../components/Seo";
import LeadForm from "../components/LeadForm";
import "../styles/Contact.css";
import "../styles/LeadForm.css";

function Contact() {
  return (
    <main className="contact-page">
      <Seo
        title="Contact Crown Tech Studio | Best Web & App Development"
        description="Talk to our team about your website, app, UI/UX or academic project. Send a message and we respond within one business day."
        path="/contact"
      />

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-tag">Get in Touch</span>
          <h1>
            Let's Build Something
            <span> Extraordinary Together.</span>
          </h1>
          <p>
            Have a project in mind? Looking for a reliable technology partner?
            Tell us what you envision, and let's make it happen.
          </p>
          <a href="#contact-form" className="contact-hero-btn">
            Let's Talk ↗
          </a>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="contact-main" id="contact-details">
        <div className="contact-wrapper">
          {/* LEFT SIDE */}
          <div className="contact-left">
            <span className="contact-label">CONTACT INFORMATION</span>

            <h2>
              Let's start a
              <br />
              <span>conversation.</span>
            </h2>

            <p className="contact-description">
              Every great project starts with a conversation. Whether you need a
              website, mobile application, custom software or an AI-powered
              solution, our team is ready to help you move forward.
            </p>

            <div className="contact-detail-list">
              <a
                href="mailto:contact.crowntechstudio@gmail.com"
                className="contact-detail-card"
              >
                <div className="contact-detail-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <span>Email us</span>
                  <h3>contact.crowntechstudio@gmail.com</h3>
                </div>

                <ArrowUpRight className="contact-detail-arrow" size={18} />
              </a>

              <a
                href="https://wa.me/919056658330"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail-card"
              >
                <div className="contact-detail-icon">
                  <MessageCircle size={21} />
                </div>

                <div>
                  <span>WhatsApp</span>
                  <h3>+91 90566 58330</h3>
                </div>

                <ArrowUpRight className="contact-detail-arrow" size={18} />
              </a>

              <div className="contact-detail-card">
                <div className="contact-detail-icon">
                  <Globe2 size={21} />
                </div>

                <div>
                  <span>Our Reach</span>
                  <h3>Serving Clients Worldwide</h3>
                </div>
              </div>
            </div>

            <div className="contact-response-note">
              <CheckCircle2 size={19} />

              <p>
                We aim to respond to all project enquiries within one business
                day.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form-card" id="contact-form">
            <div className="contact-form-top">
              <div className="contact-form-icon">
                <Send size={21} />
              </div>

              <div>
                <span>YOUR NEXT PROJECT</span>
                <h2>Tell us about it.</h2>
                <p>Share a few details and we'll get back to you.</p>
              </div>
            </div>

            {/* Submits to VITE_LEAD_ENDPOINT (Google Apps Script -> Sheet) */}
            <LeadForm variant="contact" />
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="contact-cta">
        <div className="contact-cta-content">
          <span>LET'S MAKE IT HAPPEN</span>

          <h2>
            Great things start
            <br />
            with <span>one conversation.</span>
          </h2>

          <p>
            Your vision deserves the right technology partner. Let's build
            something meaningful.
          </p>

          <Link to="/portfolio" className="contact-cta-btn">
            Explore Our Work
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Contact;