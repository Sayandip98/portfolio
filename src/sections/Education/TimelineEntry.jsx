import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Milestone, Calendar, CheckCircle2 } from "lucide-react";

export default function TimelineEntry({ item }) {
  const isEducation = item.category === "education";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="single-timeline-entry"
    >
      <div className="timeline-node-anchor">
        <div className={`node-pulse-halo ${isEducation ? "cyan" : "violet"}`} />
        <div className={`node-inner-dot ${isEducation ? "cyan" : "violet"}`} />
      </div>

      <div className="timeline-entry-card card-base">
        <div className="entry-card-header">
          <div className="entry-meta-row">
            <span className="entry-period-pill">
              <Calendar size={13} />
              <span>{item.period}</span>
            </span>

            <span className={`entry-type-badge ${isEducation ? "badge-cyan" : "badge-violet"}`}>
              {isEducation ? <GraduationCap size={13} /> : <Milestone size={13} />}
              <span>{item.type}</span>
            </span>
          </div>

          {item.status && <span className="entry-status-tag">{item.status}</span>}
        </div>

        <h3 className="entry-title">{item.title}</h3>
        {item.institution && <span className="entry-institution">{item.institution}</span>}

        <p className="entry-desc">{item.description}</p>

        {item.highlights && (
          <div className="entry-highlights-list">
            {item.highlights.map((highlight) => (
              <div key={highlight} className="entry-highlight-item">
                <CheckCircle2 size={15} className="highlight-icon-cyan" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        )}

        {item.tags && (
          <div className="entry-tags-row">
            {item.tags.map((tag) => (
              <span key={tag} className="entry-tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
