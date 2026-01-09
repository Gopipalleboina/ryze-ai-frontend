function Pricing(){
    return(
        <section id="pricing" className="pricing">
      <h2 className="pricing-title">Our Plans</h2>

      <div className="pricing-grid">
        <div className="pricing-card">
          <h3 className="pricing-card-title">Basic</h3>
          <p className="pricing-card-price">₹5,000 / month</p>
          <ul className="pricing-card-features">
            <li>1 AI agent</li>
            <li>Google Ads only</li>
            <li>Email support</li>
          </ul>
          <button className="pricing-btn">Get Started</button>
        </div>

        <div className="pricing-card">
          <h3 className="pricing-card-title">Pro</h3>
          <p className="pricing-card-price">₹10,000 / month</p>
          <ul className="pricing-card-features">
            <li>Up to 3 AI agents</li>
            <li>Google + Meta Ads</li>
            <li>Priority support</li>
          </ul>
          <button className="pricing-btn">Get Started</button>
        </div>

        <div className="pricing-card">
          <h3 className="pricing-card-title">Enterprise</h3>
          <p className="pricing-card-price">₹20,000 / month</p>
          <ul className="pricing-card-features">
            <li>Unlimited AI agents</li>
            <li>All ad platforms</li>
            <li>Dedicated account manager</li>
          </ul>
          <button className="pricing-btn">Get Started</button>
        </div>
      </div>
    </section>
    )
}
export default Pricing;