import React from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          AI Agents That Run Your Ads While You Scale
        </h1>

        <p className="hero-subtitle">
          Ryze AI helps you manage and optimize your Google, Meta, and TikTok ad
          campaigns automatically using intelligent AI agents.
        </p>

        <div className="hero-actions">
          <Link to="/pricing">
            <button className="hero-secondary-btn">Get Started</button>
          </Link>

          <Link to="/pricing">
            <button className="hero-secondary-btn">Book a Demo</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
