import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "../../utils/scroll";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="floating-scroll-top-btn"
      aria-label="Scroll back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
