import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/global.css";

function PricingPage() {
  return (
    <>
      <Header />

      <section className="page-hero">
        <h1>Simple & Transparent Pricing</h1>
        <p>
          Choose a plan that fits your business stage. Upgrade anytime as you grow.
        </p>
      </section>

      <section className="pricing-page">
        <div className="pricing-card">
          <h3>Starter</h3>
          <p className="price">₹0</p>
          <ul>
            <li>Basic AI optimization</li>
            <li>1 ad platform</li>
            <li>Email support</li>
          </ul>
          <button>Get Started</button>
        </div>

        <div className="pricing-card featured">
          <h3>Growth</h3>
          <p className="price">₹2,999 / month</p>
          <ul>
            <li>Full AI automation</li>
            <li>All ad platforms</li>
            <li>Priority support</li>
          </ul>
          <button>Start Free Trial</button>
        </div>

        <div className="pricing-card">
          <h3>Enterprise</h3>
          <p className="price">Custom</p>
          <ul>
            <li>Custom AI agents</li>
            <li>Dedicated manager</li>
            <li>24/7 support</li>
          </ul>
          <button>Contact Sales</button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default PricingPage;
