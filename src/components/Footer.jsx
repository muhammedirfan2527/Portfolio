import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div id="contact">

    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <h2 className="contact-heading">Get in Touch</h2>
          <p className="contact-item">📞 +91 8943434188 (message only)</p>
          <p className="contact-item">✉️ irfanchaneliparambil@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()}. All rights reserved.</p>
      </div>
    </footer>
          </div>
  );
}

export default Footer;
