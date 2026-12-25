import React from "react";
import "./PricingBreadcrum.css";

const BLOG_BG =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/recep-2.webp";
  
const PricingBreadcrum = () => {
  return (
    <section
      className="pricingBread-wrapper"
      style={{ backgroundImage: `url(${pricingBg})` }}
    >
      <div className="pricingBread-overlay">

        <h1 className="pricingBread-title">
          Pricing Table
        </h1>

        <div className="pricingBread-path">
          <span className="pricingBread-home">Home</span>
          <span className="pricingBread-arrow">›</span>
          <span className="pricingBread-current">Pricing</span>
        </div>

      </div>
    </section>
  );
};

export default PricingBreadcrum;