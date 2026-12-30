import React from 'react';
import './AboutSection.css';
import useReveal from '../hooks/useReveal';

const AboutSection = () => {
  const ref = useReveal();

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          <div className="about-img reveal">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&q=80"
              alt="Shiddhivinayak Enterprise Team"
            />
          </div>
          <div className="about-content reveal from-right">
            <span className="about-label">WELCOME TO</span>
            <h2 className="about-heading">SHIDDHIVINAYK ENTERPRISE</h2>
            <p className="about-text">
              <strong className="highlight">Shiddhivinayak Enterprise</strong> serves as a trusted distributor and solutions
              provider, combining advanced technological offerings from industry leaders with decades of expertise in process
              and application technologies. We align with emerging market trends, delivering innovative solutions to businesses
              for over <strong>10 years</strong>.
            </p>
            <p className="about-text">
              <strong className="highlight">Shiddhivinayak Enterprise</strong> offers specialized solutions for industries such
              as automotive engineering, construction, plastics, electrical, aerospace, marine, container and cabinet
              manufacturing, wind energy, packaging, and hygiene and material protection for textiles and plastics.
            </p>
            <p className="about-text">
              Our Swiss portfolio includes a wide range of products such as adhesives, sealants, composite materials, resins,
              electronic casting and encapsulation, lubricant additives, packaging and labeling adhesives, as well as additives
              for hygiene and material protection.
            </p>
            <a href="#" className="about-btn">Read More</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
