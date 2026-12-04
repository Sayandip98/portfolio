import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Maximize2, AlertCircle, ArrowRight } from "lucide-react";
import { GithubIcon } from "../../components/common/SocialIcons";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="project-card card-base"
    >
      <div className="project-preview-container">
        <ProjectPreview previewType={project.previewType} />

        <div className="preview-overlay">
          <button
            className="btn btn-secondary btn-quick-view"
            onClick={() => onSelect(project)}
            aria-label={`Quick view details for ${project.title}`}
          >
            <Maximize2 size={16} />
            <span>Inspect Architecture</span>
          </button>
        </div>
      </div>

      <div className="project-card-body">
        <div className="project-card-top-info">
          <span className="project-status-badge">{project.status}</span>
          <span className="project-cat-badge">{project.category}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>

        <div className="project-problem-preview">
          <span className="problem-label">Problem Solved:</span>
          <p className="problem-text">{project.problem}</p>
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="project-tags-list">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-view-cta-wrap">
          <button
            className="btn-view-project-gradient"
            onClick={() => onSelect(project)}
            aria-label={`View Project details for ${project.title}`}
          >
            <span>View Project Details</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="project-secondary-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project-sub-link"
              aria-label={`GitHub Repository for ${project.title}`}
            >
              <GithubIcon size={14} />
              <span>Source Code</span>
            </a>
          )}

          {project.demoAvailable && project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-sub-link highlight"
              aria-label={`Live Demo for ${project.title}`}
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="project-sub-link muted">
              <AlertCircle size={13} />
              <span>In Repo</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
