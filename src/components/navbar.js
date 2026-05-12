import React, { useState, useEffect } from "react";
import './navbar.css'
import { Link } from "react-router-dom";
import logo from "../images/s4-removebg-preview.png"

function Navbar({ theme, toggleTheme })  {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const user = localStorage.getItem("sozo_user");
    setIsLoggedIn(user);
  }, []);

  return (
    <nav 
    className={`navbar ${theme === 'dark' ? "darknav" : "lightnav"} ${scrolled ? "scrolled" : ""}`}  
    style={{ width: "100%"}}>
      <div className='nav-container'>
        <Link to="/">
          <img src={logo} alt="sozo logo" className= 'slogo' />
        </Link>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`} style={{}}>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/service'>Service</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            <li><Link to='/feed'>Feed</Link></li>
          </ul>

        <div className="nav-actions">
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          {!isLoggedIn && (
            <Link to="/signup">
              <button className="nav-btn" >Get Started</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;