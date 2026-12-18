import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import '../styles/Navbar.css';
import Logo from '../../public/assets/Crown-Tech-Logo.jpeg'


const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
  { to: '/quotes', label: 'Quotes' },
];

const linkClass = ({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link');

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Floating-pill state + reading-progress bar. CSS does the animating; JS only flips a class
  // (replaces the old per-scroll gsap.to() calls) and is throttled with requestAnimationFrame.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 50);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Mobile menu: lock page scroll, close on Escape, keep Tab focus inside the dialog.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const focusable = menuRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div  ref={barRef} aria-hidden="true" />

      <header className={`Nav${scrolled ? ' Nav--scrolled' : ''}`}>
        <nav className="Navpages" aria-label="Primary">
          <div className="nav-bar-logo">
            <img src={Logo} className="logo" alt="Crown Tech Logo" />
          <Link to="/" className="Webname">
            Crown Tech Studio
          </Link>
          </div>

          <div className="nav-links">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/quotes" className="nav-get-started">
              Get Started
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="nav-hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <>
          <div className="nav-overlay" onClick={closeMenu} aria-hidden="true" />
          <div id="mobile-menu" ref={menuRef} className="nav-mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu">
            <button ref={closeRef} type="button" className="nav-mobile-close" onClick={closeMenu} aria-label="Close menu">
              <X size={24} aria-hidden="true" />
            </button>
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/quotes" className="nav-get-started">
              Get Started
            </Link>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
