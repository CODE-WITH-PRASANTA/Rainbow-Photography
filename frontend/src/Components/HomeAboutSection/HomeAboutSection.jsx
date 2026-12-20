
import React from "react";
import "./HomeAboutSection.css";

/* Images */
import mainImg from "../../assets/event-2.webp";
import peopleImg from "../../assets/event-1.webp";
import leaf1 from "../../assets/Leave-1.webp";
import leaf2 from "../../assets/Leave-2.webp";

const HomeAboutSection = () => {
  const handleBooking = () => {
    const contactElement = document.getElementById("contact");

    if (contactElement) {
      contactElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="aboutWedding" aria-labelledby="about-title">

      <div className="aboutWedding__container">

        {/* LEFT CONTENT */}
        <div className="aboutWedding__content">

          <span className="aboutWedding__label">
            WELCOME TO
            <span> RAINBOW PHOTOGRRAPHY</span>
          </span>

          <div className="aboutWedding__eyebrow">
            <span></span>
            <span className="aboutWedding__eyebrowIcon">✦</span>
            <span></span>
          </div>

          <h2 id="about-title" className="aboutWedding__title">
            Capturing Timeless
            <span> Wedding Stories</span>
          </h2>

          <p className="aboutWedding__desc">
            At Rainbow Photogrraphy,, we believe every love story
            carries its own spectrum of vibrant emotions.
            From the quiet stolen glances to the energetic
            celebration on the dance floor, we document genuine,
            timeless memories that let you relive your most
            special day for generations to come.
          </p>

          {/* EXPERIENCE */}
          <div className="aboutWedding__details">

            <div className="aboutWedding__block">

              <div className="aboutWedding__blockIcon">
                ✧
              </div>

              <div>
                <h4>12+ Years Behind the Lens</h4>

                <p>
                  Over a decade of preserving beautiful moments
                  across luxury destinations, cultural celebrations
                  and intimate weddings.
                </p>
              </div>

            </div>

            <div className="aboutWedding__block">

              <div className="aboutWedding__blockIcon">
                ✧
              </div>

              <div>
                <h4>Artistic & Candid Approach</h4>

                <p>
                  We blend editorial-style portraiture with
                  documentary Photogrraphy,, ensuring every
                  beautiful emotion is captured naturally.
                </p>
              </div>

            </div>

          </div>

          {/* BUTTON */}
          <button
            type="button"
            className="aboutWedding__btn"
            onClick={handleBooking}
          >
            <span>Book a Consultation</span>
            <span className="aboutWedding__btnArrow">→</span>
          </button>

        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="aboutWedding__media">

          {/* Decorative leaves */}
          <img
            src={leaf1}
            className="aboutWedding__leaf aboutWedding__leaf--top"
            alt=""
            loading="lazy"
          />

          {/* Main image */}
          <div className="aboutWedding__imgWrap aboutWedding__imgWrap--main">

            <img
              src={mainImg}
              alt="Wedding Photogrraphy, by Rainbow Photogrraphy,"
              loading="lazy"
            />

            <div className="aboutWedding__imageOverlay">
              <span>TIMELESS MEMORIES</span>
            </div>

          </div>

          {/* Secondary image */}
          <div className="aboutWedding__imgWrap aboutWedding__imgWrap--people">

            <img
              src={peopleImg}
              alt="Beautiful candid wedding Photogrraphy,"
              loading="lazy"
            />

            <div className="aboutWedding__imageOverlay">
              <span>EVERLASTING LOVE</span>
            </div>

          </div>

          {/* Experience badge */}
          <div className="aboutWedding__badge">

            <span className="aboutWedding__badgeNumber">
              500+
            </span>

            <span className="aboutWedding__badgeText">
              Beautiful Stories
            </span>

          </div>

          {/* Decorative leaves */}
          <img
            src={leaf2}
            className="aboutWedding__leaf aboutWedding__leaf--side"
            alt=""
            loading="lazy"
          />

        </div>

      </div>

    </section>
  );
};

export default HomeAboutSection;
