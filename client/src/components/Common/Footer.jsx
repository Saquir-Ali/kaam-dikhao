import React from "react";
import { Link } from "react-router-dom";
import "../../styles/index.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h2 className="footer-brand">Kaam Dikhao</h2>
          <p className="footer-description">
            Build your stunning portfolio in minutes. Free, fast, and powerful.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="footer-section-title">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">
                About
              </Link>
            </li>
            <li>
              <Link to="/templates" className="footer-link">
                Templates
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact / Socials */}
        <div>
          <h3 className="footer-section-title">Get in Touch</h3>
          <ul className="footer-links">
            <li>
              <a href="mailto:support@kaamdikhao.in" className="footer-link">
                support@kaamdikhao.in
              </a>
            </li>
            {/* Add actual links */}
            <li>
              <a href="#" className="footer-link">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-copyright">
        &copy; {currentYear} Kaam Dikhao. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
