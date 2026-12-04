import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectCategories, projectsData } from "../../data/projects";
import SectionHeader from "../../components/common/SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import "./Projects.css";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? projectsData
        : projectsData.filter((project) => project.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="section-wrapper projects-section" aria-label="Projects Showcase">
      <div className="container">
        <SectionHeader
          tag="03. Featured Projects"
          title="Engineered with"
          highlight="Precision & Clarity."
          description="Selected software projects addressing real-world workflow friction, user reservation flows, developer analytics, and intelligent utilities."
        />

        <motion.div
          className="projects-filter-nav"
          role="tablist"
          aria-label="Project Categories"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          {projectCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                className={`projects-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <motion.div
                    className="projects-active-pill"
                    layoutId="projectsCategoryPill"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
