import React from 'react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span><i className="fas fa-phone"></i> +91 98241 43711</span>
          <span><i className="fas fa-envelope"></i> info@siddhivinayakltd.com</span>
        </div>
        <div className="topbar-right">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
