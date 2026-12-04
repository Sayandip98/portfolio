import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Layers, Grid } from "lucide-react";
import { skillsData } from "../../data/skills";
import SectionHeader from "../../components/common/SectionHeader";
import SkillDomainView from "./SkillDomainView";
import SkillMatrixView from "./SkillMatrixView";
import "./Skills.css";

export default function Skills() {
  const [viewMode, setViewMode] = useState("grouped");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [inspectedSkill, setInspectedSkill] = useState(skillsData[0]);

  const filteredSkills = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return skillsData.filter((skill) => {
      const matchesCategory = activeCategory === "all" || skill.category === activeCategory;
      const matchesSearch =
        normalizedQuery === "" ||
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.focus.toLowerCase().includes(normalizedQuery) ||
        skill.tag.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="section-wrapper skills-section" aria-label="Technical Skills">
      <div className="container">
        <div className="skills-header-row">
          <SectionHeader
            tag="02. Technical Skills"
            title="Full-Stack"
            highlight="Engineering Stack."
            description="Curated full-stack technologies with a focus on clean modularity, performant client interfaces, and robust backend logic."
          />

          <motion.div
            className="skills-view-toggle"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <button
              className={`view-toggle-btn ${viewMode === "grouped" ? "active" : ""}`}
              onClick={() => setViewMode("grouped")}
              title="Domain-Grouped Architecture View"
            >
              <Layers size={15} />
              <span>Domain Stack</span>
            </button>
            <button
              className={`view-toggle-btn ${viewMode === "matrix" ? "active" : ""}`}
              onClick={() => setViewMode("matrix")}
              title="Interactive Matrix View"
            >
              <Grid size={15} />
              <span>Matrix Grid</span>
            </button>
          </motion.div>
        </div>

        {viewMode === "grouped" ? (
          <SkillDomainView inspectedSkill={inspectedSkill} onSelectSkill={setInspectedSkill} />
        ) : (
          <SkillMatrixView
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filteredSkills={filteredSkills}
          />
        )}
      </div>
    </section>
  );
}
