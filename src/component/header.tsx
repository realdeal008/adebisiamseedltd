"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./../component/ThemeToggle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Left Cluster */}
        <div className="navbar-left">
          <div className="company-name">ADEBISI AMSEED GLOBAL LTD</div>
          <div className="divider"></div>
          <div className="tagline">Multi-Industry Excellence</div>
        </div>

        {/* Right Cluster */}
        <div className="navbar-right">
          {/* Desktop Links */}
          <div className="desktop-links">
            <a href="#services" className="nav-link">Services</a>
            <a href="#portfolio" className="nav-link">Portfolio</a>
            <a href="#about" className="nav-link">About</a>
            <div className="nav-line">
            <ThemeToggle />
            <a href="#contact" className="cta-button">
              <span className="cta-text">Get Quote</span>
              <ArrowUpRight size={14} />
            </a>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
<div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
  <div className="mobile-nav-content">
    <a href="#services" className="mobile-nav-link" onClick={closeMenu}>Services</a>
    <a href="#portfolio" className="mobile-nav-link" onClick={closeMenu}>Portfolio</a>
    <a href="#about" className="mobile-nav-link" onClick={closeMenu}>About</a>
    <div className="mobile-nav-link">
      <ThemeToggle />
    </div>
  </div>

  {/* CTA pinned to bottom */}
  <a href="#contact" className="mobile-nav-link cta-mobile" onClick={closeMenu}>
    Get Quote
  </a>
</div>


    </nav>
  );
}
