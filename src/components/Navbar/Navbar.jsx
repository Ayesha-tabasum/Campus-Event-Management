
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Menu,
  X,
  CalendarDays
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">
            <CalendarDays size={24} />
          </span>

          <span>
            Campus<span className="logo-highlight">Connect</span>
          </span>
        </Link>

        <nav className={`nav-menu ${isOpen ? "active" : ""}`}>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="nav-link"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/register"
            className="nav-register"
            onClick={closeMenu}
          >
            Register Now
          </Link>

        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
