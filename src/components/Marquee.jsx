// import '../styles/Marquee.css';

// const skills = [
//   'Django', 'TensorFlow', 'Docker', 'AWS', 'Figma',
//   'Tailwind', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript',
//   'React', 'Node.js', 'Python', 'MongoDB', 'Git',
// ];

// // The list is repeated 3x for a seamless loop; only the first copy is exposed to screen readers.
// function Marquee() {
//   return (
//     <div className="marquee-wrapper" role="group" aria-label="Technologies we use">
//       <div className="marquee-track">
//         {[0, 1, 2].map((copy) =>
//           skills.map((skill) => (
//             <div className="Marqueebox" key={`${copy}-${skill}`} aria-hidden={copy > 0 ? true : undefined}>
//               <span className="Marqueespan" aria-hidden="true" />
//               {skill}
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// export default Marquee;

import "../styles/Marquee.css";

import {
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiGit,
  SiDjango,
  SiTensorflow,
  SiDocker,
  // SiAmazonwebservices,
  SiFigma,
  SiTailwindcss,
  SiHtml5,
  // SiCss3,
  // SiJava
} from "react-icons/si";

const technologies = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "Django", Icon: SiDjango, color: "#092E20" },
  { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  // { name: "AWS", Icon: SiAmazonwebservices, color: "#FF9900" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  // { name: "CSS3", Icon: SiCss3, color: "#1572B6" },
  // { name: "Java", Icon: SiJava, color: "#007396" },
];

const Marquee = () => {
  return (
    <section className="tech-section">
      <div className="tech-track-wrapper">
        <div className="tech-track">
          {[...technologies, ...technologies].map((tech, index) => {
            const Icon = tech.Icon;

            return (
              <div className="tech-item" key={index}>
                <Icon className="tech-icon" style={{ color: tech.color }} />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
