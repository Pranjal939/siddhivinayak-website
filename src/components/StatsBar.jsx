import React from 'react';
import './StatsBar.css';
import useReveal from '../hooks/useReveal';

const stats = [
  { icon: 'fa-user-tie', number: '5+', label: 'YEARS OF EXPERTISE' },
  { icon: 'fa-map-marked-alt', number: '10+', label: 'GLOBAL BRANCHES' },
  { icon: 'fa-users', number: '5,000+', label: 'CUSTOMERS' },
];

const StatsBar = () => {
  const ref = useReveal();

  return (
    <section className="stats-bar" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className={`stat-item reveal from-bottom reveal-delay-${idx + 1}`}>
              <div className="stat-icon">
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
