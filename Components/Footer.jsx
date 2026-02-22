import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h3>JobPortal</h3>
        <p>Find your dream job with ease.</p>
      </div>

      <div className="footer-links">
        <a href="/">Jobs</a>
        <a href="/saved">Saved Jobs</a>
        <a href="/applied">Applied Jobs</a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
