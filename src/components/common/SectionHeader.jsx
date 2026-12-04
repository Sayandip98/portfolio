import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ tag, title, highlight, description }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="section-tag">
        <span className="section-tag-dot" />
        <span>{tag}</span>
      </div>
      <h2 className="section-title">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      <p className="section-description">{description}</p>
    </motion.div>
  );
}
