
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import "../styles/CTASection.css";

function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-container">

        <div className="cta-card">

          <div className="cta-label">
            <Sparkles size={15} />
            <span>LET'S CREATE SOMETHING GREAT</span>
          </div>

          <h2>
            Have an Idea?
            <br />
            <span>Let's Make It Happen.</span>
          </h2>

          <p className="cta-description">
            From websites and applications to custom digital solutions,
            we help businesses turn ambitious ideas into meaningful
            digital experiences.
          </p>

          <div className="cta-actions">
            <Link to="/contact" className="cta-primary-btn">
              Let's Work Together
              <ArrowRight size={18} />
            </Link>

            <Link to="/portfolio" className="cta-secondary-btn">
              Explore Our Work
            </Link>
          </div>

          <div className="cta-bottom-text">
            <span>YOUR VISION</span>
            <span className="cta-bottom-line"></span>
            <span>OUR EXPERTISE</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default CTASection;
