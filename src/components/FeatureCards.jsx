import React from 'react';
import './FeatureCards.css';
import useReveal from '../hooks/useReveal';

const cards = [
  {
    icon: 'fa-industry',
    title: 'YOUR INDUSTRY',
    color: '#1a7a6e',
    desc: 'We serve a specific requirement and processes of your industry. We know what you need and what are your technical solutions. Address full automotive sector.',
  },
  {
    icon: 'fa-flask',
    title: 'OUR SOLUTIONS',
    color: '#fff',
    dark: true,
    desc: 'Here you will find all our solutions from adhesives, chemical offerings, to know-how in adhesive settings on our solutions and today starts to know the range for the settings.',
  },
  {
    icon: 'fa-cog',
    title: 'OUR SERVICES',
    color: '#1a7a6e',
    desc: 'At our services center, we can offer every part of expertise or skills we need and we build applications to outperform services to build your production in the confidence of your location.',
  },
];

const FeatureCards = () => {
  const ref = useReveal();

  return (
    <section className="feature-section" ref={ref}>
      <div className="feature-cards">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`feature-card ${card.dark ? 'dark' : ''} reveal reveal-delay-${idx + 1}`}
          >
            <div className="feature-icon">
              <i className={`fas ${card.icon}`}></i>
            </div>
            <h3 className="feature-title">{card.title}</h3>
            <p className="feature-desc">{card.desc}</p>
            <a href="#" className="feature-btn">Read More</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
