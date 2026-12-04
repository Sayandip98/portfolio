import React from "react";
import { motion } from "framer-motion";
import { Compass, CheckCircle2, Terminal } from "lucide-react";
import { aboutData } from "../../data/about";
import { personalInfo } from "../../data/socialLinks";
import SectionHeader from "../../components/common/SectionHeader";
import "./About.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function About() {
  const { badge, headline, paragraphs, highlights, terminal } = aboutData;

  return (
    <section id="about" className="section-wrapper about-section" aria-label="About Sayandip Kundu">
      <div className="container">
        <SectionHeader
          tag="01. Background & Philosophy"
          title="Engineering with Purpose &"
          highlight="Continuous Curiosity."
          description="A developer who views code as a vehicle for clarity and problem solving. Dedicated to creating responsive web applications and scalable, performant digital solutions."
        />

        <motion.div
          className="about-bento-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="bento-card bento-card-main card-base">
            <div className="bento-badge">
              <Compass size={16} />
              <span>{badge}</span>
            </div>
            <h3 className="bento-headline">{headline}</h3>
            {paragraphs.map((text, idx) => (
              <p key={idx} className="bento-paragraph">
                {text}
              </p>
            ))}

            <div className="bento-highlights">
              {highlights.map((item) => (
                <div key={item} className="bento-highlight-item">
                  <CheckCircle2 size={16} className="highlight-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bento-card bento-card-code card-base">
            <div className="about-terminal-window">
              <div className="about-terminal-header">
                <div className="terminal-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="terminal-file-title">
                  <Terminal size={14} className="terminal-icon" />
                  <span>{terminal.fileName}</span>
                </div>
                <div className="terminal-badge">{terminal.version}</div>
              </div>

              <div className="about-terminal-body">
                <div className="code-line">
                  <span className="line-num">01</span>
                  <span className="syntax-keyword">const</span>{" "}
                  <span className="syntax-entity">developer</span> = &#123;
                </div>
                <div className="code-line">
                  <span className="line-num">02</span>
                  {"  "}
                  <span className="syntax-prop">name</span>:{" "}
                  <span className="syntax-string">"{personalInfo.name}"</span>,
                </div>
                <div className="code-line">
                  <span className="line-num">03</span>
                  {"  "}
                  <span className="syntax-prop">coreStack</span>: [
                  {terminal.coreStack.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span className="syntax-string">"{item}"</span>
                      {idx < terminal.coreStack.length - 1 ? ", " : ""}
                    </React.Fragment>
                  ))}
                  ],
                </div>
                <div className="code-line">
                  <span className="line-num">04</span>
                  {"  "}
                  <span className="syntax-prop">interests</span>: [
                  {terminal.interests.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span className="syntax-string">"{item}"</span>
                      {idx < terminal.interests.length - 1 ? ", " : ""}
                    </React.Fragment>
                  ))}
                  ],
                </div>
                <div className="code-line">
                  <span className="line-num">05</span>
                  {"  "}
                  <span className="syntax-prop">philosophy</span>:{" "}
                  <span className="syntax-string">"{terminal.philosophy}"</span>,
                </div>
                <div className="code-line">
                  <span className="line-num">06</span>
                  {"  "}
                  <span className="syntax-prop">readyToBuild</span>:{" "}
                  <span className="syntax-boolean">true</span>
                </div>
                <div className="code-line">
                  <span className="line-num">07</span>
                  &#125;;
                </div>
                <div className="code-line line-highlight">
                  <span className="line-num">08</span>
                  <span className="syntax-comment">// Compiling digital solutions...</span>
                </div>
              </div>

              <div className="about-terminal-footer">
                <div className="footer-status-pill">
                  <span className="pulse-indicator" />
                  <span>{terminal.footerLabel}</span>
                </div>
                <span className="footer-location">{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
