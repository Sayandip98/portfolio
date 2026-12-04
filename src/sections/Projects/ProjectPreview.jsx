import React from "react";
import { Clapperboard, Activity, Kanban } from "lucide-react";

export default function ProjectPreview({ previewType }) {
  if (previewType === "cinema") {
    return (
      <div className="preview-cinema">
        <div className="screen-curve" />
        <div className="cinema-seats-matrix">
          <div className="seat-row">
            <span className="seat booked" />
            <span className="seat" />
            <span className="seat" />
            <span className="seat selected" />
            <span className="seat" />
            <span className="seat booked" />
          </div>
          <div className="seat-row">
            <span className="seat" />
            <span className="seat booked" />
            <span className="seat" />
            <span className="seat" />
            <span className="seat selected" />
            <span className="seat" />
          </div>
          <div className="seat-row">
            <span className="seat booked" />
            <span className="seat booked" />
            <span className="seat" />
            <span className="seat" />
            <span className="seat" />
            <span className="seat" />
          </div>
        </div>
        <div className="cinema-preview-footer">
          <Clapperboard size={14} className="preview-badge-icon" />
          <span>Interactive Seat Matrix • CineReserve</span>
        </div>
      </div>
    );
  }

  if (previewType === "analytics") {
    return (
      <div className="preview-analytics">
        <div className="analytics-header">
          <Activity size={14} className="preview-badge-icon" />
          <span>GitHub Cadence &amp; Commit Graph</span>
        </div>
        <svg viewBox="0 0 300 90" className="analytics-chart-svg">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M0,70 Q40,30 80,50 T160,20 T240,40 T300,10 L300,90 L0,90 Z"
            fill="url(#chartGrad)"
          />
          <path
            d="M0,70 Q40,30 80,50 T160,20 T240,40 T300,10"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
        </svg>
        <div className="analytics-stats-row">
          <span className="stat-chip">Velocity: +38%</span>
          <span className="stat-chip">Health: 99.4%</span>
          <span className="stat-chip">PRs: Active</span>
        </div>
      </div>
    );
  }

  if (previewType === "kanban") {
    return (
      <div className="preview-kanban">
        <div className="kanban-header">
          <Kanban size={14} className="preview-badge-icon" />
          <span>Agile Sprint Flow</span>
        </div>
        <div className="kanban-cols">
          <div className="kanban-mini-col">
            <span className="col-title">In Progress</span>
            <div className="mini-task-card">Auth Hook</div>
            <div className="mini-task-card">Grid Layout</div>
          </div>
          <div className="kanban-mini-col">
            <span className="col-title">Review</span>
            <div className="mini-task-card">API Routes</div>
          </div>
          <div className="kanban-mini-col">
            <span className="col-title">Shipped</span>
            <div className="mini-task-card done">&#10003; Release v1</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
