import { useState } from 'react';
import '../styles/Portfoliobottom.css';

const FILTERS = ['All', 'Full Stack', 'Mobile', 'AI/ML', 'UI/UX'];

// Unsplash serves any width: ask for what we display instead of 1200px originals.
const img = (id) => `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;

const PROJECTS = [
  { category: 'Full Stack', title: 'Analytics Dashboard', tags: ['React', 'Node.js', 'MongoDB'], image: img('photo-1551288049-bebda4e38f71') },
  { category: 'Mobile', title: 'Fitness Tracker App', tags: ['React Native', 'Firebase'], image: img('photo-1576091160550-2173dba999ef') },
  { category: 'AI/ML', title: 'AI Chatbot SaaS', tags: ['Next.js', 'OpenAI', 'Postgres'], image: img('photo-1677442136019-21780ecad995') },
  { category: 'Full Stack', title: 'Learning Platform', tags: ['MERN', 'Stripe'], image: img('photo-1516321318423-f06f85e504b3') },
  { category: 'UI/UX', title: 'Social Analytics', tags: ['Figma', 'Framer'], image: img('photo-1559028012-481c04fa702d') },
  { category: 'Full Stack', title: 'Crypto Trading UI', tags: ['React', 'WebSocket'], image: img('photo-1639762681485-074b7f938ba0') },
];

export default function PortfolioSection() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section className="pf-wrap" aria-label="Portfolio projects">
      <div className="pf-filters" role="group" aria-label="Filter projects by category">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`pf-filter${active === filter ? ' is-active' : ''}`}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <ul className="pf-grid" aria-live="polite">
        {visible.map((project) => (
          <li className="pf-card" key={project.title}>
            <img src={project.image} alt={`${project.title} project preview`} width="800" height="560" loading="lazy" decoding="async" />
            <div className="pf-overlay" />
            <div className="pf-content">
              <p className="pf-category">{project.category}</p>
              <h3>{project.title}</h3>
              <div className="pf-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
