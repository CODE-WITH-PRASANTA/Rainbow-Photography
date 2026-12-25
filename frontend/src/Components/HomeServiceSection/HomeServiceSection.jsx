import React from "react";
import "./HomeServiceSection.css";

import {
  FiCamera,
  FiHeart,
  FiUserCheck,
  FiVideo
} from "react-icons/fi";

const R2_BASE = "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets";

/* decorative */
const LEAF_LEFT = `${R2_BASE}/Leave-1.webp`;         // left floating leaf
const LEAF_RIGHT = `${R2_BASE}/Leave-2.webp`;        // right bottom floating leaf
const LEAF_TOP_RIGHT = `${R2_BASE}/IconLeaf-1.webp`; // top right header leaf
const CARD_LEAF = `${R2_BASE}/cardLeaf-1.webp`;

/* reference images */
const SIDE_IMG_TOP = `${R2_BASE}/Event-3.webp`;
const SIDE_IMG_BOTTOM = `${R2_BASE}/Event-4.webp`;

const services = [
  {
    icon: <FiCamera />,
    title: "Candid Wedding Photogrraphy,",
    text: "Unobtrusively capturing genuine emotions, unscripted laughter, and tearful joys as they naturally unfold."
  },
  {
    icon: <FiHeart />,
    title: "Pre-Wedding & Engagements",
    text: "Romantic, styled couple sessions at breathtaking scenic locations to tell the authentic beginning of your story."
  },
  {
    icon: <FiUserCheck />,
    title: "Bridal & Fine-Art Portraits",
    text: "High-fashion editorial portraits capturing detailed adornments, royal attire, and delicate solo moments."
  },
  {
    icon: <FiVideo />,
    title: "Cinematic Wedding Films",
    text: "High-definition teaser trailers and full-length documentary feature films with emotional custom soundscapes."
  }
];

const HomeServiceSection = () => {
  return (
    <section className="wServices" aria-labelledby="services-title">

      {/* LEFT FLOATING LEAF */}
      <img
        src={LEAF_LEFT}
        alt=""
        aria-hidden="true"
        className="wServices__leaf wServices__leaf--left"
      />

      {/* RIGHT BOTTOM FLOATING LEAF */}
      <img
        src={LEAF_RIGHT}
        alt=""
        aria-hidden="true"
        className="wServices__leaf wServices__leaf--right"
      />

      {/* ===== HEADER ===== */}
      <div className="wServices__header">
        <p className="wServices__label">SERVICES BY Rainbow Photogrraphy</p>

        <h2 id="services-title" className="wServices__title">
          Framing Every Emotion <br /> Into Timeless Masterpieces
        </h2>

       
      </div>

      {/* TOP RIGHT HEADER FLOATING LEAF */}
      <img
        src={LEAF_TOP_RIGHT}
        alt=""
        aria-hidden="true"
        className="wServices__leaf wServices__leaf--topRight"
      />

      {/* ===== GRID ===== */}
      <div className="wServices__grid">

        {/* LEFT TOP IMAGE */}
        <div className="wServices__img wServices__img--top">
          <img 
            src={SIDE_IMG_TOP} 
            alt="Bride getting ready - Rainbow Photogrraphy" 
            loading="lazy" 
          />
        </div>

        {/* CARDS */}
        {services.map((service, index) => (
          <article key={index} className="wServices__card">
            <img 
              src={CARD_LEAF} 
              alt="" 
              aria-hidden="true" 
              className="wServices__cardLeaf" 
            />

            <div className="wServices__iconWrap">
              {service.icon}
            </div>

            <h3 className="wServices__cardTitle">{service.title}</h3>
            <p className="wServices__cardText">{service.text}</p>
          </article>
        ))}

        {/* RIGHT BOTTOM IMAGE */}
        <div className="wServices__img wServices__img--bottom">
          <img 
            src={SIDE_IMG_BOTTOM} 
            alt="Wedding couple celebration moment" 
            loading="lazy" 
          />
        </div>

      </div>
    </section>
  );
};

export default HomeServiceSection;