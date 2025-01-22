// footer.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-auto">
            <a href="#faq" className="footer-link">FAQ</a>
          </div>
          <div className="col-auto">
            <a href="#contact" className="footer-link">Contact</a>
          </div>
          <div className="col-auto">
            <a href="#imprint" className="footer-link">Imprint</a>
          </div>
          <div className="col-auto">
            <a href="#privacy" className="footer-link">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
