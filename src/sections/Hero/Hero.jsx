import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Send, Mail, FileDown, MapPin } from "lucide-react";
import { RESUME_URL, RESUME_FILENAME } from "../../constants/config";
import { personalInfo } from "../../data/socialLinks";
import { scrollToSection } from "../../utils/scroll";
import { GithubIcon, LinkedinIcon } from "../../components/common/SocialIcons";
import "./Hero.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Hero() {
  const handleScrollLink = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section id="hero" className="hero-section" aria-label="Hero Introduction">
      <div className="container hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge-wrapper">
            <div className="hero-status-badge">
              <span className="hero-status-dot" />
              <span className="hero-status-text">Available for Developer Roles &amp; Collaborations</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-name-label">
            <span className="hero-greeting">Hello, I'm</span>
            <span className="hero-author-name">{personalInfo.name}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-headline">
            Building Digital Experiences with{" "}
            <span className="hero-highlight-accent">Code &amp; Architecture.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-description">
            Full-stack developer focused on architecting high-performance React web applications, scalable backend systems, and crafting responsive user interfaces with clean engineering practices.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta-group">
            <a
              href="#projects"
              onClick={(e) => handleScrollLink(e, "projects")}
              className="btn btn-primary hero-btn"
            >
              <span>Explore My Work</span>
              <ArrowRight size={17} />
            </a>

            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="btn btn-secondary hero-btn"
              title="Download Sayandip Kundu's Resume PDF"
            >
              <FileDown size={17} />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollLink(e, "contact")}
              className="btn btn-outline-cyan hero-btn"
            >
              <span>Get in Touch</span>
              <Send size={15} />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-socials-wrapper">
            <span className="hero-social-label">Connect</span>
            <div className="hero-social-links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hero-social-btn"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={17} />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-social-btn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={17} />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="hero-social-btn"
                aria-label="Send Email"
              >
                <Mail size={17} />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-composition-wrapper">
            <div className="hero-portrait-card">
              <div className="hero-portrait-img-box">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="hero-portrait-image"
                />
                <div className="hero-portrait-gradient-overlay" />

                <div className="hero-portrait-tag">
                  <MapPin size={13} className="hero-tag-icon" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
