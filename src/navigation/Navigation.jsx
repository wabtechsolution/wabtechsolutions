import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Home from '../pages/Home';
import '../styles/global-fixes.css';
// import Features from '../components/Features';

// Code-splitting: only the Home route ships in the first bundle; the rest load on demand.
const Services = lazy(() => import('../pages/Services'));
const Portfolio = lazy(() => import('../pages/Portfolio'));
const Contact = lazy(() => import('../pages/Contact'));
const Quotes = lazy(() => import('../pages/Quotes'));
const ServiceDetails = lazy(() => import('../Services/ServiceDetails'));
const NotFound = lazy(() => import('../pages/NotFound'));

const LEGACY_SERVICE_PATHS = ['webdevelopment', 'appdevelopment', 'academicprojects', 'uidesigns'];

// One URL per page: /Services -> /services (avoids duplicate-content signals)
// function CanonicalPath() {
//   const { pathname, search, hash } = useLocation();
//   const navigate = useNavigate();
//   useEffect(() => {
//     const lower = pathname.toLowerCase();
//     if (pathname !== lower) navigate(`${lower}${search}${hash}`, { replace: true });
//   }, [pathname, search, hash, navigate]);
//   return null;
// }
const SITE_URL = 'https://www.crowntechstudio.co.in';

function CanonicalPath() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const lower = pathname.toLowerCase();
    if (pathname !== lower) {
      navigate(`${lower}${search}${hash}`, { replace: true });
      return;
    }

    // Remove trailing slash (except for homepage) to keep URLs consistent
    const cleanPath = lower === '/' ? '/' : lower.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }, [pathname, search, hash, navigate]);

  return null;
}

// Scroll to top on route change (instant, so the global smooth-scroll doesn't animate it); honour #anchors.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

const Navigation = () => (
  <Router>
    <CanonicalPath />
    <ScrollManager />
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    <Navbar />

    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path='/features' element={<Features/>}/> */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quotes" element={<Quotes />} />
          {/* Old standalone URLs keep working */}
          {LEGACY_SERVICE_PATHS.map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<Navigate to={`/services/${slug}`} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>

    <Footer />
    <WhatsAppFloat />
  </Router>
);

export default Navigation;
