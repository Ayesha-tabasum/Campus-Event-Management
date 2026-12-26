
import {
  CalendarDays,
  Mail,
  ArrowUp
} from "lucide-react";

import "./Footer.css";

function Footer() {

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "Events", link: "/events" },
    { name: "Registration", link: "/register" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" }
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Information */}

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <CalendarDays size={28} />
            <span>CampusEvents</span>
          </a>

          <p>
            Discover exciting campus events, connect with
            students, and make your university life memorable.
          </p>

          {/* Social Links */}

          <div className="footer-socials">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <span className="social-text">f</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <span className="social-text">◎</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span className="social-text">in</span>
            </a>

          </div>

        </div>


        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((item) => (
              <li key={item.name}>
                <a href={item.link}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

        </div>


        {/* Contact Information */}

        <div className="footer-contact">

          <h3>Contact Us</h3>

          <div className="footer-contact-item">
            <Mail size={18} />
            <span>events@university.edu</span>
          </div>

          <p>University Campus, Pakistan</p>

          <a href="/contact" className="footer-contact-link">
            Get in Touch
          </a>

        </div>

      </div>


      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} CampusEvents.
          All rights reserved.
        </p>

        <a href="/" className="back-to-top">
          Back to Top
          <ArrowUp size={17} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;
