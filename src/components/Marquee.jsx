import '../styles/Marquee.css';

const skills = [
  'Django', 'TensorFlow', 'Docker', 'AWS', 'Figma',
  'Tailwind', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript',
  'React', 'Node.js', 'Python', 'MongoDB', 'Git',
];

// The list is repeated 3x for a seamless loop; only the first copy is exposed to screen readers.
function Marquee() {
  return (
    <div className="marquee-wrapper" role="group" aria-label="Technologies we use">
      <div className="marquee-track">
        {[0, 1, 2].map((copy) =>
          skills.map((skill) => (
            <div className="Marqueebox" key={`${copy}-${skill}`} aria-hidden={copy > 0 ? true : undefined}>
              <span className="Marqueespan" aria-hidden="true" />
              {skill}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Marquee;
