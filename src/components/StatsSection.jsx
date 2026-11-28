import { useEffect, useRef, useState } from 'react';
import '../styles/StatsSection.css';

const STATS_DATA = [
  { id: 1, target: 500, suffix: '+', label: 'Projects Delivered', decimal: false },
  { id: 2, target: 2000, suffix: '+', label: 'Students Served', decimal: false },
  { id: 3, target: 150, suffix: '+', label: 'Colleges Reached', decimal: false },
  { id: 4, target: 4.9, suffix: '/5', label: 'Average Rating', decimal: true },
];

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function StatItem({ target, suffix, label, decimal, animate, delay }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!animate) return undefined;

    if (reducedMotion()) {
      setCount(target);
      setVisible(true);
      return undefined;
    }

    let raf = 0;
    const timeout = setTimeout(() => {
      setVisible(true);
      const duration = 1500;
      let startTime = null;
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount((1 - Math.pow(1 - progress, 3)) * target);
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [animate, target, delay]);

  const displayValue = decimal ? count.toFixed(1) + suffix : Math.round(count).toLocaleString() + suffix;

  return (
    <div className={`stat-item ${visible ? 'stat-item--visible' : ''}`}>
      <p className="stat-item__number">{displayValue}</p>
      <p className="stat-item__label">{label}</p>
    </div>
  );
}

function StatsSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef} aria-label="Our numbers">
      {STATS_DATA.map((stat, index) => (
        <StatItem key={stat.id} {...stat} animate={animate} delay={index * 150} />
      ))}
    </section>
  );
}

export default StatsSection;
