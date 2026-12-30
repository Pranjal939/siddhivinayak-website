import React from 'react';
import './ServicesSection.css';
import useReveal from '../hooks/useReveal';

const services = [
  {
    title: 'LABORATORIES',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80',
  },
  {
    title: 'TECHNICAL TRAINING',
    image: 'https://images.unsplash.com/photo-1543269665-3e9b5a9b9c03?w=600&q=80',
  },
  {
    title: 'DECANTING & CUSTOMIZING',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
  },
  {
    title: 'MIXING/BLENDING & FORMULATING',
    image: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600&q=80',
  },
  {
    title: 'ADHESIVE COMPETENCE CENTER',
    image: 'https://images.unsplash.com/photo-1587613868043-96a01555dd99?w=600&q=80',
  },
];

const ServicesSection = () => {
  const ref = useReveal();

  return (
    <section className="services-section" ref={ref}>
      <div className="container">
        <div className="services-header">
          <div>
            <span className="services-label">WHAT WE OFFER</span>
            <h2 className="services-heading">OUR SERVICES</h2>
          </div>
          <p className="services-desc">
            We offer you innovative solutions and the appropriate services around your application:
            With technical advice and training, we support you through know-how transfer in production and development.
            On request, we conduct customer-specific application tests in our laboratories and our Adhesive Competence Center.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc, idx) => (
            <div key={idx} className={`service-card reveal from-bottom reveal-delay-${(idx % 4) + 1}`}>
              <div className="service-img-wrap">
                <img src={svc.image} alt={svc.title} />
                <div className="service-overlay">
                  <span>Learn More <i className="fas fa-arrow-right"></i></span>
                </div>
              </div>
              <h4 className="service-title">{svc.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
