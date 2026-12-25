import React, { memo } from "react";
import { Link } from "react-router-dom";
import "./HomeTimelessStory.css";

const R2_BASE = "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets";
const COUPLE_1 = `${R2_BASE}/bridal-1.webp`;
const COUPLE_2 = `${R2_BASE}/bridal-7.webp`;

/* =========================================
   REUSABLE BRONZE LEAF DECORATION
========================================= */

const GoldLeaf = memo(function GoldLeaf() {
  return (
    <svg
      viewBox="0 0 150 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="htsLeafGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8cfa8" />
          <stop offset="0.45" stopColor="#b98a5a" />
          <stop offset="1" stopColor="#6e4a2a" />
        </linearGradient>
      </defs>

      <path
        d="M20 205 Q65 120 125 15"
        stroke="url(#htsLeafGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M47 160 Q5 145 8 110 Q40 117 47 160Z"
        fill="url(#htsLeafGold)"
      />

      <path
        d="M63 135 Q106 127 116 88 Q77 95 63 135Z"
        fill="url(#htsLeafGold)"
      />

      <path
        d="M82 96 Q40 85 40 51 Q75 59 82 96Z"
        fill="url(#htsLeafGold)"
      />

      <path
        d="M101 65 Q130 60 136 29 Q110 35 101 65Z"
        fill="url(#htsLeafGold)"
      />
    </svg>
  );
});

/* =========================================
   REUSABLE ORNAMENT DIVIDER
========================================= */

const Ornament = memo(function Ornament() {
  return (
    <div className="HomeTimelessStory__ornament" aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 24" fill="none">
        <path
          d="M20 19C16 15 3 10 5 5C7 0 14 5 20 12C26 5 33 0 35 5C37 10 24 15 20 19Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="20" cy="12" r="1.6" fill="currentColor" />
      </svg>
      <span />
    </div>
  );
});

/* =========================================
   MAIN COMPONENT
========================================= */

const HomeTimelessStory = () => {
  return (
    <section className="HomeTimelessStory" id="our-story">
      {/* Background glow + sparkles */}
      <div
        className="HomeTimelessStory__background"
        aria-hidden="true"
      />

      {/* Bottom bronze wave */}
      <div className="HomeTimelessStory__wave" aria-hidden="true" />

      {/* Left wedding photograph */}
      <div className="HomeTimelessStory__photo HomeTimelessStory__photo--left">
        <div className="HomeTimelessStory__leaf HomeTimelessStory__leaf--top" aria-hidden="true">
          <GoldLeaf />
        </div>

        <div className="HomeTimelessStory__photo-frame">
          <img
            src={COUPLE_1}
            alt="Bride and groom sharing a romantic wedding moment"
            className="HomeTimelessStory__image"
            width="600"
            height="750"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="HomeTimelessStory__leaf HomeTimelessStory__leaf--bottom" aria-hidden="true">
          <GoldLeaf />
        </div>
      </div>

      {/* Center content */}
      <div className="HomeTimelessStory__content">
        <p className="HomeTimelessStory__eyebrow">Rainbow Photogrraphy</p>

        {/* Camera divider */}
        <div className="HomeTimelessStory__camera-divider" aria-hidden="true">
          <span />

          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M4 8H8L10 5H15L17 8H20V19H4V8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <span />
        </div>

        <h2 className="HomeTimelessStory__title">
          Every Moment,
          <br />
          A <span>Timeless</span> Story
        </h2>

        <Ornament />

        <p className="HomeTimelessStory__description">
          We capture the love, emotions and unforgettable
          celebrations that make your story unique. From candid
          moments to timeless portraits, we turn your special day
          into memories for a lifetime.
        </p>

        <Ornament />

        {/* Booking button */}
        <Link
          to="/contact"
          className="HomeTimelessStory__button"
          aria-label="Book your photogrraphy session"
        >
          <span>Book Your Session</span>

          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 12H19M13 6L19 12L13 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      {/* Right wedding photograph */}
      <div className="HomeTimelessStory__photo HomeTimelessStory__photo--right">
        <div className="HomeTimelessStory__leaf HomeTimelessStory__leaf--top" aria-hidden="true">
          <GoldLeaf />
        </div>

        <div className="HomeTimelessStory__photo-frame">
          <img
            src={COUPLE_2}
            alt="Bride and groom in traditional wedding attire"
            className="HomeTimelessStory__image"
            width="600"
            height="750"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="HomeTimelessStory__leaf HomeTimelessStory__leaf--bottom" aria-hidden="true">
          <GoldLeaf />
        </div>
      </div>

      {/* Floating bronze particles */}
      <div className="HomeTimelessStory__gold-particle HomeTimelessStory__gold-particle--one" aria-hidden="true" />
      <div className="HomeTimelessStory__gold-particle HomeTimelessStory__gold-particle--two" aria-hidden="true" />
      <div className="HomeTimelessStory__gold-particle HomeTimelessStory__gold-particle--three" aria-hidden="true" />
    </section>
  );
};

export default HomeTimelessStory;