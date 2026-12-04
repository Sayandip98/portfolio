import React from "react";
import { motion } from "framer-motion";
import { Code2, CheckCircle2 } from "lucide-react";
import { skillDomainGroups, skillsData } from "../../data/skills";
import { SKILL_ICON_MAP } from "./skillIcons";

export default function SkillDomainView({ inspectedSkill, onSelectSkill }) {
  return (
    <motion.div
      key="grouped-view"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="skills-domain-hub"
    >
      <div className="domain-cards-grid">
        {skillDomainGroups.map((group) => {
          const groupSkills = skillsData.filter((s) => s.category === group.id);
          const GroupIcon = SKILL_ICON_MAP[group.iconName] || Code2;

          return (
            <div key={group.id} className={`domain-panel theme-${group.theme} card-base`}>
              <div className="domain-panel-header">
                <div className="domain-title-wrap">
                  <div className={`domain-icon-box box-${group.theme}`}>
                    <GroupIcon size={18} />
                  </div>
                  <div>
                    <h3 className="domain-title">{group.title}</h3>
                    <span className="domain-subtitle">{group.subtitle}</span>
                  </div>
                </div>
                <span className="domain-count-badge">
                  {groupSkills.length} {groupSkills.length === 1 ? "Tech" : "Techs"}
                </span>
              </div>

              <div className="domain-chips-list">
                {groupSkills.map((skill) => {
                  const IconComponent = SKILL_ICON_MAP[skill.iconName] || Code2;
                  const isSelected = inspectedSkill?.name === skill.name;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`skill-chip ${isSelected ? "selected" : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => onSelectSkill(skill)}
                      onMouseEnter={() => onSelectSkill(skill)}
                    >
                      <div className="chip-icon">
                        <IconComponent size={14} />
                      </div>
                      <span className="chip-name">{skill.name}</span>
                      <span className="chip-tag">{skill.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {inspectedSkill && (
        <motion.div
          layout
          className="skill-inspector-bar card-base"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <div className="inspector-left">
            <div className="inspector-badge">
              <CheckCircle2 size={15} />
              <span>Selected Technology</span>
            </div>
            <h4 className="inspector-title">{inspectedSkill.name}</h4>
            <span className="inspector-category">
              {inspectedSkill.category.toUpperCase()} • {inspectedSkill.tag}
            </span>
          </div>
          <div className="inspector-right">
            <span className="inspector-desc-label">Practical Engineering Application:</span>
            <p className="inspector-desc">{inspectedSkill.focus}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
