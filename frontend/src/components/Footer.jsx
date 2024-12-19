import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer bg-light py-3">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-auto">
            <a href="#faq" className="footer-link">
              FAQ
            </a>
          </div>
          <div className="col-auto">
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </div>
          <div className="col-auto">
            <a href="#imprint" className="footer-link">
              Imprint
            </a>
          </div>
          <div className="col-auto">
            <a href="#privacy" className="footer-link">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
