import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { personalInfo, navigationLinks } from "../../data/socialLinks";
import { scrollToSection, scrollToTop } from "../../utils/scroll";
import BrandBadge from "../common/BrandBadge";
import { GithubIcon, LinkedinIcon } from "../common/SocialIcons";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href.replace("#", ""));
  };

  return (
    <footer className="portfolio-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandBadge className="footer-logo-badge" />
            <div className="footer-brand-info">
              <span className="footer-author">{personalInfo.name}</span>
              <span className="footer-tagline">Full Stack Web Developer</span>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <ul className="footer-nav-links">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="footer-nav-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            onClick={scrollToTop}
            className="footer-back-to-top"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-copy">
            <p>
              &copy; {CURRENT_YEAR} {personalInfo.name}. Designed &amp; engineered with React &amp; custom CSS.
            </p>
          </div>

          <div className="footer-social-icons">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="footer-social-icon-btn"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-social-icon-btn"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-social-icon-btn"
              aria-label="Send Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
