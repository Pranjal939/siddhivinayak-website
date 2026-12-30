import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'HOME', href: '#home' },
  {
    label: 'COMPANY',
    href: '#',
    children: [
      { label: 'Company Overview', href: '#' },
      { label: 'Production', href: '#' },
      { label: 'SHE Policy', href: '#' },
      { label: 'Certificate & Awards', href: '#' },
      { label: 'Downloads', href: '#' },
      { label: 'Life@Siddhi Vinayak', href: '#' },
    ],
  },
  {
    label: 'DIVISION',
    href: '#',
    children: [
      { label: 'Dyestuff Division', href: '#' },
      { label: 'Sulphur & Silica Chemical Division', href: '#' },
      { label: 'Water Purification Division', href: '#' },
      { label: 'Chlor Alkali Division', href: '#' },
      { label: 'Pharma Division', href: '#' },
      { label: 'Dye Intermediate Division', href: '#' },
    ],
  },
  { label: 'VENDOR REGISTRATION', href: '#' },
  { label: 'SHE POLICY', href: '#' },
  { label: 'GALLERY', href: '#' },
  { label: 'CAREER', href: '#' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 90);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseEnter = (idx) => {
    clearTimeout(timeoutRef.current);
    setOpenMenu(idx);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <>
      {/* Spacer so sticky nav doesn't hide content */}
      {sticky && <div className="navbar-spacer" />}

      <nav className={`navbar ${sticky ? 'sticky' : ''}`}>
        <div className="navbar-inner">

          {/* ── Logo ── */}
          <a href="#home" className="navbar-logo">
            <div className="logo-dots">
              {[...Array(9)].map((_, i) => (
                <span key={i} className={`dot-cell dot-${i}`}></span>
              ))}
            </div>
            <div className="logo-text">
              <span className="logo-name">
                SIDDHI<span className="logo-green">VINAYAK</span>
              </span>
              <span className="logo-tagline">Enterprise</span>
            </div>
          </a>

          {/* ── Desktop nav ── */}
          <ul className="nav-links">
            {navItems.map((item, idx) => (
              <li
                key={idx}
                className={`nav-item ${item.children ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.children && handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
              >
                <a href={item.href} className="nav-link">
                  {item.label}
                  {item.children && (
                    <i className={`fas fa-chevron-down nav-caret ${openMenu === idx ? 'open' : ''}`}></i>
                  )}
                </a>

                {item.children && openMenu === idx && (
                  <ul className="dropdown">
                    {item.children.map((child, cIdx) => (
                      <li key={cIdx}>
                        <a href={child.href} className="dropdown-link">
                          <i className="fas fa-angle-right dropdown-icon"></i>
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* ── Hamburger ── */}
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* ── Mobile menu ── */}
        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {navItems.map((item, idx) => (
            <div key={idx} className="mobile-item">
              <div
                className="mobile-link"
                onClick={() => item.children
                  ? setOpenMobileSub(openMobileSub === idx ? null : idx)
                  : setMobileOpen(false)
                }
              >
                <a href={item.href}>{item.label}</a>
                {item.children && (
                  <i className={`fas fa-chevron-${openMobileSub === idx ? 'up' : 'down'}`}></i>
                )}
              </div>

              {item.children && openMobileSub === idx && (
                <div className="mobile-sub">
                  {item.children.map((child, cIdx) => (
                    <a
                      key={cIdx}
                      href={child.href}
                      className="mobile-sub-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
