

import "../styles/Features.css";
import {
  FaRocket,
  FaLaptop,
  FaShieldAlt,
  FaHeadset
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaRocket />,
      title: "Fast & Reliable",
      subtitle: "Development"
    },
    {
      icon: <FaLaptop />,
      title: "Modern & Responsive",
      subtitle: "Design"
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure & Scalable",
      subtitle: "Solutions"
    },
    {
      icon: <FaHeadset />,
      title: "Dedicated Support",
      subtitle: "Worldwide"
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">

        {features.map((feature, index) => (
          <div className="feature-item" key={feature.title}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <div className="feature-content">
              <h3>{feature.title}</h3>
              <p>{feature.subtitle}</p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default Features;
