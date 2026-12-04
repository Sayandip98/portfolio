import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Search } from "lucide-react";
import { skillCategories } from "../../data/skills";
import { SKILL_ICON_MAP } from "./skillIcons";

export default function SkillMatrixView({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  filteredSkills
}) {
  return (
    <motion.div
      key="matrix-view"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="skills-matrix-view"
    >
      <div className="matrix-toolbar">
        <div className="skills-filter-nav" role="tablist">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                className={`skills-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <motion.div
                    className="skills-active-indicator"
                    layoutId="skillsActiveFilter"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="skills-search-box">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Filter skills..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="skills-search-input"
            aria-label="Filter skills by keyword"
          />
        </div>
      </div>

      <motion.div layout className="skills-matrix-grid">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const IconComponent = SKILL_ICON_MAP[skill.iconName] || Code2;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="matrix-skill-card card-base"
              >
                <div className="matrix-card-top">
                  <div className="matrix-icon-box">
                    <IconComponent size={18} />
                  </div>
                  <span className="matrix-skill-tag">{skill.tag}</span>
                </div>
                <h4 className="matrix-skill-name">{skill.name}</h4>
                <p className="matrix-skill-focus">{skill.focus}</p>
                <span className="matrix-category-label">{skill.category.toUpperCase()}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
