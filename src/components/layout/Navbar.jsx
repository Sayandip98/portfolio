import React, { useState, useEffect, useCallback } from "react";
import { Menu, X, ArrowUpRight, FileDown } from "lucide-react";
import { RESUME_URL, RESUME_FILENAME, SECTION_IDS } from "../../constants/config";
import { navigationLinks, personalInfo } from "../../data/socialLinks";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { scrollToSection } from "../../utils/scroll";
import BrandBadge from "../common/BrandBadge";
import MobileDrawer from "./MobileDrawer";
import "./Navbar.css";

export default function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEscapeKey(isMobileMenuOpen, closeMobileMenu);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToSection(href.replace("#", ""));
  };

  return (
    <header className={`navbar-header ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="container navbar-container">
        <a
          href="#hero"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, "#hero")}
          aria-label="Sayandip Kundu — Home"
        >
          <BrandBadge className="navbar-logo-badge" />
          <div className="navbar-brand-text">
            <span className="brand-name">{personalInfo.name}</span>
            <span className="brand-role">Software Developer</span>
          </div>
        </a>

        <nav className="navbar-nav-desktop" aria-label="Main Navigation">
          <ul className="nav-links-list">
            {navigationLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.name} className="nav-item">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`nav-link ${isActive ? "active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.name}
                    {isActive && <span className="nav-active-pill" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions-desktop">
          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            className="btn btn-secondary btn-navbar"
            title="Download Sayandip Kundu's Resume"
          >
            <FileDown size={15} />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="btn btn-outline-cyan btn-navbar"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="navbar-mobile-toggle"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        activeSection={activeSection}
        onClose={closeMobileMenu}
        onNavigate={handleNavClick}
      />
    </header>
  );
}
