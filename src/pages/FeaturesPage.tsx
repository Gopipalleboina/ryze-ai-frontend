import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/global.css";

function FeaturesPage() {
  return (
    <>
      <Header />

      <section className="page-hero">
        <h1>Powerful Features Built for Performance Marketing</h1>
        <p>
          Ryze AI uses intelligent agents to automate, optimize, and scale your ad
          campaigns across platforms.
        </p>
      </section>

      <section className="features-page">
        <div className="feature-block">
          <h3>Multi-Platform Ad Management</h3>
          <p>
            Manage Google, Meta, and TikTok ads from a single AI-powered dashboard.
          </p>
        </div>

        <div className="feature-block">
          <h3>AI Budget Optimization</h3>
          <p>
            Automatically allocate budget to top-performing campaigns in real time.
          </p>
        </div>

        <div className="feature-block">
          <h3>Smart Creative Testing</h3>
          <p>
            AI tests multiple creatives and scales the best-performing variations.
          </p>
        </div>

        <div className="feature-block">
          <h3>Performance Analytics</h3>
          <p>
            Get actionable insights with clear, easy-to-read performance dashboards.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default FeaturesPage;
