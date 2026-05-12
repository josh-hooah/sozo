import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Sozo</h2>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sozo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;