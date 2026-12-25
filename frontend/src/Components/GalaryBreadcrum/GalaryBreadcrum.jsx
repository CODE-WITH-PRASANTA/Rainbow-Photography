import React from "react";
import "./GalaryBreadcrum.css";

const BG_IMAGE =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/page-1.webp";

const GalaryBreadcrum = () => {
  return (
    <section
      className="gbread-container"
      style={{ backgroundImage: `url(${BG_IMAGE})` }}
    >
      <div className="gbread-overlay">
        <h1 className="gbread-title">OUR SHOW CASE</h1>

        <div className="gbread-path">
          <span>Home</span>
          <span>›</span>
          <span>Show Case</span>
        </div>
      </div>
    </section>
  );
};

export default GalaryBreadcrum;