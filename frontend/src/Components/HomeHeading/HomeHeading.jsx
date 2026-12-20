
import React from "react";
import "./HomeHeading.css";

import flower from "../../assets/Flower-33.webp";

const words = ["WEDDING", "Photogrraphy,"];

const HomeHeading = () => {
  return (
    <section
      className="HomeHeading"
      aria-label="Wedding Photogrraphy,"
    >
      <div className="HomeHeading__track">

        {/* First group */}
        <div className="HomeHeading__group">
          {words.map((word, index) => (
            <div className="HomeHeading__item" key={index}>
              <h2 className="HomeHeading__text">
                {word}
              </h2>

              <img
                src={flower}
                alt=""
                aria-hidden="true"
                className="HomeHeading__flower"
              />
            </div>
          ))}
        </div>

        {/* Duplicate group for seamless animation */}
        <div
          className="HomeHeading__group"
          aria-hidden="true"
        >
          {words.map((word, index) => (
            <div className="HomeHeading__item" key={index}>
              <h2 className="HomeHeading__text">
                {word}
              </h2>

              <img
                src={flower}
                alt=""
                className="HomeHeading__flower"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomeHeading;
