import React from "react";
import "./HomeHeading.css";

const FLOWER_IMG =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/Flower-33.webp";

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
                src={FLOWER_IMG}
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
                src={FLOWER_IMG}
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