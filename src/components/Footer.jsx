import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Useful Links */}
            <div className="footer-col">
              <h4 className="footer-title">USEFUL LINKS</h4>
              <ul>
                {['Home','Company','Division','Vendor Registration','SHE Policy','Gallery','Career','Contact'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Industry */}
            <div className="footer-col">
              <h4 className="footer-title">INDUSTRY</h4>
              <ul>
                {['Company Overview','Production','SHE Policy','Certificate & Awards','Downloads','Life@Siddhi Vinayak'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Our Solutions */}
            <div className="footer-col">
              <h4 className="footer-title">OUR SOLUTIONS</h4>
              <ul>
                {['Company Overview','Production','SHE Policy','Certificate & Awards','Downloads','Life@Siddhi Vinayak'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div className="footer-col">
              <h4 className="footer-title">OUR SERVICES</h4>
              <ul>
                {['Laboratories','Technical Training','Decanting & Customizing','Mixing/Blending & Formulating','Adhesive Competence Center'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="footer-col">
              <h4 className="footer-title">CONTACT US</h4>
              <div className="footer-contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>HEAD OFFICE</strong>
                  <p>90-32, Sanjivni Complex, Near Paldisagar Railway Crossing, Jashudanagar, Vatva Ahmedabad 382445</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <strong>CONTACT NO</strong>
                  <p>+91 98241 43916</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <i className="fas fa-fax"></i>
                <div>
                  <strong>FAX</strong>
                  <p>+91 76005 99933</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <strong>EMAIL</strong>
                  <p>info@siddhivinayakltd.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>2025 © Shiddhivinayak Enterprise. All Rights Reserved.</span>
          <div className="footer-socials">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-xing"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
