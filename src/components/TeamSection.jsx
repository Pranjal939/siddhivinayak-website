import React from 'react';
import './TeamSection.css';
import useReveal from '../hooks/useReveal';

const team = [
  { name: 'GUNDERAO MANURKAR', role: 'Electro Potting Expert', desc: 'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.' },
  { name: 'GUNDERAO MANURKAR', role: 'Adhesives Specialist', desc: 'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.' },
  { name: 'GUNDERAO MANURKAR', role: 'Composites Expert', desc: 'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.' },
  { name: 'GUNDERAO MANURKAR', role: 'Tooling Specialist', desc: 'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.' },
];

const TeamSection = () => {
  const ref = useReveal();

  return (
    <section className="team-section" ref={ref}>
      <div className="container">
        <div className="team-header">
          <span className="team-label">OUR TEAM</span>
          <h2 className="team-heading">CONTACT OUR EXPERTS!</h2>
        </div>
        <div className="team-grid">
          {team.map((member, idx) => (
            <div key={idx} className={`team-card reveal from-bottom reveal-delay-${idx + 1}`}>
              <div className="team-photo">
                <img
                  src={`https://randomuser.me/api/portraits/men/${40 + idx}.jpg`}
                  alt={member.name}
                />
              </div>
              <h4 className="team-name">{member.name}</h4>
              <span className="team-role">{member.role}</span>
              <p className="team-desc">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
