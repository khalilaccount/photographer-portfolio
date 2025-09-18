import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDarkMode);

    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode);

    if (newDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <h1 className="logo">John Doe</h1>
        <div className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
          <ul>
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <li>Home</li>
            </Link>
          </ul>
          <ul>
            <Link to="/portfolio" onClick={() => setMobileMenuOpen(false)}>
              <li>Portfolio</li>
            </Link>
          </ul>
          <ul>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
              <li>About</li>
            </Link>
          </ul>
          <ul>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <li>Contact</li>
            </Link>
          </ul>
        </div>
        <button
          className={`toggle-btn ${darkMode ? "dark" : ""}`}
          onClick={toggleDarkMode}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button
          className={`mobile-menu-btn ${mobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
