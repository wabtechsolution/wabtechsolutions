import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Database } from "lucide-react";
import {
  ArrowRight,
  Clock9,
  CodeXml,
  FileCode,
  GraduationCap,
  Palette,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import Seo from "../components/Seo";
import Marquee from "../components/Marquee";
import StatsSection from "../components/StatsSection";
import Testimonials from "../components/Testimonials";
import useReveal from "../hooks/useReveal";
import { serviceData } from "../data/serviceData";
import "../styles/Home.css";
import BannerImg from "../../public/assets/Moody Triple-Laptop Coding Studio.png";
import Features from "../components/Features";
import WhyChooseUs from "./WhyChooseUs";
import CTASection from "./CTASection";
// import OurProcess from "./OurProcess";
const SERVICE_ICONS = { CodeXml, Smartphone, GraduationCap, Palette };
const ICON_TONES = ["pink", "purple", "gradient", "gradient"];

const HERO_STATS = [
  "150+ projects delivered",
  "4.5/5 ratings",
  "20+ colleges",
  "24h response",
];

const FEATURES = [
  {
    Icon: Rocket,
    title: "Real-world experience",
    text: "Built like products that ship to users — not just demos.",
  },
  {
    Icon: Wallet,
    title: "Affordable pricing",
    text: "Student-friendly rates with transparent, no-surprise quotes.",
  },
  {
    Icon: Clock9,
    title: "Fast delivery",
    text: "Most projects ready in 7–14 days with daily progress updates.",
  },
  {
    Icon: FileCode,
    title: "Clean & documented",
    text: "Readable code, README, architecture diagrams and a viva guide.",
  },
  {
    Icon: ShieldCheck,
    title: "Plagiarism-free",
    text: "Every project is original work, written from scratch for you.",
  },
  {
    Icon: Users,
    title: "1-on-1 support",
    text: "A dedicated developer who understands your syllabus and goals.",
  },
];

const Home = () => {
  const words = ["Business", "Brand", "Ideas", "Vision", "Startup"];

  const [currentWord, setCurrentWord] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setAnimate(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);
  const pageRef = useRef(null);
  useReveal(pageRef);

  // Services Section

  const AGENCY_SERVICES = [
    {
      icon: CodeXml,
      title: "Web Development",
      tagline: "Modern, responsive and high-performance websites.",
      slug: "web-development",
    },
    {
      icon: Smartphone,
      title: "App Development",
      tagline: "Powerful mobile applications built for growth.",
      slug: "app-development",
    },
    {
      icon: Palette,
      title: "UI/UX & Product Design",
      tagline: "Intuitive interfaces and meaningful user experiences.",
      slug: "ui-ux-design",
    },
    {
      icon: Database,
      title: "Custom Software Solutions",
      tagline: "Smart software tailored to your business needs.",
      slug: "custom-software",
    },
  ];

  return (
    <div className="home" ref={pageRef}>
      <Seo
        title="Best Web & App Development Agency | Crown Tech Studio"
        description="Studio building production-grade websites, mobile apps, UI/UX design and final-year academic projects — clean code, full docs and viva support."
        path="/"
      />

      {/* ───────── Hero ───────── */}
      <section className="hm-hero">
        <img src={BannerImg} alt="error" className="banner-Img" />
        <div className="container hm-hero-inner rise">
          <p className="hm-pill">GLOBAL IT & DIGITAL SOLUTIONS</p>

          <h1 className="hm-title">
            <span>Your</span>{" "}
            <span
              className={`changing-word ${animate ? "show" : ""} hm-gradient`}
            >
              {words[currentWord]}
            </span>
            <span className="hm-title-line">
              <span className="digital-word">Now Digital</span>
            </span>
          </h1>

          <p className="hm-lead">
            We design, develop, and deliver innovative digital solutions that
            help businesses grow, brands stand out, and ideas become reality.
            From modern websites to scalable applications, we bring technology
            and creativity together
          </p>

          <div className="hm-actions">
            <Link to="/quotes" className="hm-btn hm-btn--primary">
              Get Started <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link to="/portfolio" className="hm-btn hm-btn--ghost">
              View Projects
            </Link>
          </div>
          {/* <ul className="hm-trust">
            {HERO_STATS.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul> */}
        </div>
        <Features />
      </section>

      {/*  stats Section */}

      <div className="hm-stats">
        <StatsSection />
      </div>

      {/* ───────── About ───────── */}
      {/* <section className="hm-section container hm-about" id="about">
        <div data-reveal="left">
          <p className="hm-pill">Who we are</p>
          <h2 className="hm-h2">
            A studio built{" "}
            <span className="hm-gradient">by students, for students</span>
          </h2>
          <p className="hm-text">
            Crown Tech Studio crafts academic and real-world projects with the
            polish of a production team. From idea to viva — we ship code that
            actually works, with clean documentation and reports your professors
            will love.
          </p>
          <div className="hm-actions hm-actions--start">
            <Link to="/services" className="hm-btn hm-btn--primary">
              View All services <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link to="/quotes" className="hm-btn hm-btn--ghost">
              Get a Quote
            </Link>
          </div>
        </div>
        <div className="hm-sparkle" aria-hidden="true" data-reveal="right">
          <Sparkles color="rgb(190, 165, 250)" size={100} />
        </div>
      </section> */}

      {/* ABOUT SECTION */}

      <section className="hm-about-section container" id="about">
        <div className="hm-about-wrapper">
          <div className="hm-about-content" data-reveal="left">
            <span className="hm-about-label">
              <Sparkles size={16} />
              WHO WE ARE
            </span>

            <h2>
              Your Vision.
              <br />
              Our Technology.
              <br />
              <span>Infinite Possibilities.</span>
            </h2>

            <p className="hm-about-description">
              Crown Tech Studio is a technology and digital solutions agency
              helping businesses, startups, and brands turn ambitious ideas into
              powerful digital experiences.
            </p>

            <p className="hm-about-description">
              From custom websites and scalable applications to modern UI/UX
              design and creative digital solutions, we combine innovation,
              strategy, and technology to help your business move forward.
            </p>

            <div className="hm-about-buttons">
              <Link to="/services" className="hm-about-primary">
                Explore Our Services <ArrowRight size={19} />
              </Link>

              <Link to="/contact" className="hm-about-secondary">
                Let's Talk
              </Link>
            </div>
          </div>

          <div className="hm-about-visual" data-reveal="right">
            <div className="hm-about-glow"></div>

            <div className="hm-visual-card">
              <div className="hm-visual-top">
                <span className="hm-visual-dot"></span>
                <span> CROWN TECH STUDIO </span>
                <span className="hm-visual-status">● ONLINE</span>
              </div>

              <div className="hm-code-icon">
                <CodeXml size={76} />
              </div>

              <h3>Turning Ideas Into Reality</h3>

              <p>
                Technology that empowers businesses and creates meaningful
                digital experiences.
              </p>

              <div className="hm-visual-tags">
                <span>Web Development</span>
                <span>UI/UX Design</span>
                <span>Digital Solutions</span>
                <span>Creative Technology</span>
              </div>

              <div className="hm-visual-bottom">
                <span>INNOVATE</span>
                <span>BUILD</span>
                <span>GROW</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}

      {/* <section className="hm-section container hm-center" id="services">
        <div data-reveal>
          <p className="hm-pill">What we do</p>
          <h2 className="hm-h2">
            Services crafted for{" "}
            <span className="hm-gradient">student creators</span>
          </h2>
        </div>
        <ul className="hm-grid hm-grid--services">
          {serviceData.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <li key={service.id} data-reveal>
                <Link to={`/services/${service.slug}`} className="hm-service">
                  <span className={`hm-icon hm-icon--${ICON_TONES[i]}`}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.tagline}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <div data-reveal>
          <Link to="/services" className="hm-btn hm-btn--primary">
            View All services <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section> */}

      {/* services Section */}

      <section className="hm-section container hm-center" id="services">
        <div data-reveal>
          <p className="hm-pill">Our Expertise</p>

          <h2 className="hm-h2">
            Digital Solutions That{" "}
            <span className="hm-gradient">Move Business Forward.</span>
          </h2>

          <p className="hm-text">
            We combine technology, creativity and innovation to build digital
            solutions that help businesses grow, compete and succeed.
          </p>
        </div>

        <ul className="hm-grid hm-grid--services">
          {AGENCY_SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <li key={service.slug} data-reveal>
                <Link to={`/services/${service.slug}`} className="hm-service">
                  <span className="hm-icon hm-icon--purple">
                    <Icon size={26} />
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.tagline}</p>
                  <span className="service-arrow">Explore Service →</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div data-reveal>
          <Link to="/services" className="hm-btn hm-btn--primary">
            Explore All Services <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* ───────── Tech marquee ───────── */}

      <section className="hm-marquee" aria-labelledby="stack-heading">
        <p className="hm-eyebrow">Technologies we use</p>
        <h2 id="stack-heading" className="hm-h3">
          A modern stack, mastered.
        </h2>
        <Marquee />
      </section>

      {/* ───────── Why us ───────── */}
      {/* <section className="hm-section container hm-center">
        <div data-reveal>
          <p className="hm-pill">Why choose us</p>
          <h2 className="hm-h2">
            Built different. <span className="hm-gradient">Built better.</span>
          </h2>
        </div>
        <ul className="hm-grid hm-grid--features">
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="hm-feature" data-reveal>
              <span className="hm-feature-icon">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section> */}

      <section className="hm-section container hm-center">
          <WhyChooseUs/>
      </section>


          {/* Our Process Section */}
          x
      {/* ───────── Testimonials ───────── */}
      <section className="hm-section container hm-center hm-testimonials">
        <div data-reveal>
          <p className="hm-pill">Testimonials</p>
          <h2 className="hm-h2">
            Loved by <span className="hm-gradient">2,000+ Students</span>
          </h2>
        </div>
        <Testimonials />
      </section>

      {/* ───────── CTA ───────── */}
      <section className="hm-section container">
        {/* <div className="hm-cta" data-reveal>
          <h2 className="hm-h2 hm-h2--cta">
            Ready to build something{" "}
            <span className="hm-gradient">remarkable?</span>
          </h2>
          <p className="hm-text">
            Get a custom proposal in 24 hours — fixed price, real deliverables.
          </p>
          <div className="hm-actions">
            <Link to="/quotes" className="hm-btn hm-btn--primary">
              Request a Quote
            </Link>
            <Link to="/portfolio" className="hm-btn hm-btn--ghost">
              View Portfolio
            </Link>
          </div>
        </div> */}
        <CTASection/>
      </section>
    </div>
  );
};

export default Home;
