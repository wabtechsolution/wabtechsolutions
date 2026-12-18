import { useRef } from 'react';
import Seo from '../components/Seo';
import PortfolioBottom from '../components/Portfoloiobottom';
import useReveal from '../hooks/useReveal';
import '../styles/Portfolio.css';
import { Sparkles, ArrowUpRight } from "lucide-react";
const Portfolio = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Portfolio: Web, App, AI/ML & UI/UX Projects | Crown Tech Studio"
        description="Browse academic and real-world projects shipped by Crown Tech Studio: dashboards, mobile apps, AI chatbots, learning platforms and UI/UX design systems."
        path="/portfolio"
      />

      {/* <section className="pf-hero">
        <div className="container rise">
          <p className="pf-pill">Our Work</p>
          <h1 className="pf-title">
            Recent <span>Projects</span>
          </h1>
          <p className="pf-sub">A selection of academic and real-world builds we've shipped.</p>
        </div>
      </section>

      <section className="container pf-intro" data-reveal>
        <p className="pf-pill pf-pill--outline">Portfolio</p>
        <h2 className="pf-h2">
          Projects we've <span>shipped.</span>
        </h2>
      </section> */}


<section className="portfolio-hero">
  <div className="portfolio-hero-overlay"></div>

  <div className="portfolio-hero-inner">
    <span className="portfolio-eyebrow">
      <Sparkles size={15} />
      OUR WORK & EXPERTISE
    </span>

    <h1>
      Ideas turned into
      <br />
      <span>digital experiences.</span>
    </h1>

    <p>
      Explore our work across web development, mobile applications,
      AI-powered solutions and digital design.
    </p>

    <a href="#portfolio-projects" className="portfolio-hero-link">
      Explore Projects
      <ArrowUpRight size={18} />
    </a>
  </div>

  <div className="portfolio-hero-glow"></div>
</section>


      <PortfolioBottom />
    </div>
  );
};

export default Portfolio;
