import React from 'react';
import './MaintenanceSection.css';
import useReveal from '../hooks/useReveal';

const steps = [
  { icon: 'fa-broom', label: 'CLEANING' },
  { icon: 'fa-tools', label: 'DISMANTLING' },
  { icon: 'fa-sync-alt', label: 'RECONDITIONING' },
  { icon: 'fa-puzzle-piece', label: 'ASSEMBLY' },
];

const MaintenanceSection = () => {
  const ref = useReveal();

  return (
    <section className="maintenance-section" ref={ref}>
      <div className="maintenance-inner">
        <h2 className="maint-heading reveal from-bottom">MAINTENANCE PRODUCTS</h2>

        <div className="maint-steps">
          {steps.map((step, idx) => (
            <div key={idx} className={`maint-step reveal from-bottom reveal-delay-${idx + 1}`}>
              <div className="maint-icon">
                <i className={`fas ${step.icon}`}></i>
              </div>
              {idx < steps.length - 1 && <div className="maint-line"></div>}
              <span className="maint-label">{step.label}</span>
            </div>
          ))}
        </div>

        <p className="maint-desc reveal from-bottom">
          In the maintenance process of capital goods, time is one of the most important factors. It is therefore all the more
          important to select the right chemical agent. For example, selecting an efficient cleaner from Bonderite can save up
          to 20% time when steaming down chassis before disassembling components. In assembly, you must be able to rely on
          proven products that are designed for a wide range of applications.
        </p>
      </div>
    </section>
  );
};

export default MaintenanceSection;
