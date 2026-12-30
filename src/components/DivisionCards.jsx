import React from 'react';
import './DivisionCards.css';
import useReveal from '../hooks/useReveal';

const divisions = [
  {
    title: 'DYESTUFF DIVISION',
    icon: 'fa-tint',
    image: 'https://images.unsplash.com/photo-1612532275214-e4ca76d0e4d1?w=600&q=80',
  },
  {
    title: 'SULPHUR & SILICA CHEMICAL DIVISION',
    icon: 'fa-atom',
    image: 'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&q=80',
  },
  {
    title: 'WATER PURIFICATION DIVISION',
    icon: 'fa-water',
    image: 'https://images.unsplash.com/photo-1594200741010-6e96ca4b3faf?w=600&q=80',
  },
  {
    title: 'WATER PURIFICATION DIVISION',
    icon: 'fa-flask',
    image: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600&q=80',
  },
  {
    title: 'CHLOR ALKALI DIVISION',
    icon: 'fa-industry',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80',
  },
  {
    title: 'PHARMA DIVISION',
    icon: 'fa-capsules',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80',
  },
  {
    title: 'DYE INTERMEDIATE DIVISION',
    icon: 'fa-vial',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80',
  },
  {
    title: 'DYESTUFF DIVISION',
    icon: 'fa-palette',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
  },
];

const DivisionCards = () => {
  const ref = useReveal();

  return (
    <section className="division-section" ref={ref}>
      <div className="container">
        <h2 className="division-heading reveal from-bottom">OUR DIVISIONS</h2>
        <div className="division-grid">
          {divisions.map((div, idx) => (
            <div
              key={idx}
              className={`division-card reveal ${idx % 2 === 0 ? '' : 'from-right'} reveal-delay-${(idx % 4) + 1}`}
            >
              <div className="division-img-wrap">
                <img src={div.image} alt={div.title} className="division-img" loading="lazy" />
                <div className="division-icon-wrap">
                  <i className={`fas ${div.icon}`}></i>
                </div>
              </div>
              <h4 className="division-title">{div.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DivisionCards;
