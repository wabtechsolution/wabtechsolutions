// // import { useRef } from 'react';
// // import { useSearchParams } from 'react-router-dom';
// // import { Check } from 'lucide-react';
// // import Seo from '../components/Seo';
// // import LeadForm from '../components/LeadForm';
// // import useReveal from '../hooks/useReveal';
// // import { serviceData } from '../data/serviceData';
// // import '../styles/Quotes.css';

// // const PERKS = ['No upfront payment to start', '100% confidential', 'Free revisions & viva help', 'Fixed price, no surprises'];

// // const Quotes = () => {
// //   const pageRef = useRef(null);
// //   useReveal(pageRef);

// //   // /quotes?service=webdevelopment pre-selects the service (used by links from service pages)
// //   const [params] = useSearchParams();
// //   const slug = (params.get('service') || '').toLowerCase();
// //   const preselected = serviceData.find((s) => s.slug === slug);

// //   return (
// //     <div className="qt-page" ref={pageRef}>
// //       <Seo
// //         title="Get a Free Quote | Web, App & Project Development | Crown Tech Studio"
// //         description="Tell us about your project and get a fixed-price proposal, timeline and deliverables within 24 hours. No upfront payment, no obligation."
// //         path="/quotes"
// //       />

// //       <div className="qt-wrap">
// //         <div className="qt-intro" data-reveal="left">
// //           <p className="qt-pill">Free Consultation</p>
// //           <h1 className="qt-title">
// //             Request a <span>Custom quote</span>
// //           </h1>
// //           <p className="qt-lead">
// //             Tell us about your project. We'll respond within 24 hours with a proposal, timeline and fixed price — no
// //             obligation.
// //           </p>
// //           <ul className="qt-perks">
// //             {PERKS.map((perk) => (
// //               <li key={perk}>
// //                 <span className="qt-check">
// //                   <Check size={12} strokeWidth={3} aria-hidden="true" />
// //                 </span>
// //                 {perk}
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         <div className="qt-card" data-reveal="right">
// //           <h2 className="qt-card-title">Your project details</h2>
// //           <LeadForm key={preselected?.slug || 'default'} variant="quote" defaultValues={{ service: preselected?.title }} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Quotes;




// import React from "react";
// import { Link } from "react-router-dom";
// import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
// import "../styles/Quotes.css";

// const Quotes = () => {
//   const benefits = [
//     "No upfront payment to start",
//     "100% confidential",
//     "Free revisions and ongoing support",
//     "Fixed pricing, no surprises",
//   ];

//   return (
//     <main className="quote-page">
//       <section className="quote-layout">

//         {/* Left content */}
//         <div className="quote-intro">
//           <div className="quote-eyebrow">
//             <Sparkles size={15} />
//             Free Consultation
//           </div>

//           <h1>
//             Request a
//             <span>Custom quote</span>
//           </h1>

//           <p className="quote-description">
//             Tell us about your project. We'll respond within 24 hours
//             with a proposal, timeline and clear pricing — no obligation.
//           </p>

//           <div className="quote-benefits">
//             {benefits.map((benefit, index) => (
//               <div className="quote-benefit" key={index}>
//                 <CheckCircle2 size={20} />
//                 <span>{benefit}</span>
//               </div>
//             ))}
//           </div>

//           <div className="quote-note">
//             <span className="quote-note-dot"></span>
//             Let's turn your idea into something exceptional.
//           </div>
//         </div>

//         {/* Right form */}
//         <div className="quote-form-card">
//           <div className="quote-form-heading">
//             <h2>Your project details</h2>
//             <p>Fields marked <span>*</span> are required.</p>
//           </div>

//           <form
//             className="quote-form"
//             onSubmit={(e) => {
//               e.preventDefault();
//               alert("Thank you! Your quote request has been submitted.");
//             }}
//           >
//             <div className="quote-fields">

