import React from "react";
import "../styles/WhyChooseUs.css";
import { Link } from "react-router-dom";
const features = [
  {
    number: "01",
    icon: "🚀",
    title: "Custom Development",
    description:
      "Tailor-made websites and powerful applications designed around your business goals.",
  },
  {
    number: "02",
    icon: "🎨",
    title: "Creative Design",
    description:
      "Modern, intuitive and visually engaging experiences that make your brand stand out.",
  },
  {
    number: "03",
    icon: "🛡️",
    title: "Secure & Reliable",
    description:
      "Robust digital solutions developed with security, performance and scalability in mind.",
  },
  {
    number: "04",
    icon: "⚡",
    title: "On-Time Delivery",
    description:
      "Efficient workflows, transparent communication and dependable project delivery.",
  },
  {
    number: "05",
    icon: "🌍",
    title: "Global Solutions",
    description:
      "Digital experiences designed to connect your business with audiences worldwide.",
  },
  {
    number: "06",
    icon: "🎧",
    title: "Dedicated Support",
    description:
      "Ongoing technical assistance to keep your digital business running smoothly.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-container">
        <span className="section-tag">WHY CHOOSE US</span>

        <h2>
          Built Different. <span>Built Better.</span>
        </h2>

        <p className="why-subtitle">
          We combine technical expertise, creative thinking, and reliable
          execution to build digital solutions that make a difference.
        </p>

        <div className="why-grid">
          {features.map((item) => (
            <div className="why-card" key={item.number}>
              <div className="why-card-top">
                <span className="why-icon">{item.icon}</span>
                <span className="why-number">{item.number} ↗</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="why-bottom">
          <h3>
            Ready to build something <span>exceptional?</span>
          </h3>
          <p>Let's turn your next big idea into a digital reality.</p>
          <Link to="/contact" className="why-button hm-about-secondary ">
            Let's Work Together <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
