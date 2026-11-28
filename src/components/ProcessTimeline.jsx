import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../Servicestyles/Form.css';

gsap.registerPlugin(ScrollTrigger);

// Was "Form.jsx" - renamed because the site now has real forms. Each service passes its own steps.
const ProcessTimeline = ({ steps = [] }) => {
  const rootRef = useRef(null);
  const lineRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const wide = window.matchMedia('(min-width: 769px)').matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: { trigger: lineRef.current, start: 'top center', end: 'bottom center', scrub: true },
        }
      );

      root.querySelectorAll('.timeline-item').forEach((el, index) => {
        const from = { opacity: 0 };
        if (wide) from.x = index % 2 === 0 ? -120 : 120;
        else from.y = 30;
        gsap.fromTo(el, from, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [steps]);

  return (
    <ol className="timeline-container" ref={rootRef} style={{ listStyle: 'none' }}>
      <div className="timeline-line" ref={lineRef} aria-hidden="true" />
      {steps.map((step, index) => (
        <li key={step.title} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
          <div className="content">
            <span className="step">{step.step || `STEP ${index + 1}`}</span>
            <h3 className="txt">{step.title}</h3>
            <p className="txt2">{step.desc}</p>
          </div>
          <div className="dot" aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
};

export default ProcessTimeline;
