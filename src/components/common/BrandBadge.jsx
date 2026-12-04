import React from "react";
import "./BrandBadge.css";

export default function BrandBadge({ className = "navbar-logo-badge" }) {
  return (
    <div className={className}>
      <span className="logo-accent">S</span>
      <span className="logo-mid">D</span>
      <span className="logo-white">K</span>
    </div>
  );
}
