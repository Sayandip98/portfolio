import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Check, Copy, ArrowUpRight, Phone } from "lucide-react";
import { personalInfo } from "../../data/socialLinks";
import { copyToClipboard } from "../../utils/clipboard";
import { GithubIcon, LinkedinIcon } from "../../components/common/SocialIcons";

export default function ContactInfo() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await copyToClipboard(personalInfo.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  return (
    <motion.div
      className="contact-info-col"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="contact-info-card card-base">
        <h3 className="info-card-title">Direct Connection</h3>
        <p className="info-card-desc">
          Feel free to email directly or connect across professional networks.
        </p>

        <div className="contact-email-box">
          <div className="email-meta">
            <span className="email-label">Email Address</span>
            <a href={`mailto:${personalInfo.email}`} className="email-link">
              {personalInfo.email}
            </a>
          </div>
          <button
            onClick={handleCopyEmail}
            className="copy-btn"
            title="Copy email to clipboard"
            aria-label="Copy email address"
          >
            {copiedEmail ? <Check size={16} className="text-cyan" /> : <Copy size={16} />}
          </button>
        </div>

        {copiedEmail && (
          <span className="copy-notice">✓ Email address copied to clipboard!</span>
        )}

        <div className="contact-meta-list">
          {personalInfo.phone && (
            <div className="contact-meta-item">
              <Phone size={16} className="meta-icon" />
              <a
                href={`tel:${personalInfo.phone.replace(/[^\d+]/g, "")}`}
                className="email-link"
              >
                {personalInfo.phone}
              </a>
            </div>
          )}
          <div className="contact-meta-item">
            <MapPin size={16} className="meta-icon" />
            <span>Based in {personalInfo.location}</span>
          </div>
          <div className="contact-meta-item">
            <Clock size={16} className="meta-icon" />
            <span>Timezone: {personalInfo.timezone}</span>
          </div>
        </div>

        <div className="contact-social-buttons">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-connect-btn"
          >
            <GithubIcon size={18} />
            <span>GitHub</span>
            <ArrowUpRight size={14} className="arrow-icon" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-connect-btn"
          >
            <LinkedinIcon size={18} />
            <span>LinkedIn</span>
            <ArrowUpRight size={14} className="arrow-icon" />
          </a>
        </div>
      </div>

      <div className="availability-card card-base">
        <div className="avail-badge">
          <span className="avail-pulse" />
          <span className="avail-text">Current Status</span>
        </div>
        <h4 className="avail-heading">Actively Seeking Opportunities</h4>
        <p className="avail-desc">
          Open to Full-Stack Developer, Software Engineer, and React engineering positions and high-impact web collaborations.
        </p>
      </div>
    </motion.div>
  );
}