//               <div className="quote-field">
//                 <label htmlFor="quote-name">Full Name <span>*</span></label>
//                 <input
//                   id="quote-name"
//                   type="text"
//                   placeholder="John Doe"
//                   required
//                 />
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-email">Email <span>*</span></label>
//                 <input
//                   id="quote-email"
//                   type="email"
//                   placeholder="john@example.com"
//                   required
//                 />
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-phone">Phone <span>*</span></label>
//                 <input
//                   id="quote-phone"
//                   type="tel"
//                   placeholder="+91 98765 43210"
//                   required
//                 />
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-company">Company / Business Name</label>
//                 <input
//                   id="quote-company"
//                   type="text"
//                   placeholder="Your company name"
//                 />
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-service">Service <span>*</span></label>
//                 <select id="quote-service" required defaultValue="">
//                   <option value="" disabled>Select a service</option>
//                   <option>Website Development</option>
//                   <option>Mobile App Development</option>
//                   <option>UI/UX Design</option>
//                   <option>AI & Machine Learning</option>
//                   <option>Software Development</option>
//                   <option>E-commerce Development</option>
//                   <option>Digital Marketing</option>
//                   <option>Other</option>
//                 </select>
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-type">Project Type</label>
//                 <select id="quote-type" defaultValue="">
//                   <option value="" disabled>Select project type</option>
//                   <option>New Project</option>
//                   <option>Existing Website / App</option>
//                   <option>Redesign / Upgrade</option>
//                   <option>Ongoing Support</option>
//                   <option>Not Sure Yet</option>
//                 </select>
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-budget">Budget</label>
//                 <select id="quote-budget" defaultValue="">
//                   <option value="" disabled>Select a budget range</option>
//                   <option>Under ₹25,000</option>
//                   <option>₹25,000 – ₹50,000</option>
//                   <option>₹50,000 – ₹1,00,000</option>
//                   <option>₹1,00,000 – ₹3,00,000</option>
//                   <option>Above ₹3,00,000</option>
//                   <option>Let's discuss</option>
//                 </select>
//               </div>

//               <div className="quote-field">
//                 <label htmlFor="quote-timeline">Expected Timeline</label>
//                 <select id="quote-timeline" defaultValue="">
//                   <option value="" disabled>Select a timeline</option>
//                   <option>Within 1 week</option>
//                   <option>1–2 weeks</option>
//                   <option>2–4 weeks</option>
//                   <option>1–2 months</option>
//                   <option>Flexible</option>
//                 </select>
//               </div>

//               <div className="quote-field quote-field-full">
//                 <label htmlFor="quote-description">
//                   Project Description <span>*</span>
//                 </label>
//                 <textarea
//                   id="quote-description"
//                   placeholder="Describe what you want to build, key features, requirements and deadlines..."
//                   rows="5"
//                   required
//                 ></textarea>
//               </div>

//             </div>

//             <button type="submit" className="quote-submit">
//               Request My Quote
//               <ArrowRight size={18} />
//             </button>

//             <p className="quote-privacy">
//               Your information is safe and will only be used to discuss your project.
//             </p>
//           </form>
//         </div>

//       </section>

//       <div className="quote-bottom-link">
//         Have questions before starting?
//         <Link to="/contact"> Talk to our team <ArrowRight size={15} /></Link>
//       </div>
//     </main>
//   );
// };

// export default Quotes;
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

import Seo from "../components/Seo";
import LeadForm from "../components/LeadForm";
import { serviceData } from "../data/serviceData";
import "../styles/Quotes.css";
import "../styles/LeadForm.css";

const BENEFITS = [
  "No upfront payment to start",
  "100% confidential",
  "Free revisions and ongoing support",
  "Fixed pricing, no surprises",
];

const Quotes = () => {
  // /quotes?service=webdevelopment pre-selects the service (used by links from service pages)
  const [params] = useSearchParams();
  const slug = (params.get("service") || "").toLowerCase();
  const preselected = serviceData.find((s) => s.slug === slug);

  return (
    <main className="quote-page">
      <Seo
        title="Get a Free Quote | Web, App & Project Development | Crown Tech Studio"
        description="Tell us about your project and get a proposal, timeline and clear pricing within 24 hours. No upfront payment, no obligation."
        path="/quotes"
      />

      <section className="quote-layout">
        {/* Left content */}
        <div className="quote-intro">
          <div className="quote-eyebrow">
            <Sparkles size={15} />
            Free Consultation
          </div>

          <h1>
            Request a
            <span>Custom quote</span>
          </h1>

          <p className="quote-description">
            Tell us about your project. We'll respond within 24 hours with a
            proposal, timeline and clear pricing — no obligation.
          </p>

          <div className="quote-benefits">
            {BENEFITS.map((benefit) => (
              <div className="quote-benefit" key={benefit}>
                <CheckCircle2 size={20} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="quote-note">
            <span className="quote-note-dot"></span>
            Let's turn your idea into something exceptional.
          </div>
        </div>

        {/* Right form */}
        <div className="quote-form-card">
          <div className="quote-form-heading">
            <h2>Your project details</h2>
          </div>

          {/* Submits to VITE_LEAD_ENDPOINT (Google Apps Script -> Sheet) */}
          <LeadForm
            key={preselected?.slug || "default"}
            variant="quote"
            defaultValues={{ service: preselected?.title }}
          />
        </div>
      </section>

      <div className="quote-bottom-link">
        Have questions before starting?
        <Link to="/contact">
          {" "}
          Talk to our team <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
};

export default Quotes;