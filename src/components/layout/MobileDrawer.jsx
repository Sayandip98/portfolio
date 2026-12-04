import React from "react";
import { X, ArrowUpRight, FileDown } from "lucide-react";
import { RESUME_URL, RESUME_FILENAME } from "../../constants/config";
import { navigationLinks, personalInfo } from "../../data/socialLinks";
import BrandBadge from "../common/BrandBadge";

export default function MobileDrawer({ isOpen, activeSection, onClose, onNavigate }) {
  return (
    <>
      <div
        className={`mobile-menu-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`mobile-menu-drawer ${isOpen ? "open" : ""}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <BrandBadge className="navbar-logo-badge" />
            <button
              className="mobile-close-btn"
              onClick={onClose}
              aria-label="Close mobile menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="mobile-nav-links">
            {navigationLinks.map((link, idx) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.name} className="mobile-nav-item">
                  <a
                    href={link.href}
                    onClick={(e) => onNavigate(e, link.href)}
                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  >
                    <span className="mobile-link-index">0{idx + 1}.</span>
                    <span className="mobile-link-text">{link.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-menu-footer">
            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="btn btn-secondary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <FileDown size={16} />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => onNavigate(e, "#contact")}
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span>Let's Talk</span>
              <ArrowUpRight size={16} />
            </a>
            <p className="mobile-footer-note">{personalInfo.location} • Open to Inquiries</p>
          </div>
        </div>
      </div>
    </>
  );
}
