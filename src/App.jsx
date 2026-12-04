import React from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/common/ScrollProgress";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/HomePage";
import "./App.css";

export default function App() {
  return (
    <div className="portfolio-app">
      <div className="bg-ambient-layer" aria-hidden="true">
        <div className="bg-grid" />
      </div>

      <ScrollProgress />
      <Navbar />
      <HomePage />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
