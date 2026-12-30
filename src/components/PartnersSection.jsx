import React from 'react';
import './PartnersSection.css';
import useReveal from '../hooks/useReveal';

const partners = [
  { name: 'BASF', color: '#005f7a', text: '■ BASF\nWe create chemistry' },
  { name: 'DOW', color: '#cc0000', text: '◆ DOW' },
  { name: 'DuPont', color: '#cc0000', text: '◄ DUPONT ►' },
  { name: 'Merck', color: '#009999', text: 'MERCK' },
  { name: 'Henkel', color: '#cc0000', text: 'Henkel' },
  { name: 'Huntsman', color: '#003399', text: 'HUNTSMAN\nEnriching lives through innovation' },
  { name: 'Porcher Industries', color: '#666', text: 'porcher industries' },
  { name: 'Songwon', color: '#003399', text: '〉〉 SONGWON' },
];

const PartnersSection = () => {
  const ref = useReveal();

  return (
    <section className="partners-section" ref={ref}>
      <div className="container">
        <div className="partners-layout">
          <div className="partners-left reveal">
            <span className="partners-label">PARTNERS</span>
            <h2 className="partners-heading">OUR PARTNERS<br />IN INDIA</h2>
          </div>
          <div className="partners-grid">
            {partners.map((p, idx) => (
              <div key={idx} className={`partner-logo reveal from-bottom reveal-delay-${(idx % 4) + 1}`}>
                <span className="partner-name" style={{ color: p.color }}>{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
