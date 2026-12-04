import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Milestone } from "lucide-react";
import { journeyFilters, journeyItems } from "../../data/education";
import SectionHeader from "../../components/common/SectionHeader";
import TimelineEntry from "./TimelineEntry";
import "./Education.css";

const FILTER_ICONS = {
  education: GraduationCap,
  milestones: Milestone
};

export default function Education() {
  const [filterType, setFilterType] = useState("all");

  const filteredItems = useMemo(
    () =>
      filterType === "all"
        ? journeyItems
        : journeyItems.filter((item) => item.category === filterType),
    [filterType]
  );

  return (
    <section
      id="journey"
      className="section-wrapper journey-section"
      aria-label="Education and Milestones"
    >
      <div className="container">
        <SectionHeader
          tag="04. Education & Milestones"
          title="Academic Track &"
          highlight="Engineering Journey."
          description="A unified progression timeline — structured computer science education paired with self-driven development milestones."
        />

        <motion.div
          className="journey-filter-bar"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.08 }}
        >
          {journeyFilters.map((filter) => {
            const Icon = FILTER_ICONS[filter.id];
            return (
              <button
                key={filter.id}
                className={`journey-filter-btn ${filterType === filter.id ? "active" : ""}`}
                onClick={() => setFilterType(filter.id)}
              >
                {Icon && <Icon size={15} />}
                <span>{filter.label}</span>
              </button>
            );
          })}
        </motion.div>

        <div className="single-timeline-container">
          <div className="timeline-spine" />

          <motion.div
            className="single-timeline-stream"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <TimelineEntry key={item.title} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
