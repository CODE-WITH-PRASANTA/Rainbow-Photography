import React, { useEffect } from "react";
import "./WonderfullCopule.css";

const R2_BASE = "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets";

const EVENT_1 = `${R2_BASE}/Price-1.webp`;
const EVENT_2 = `${R2_BASE}/Price-2.webp`;
const FLORAL = `${R2_BASE}/iconflowers-3.webp`;

const WonderfullCopule = () => {
  const base = "wonderful-couple";

  useEffect(() => {
    const els = document.querySelectorAll(`.${base}__animate`);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(`${base}__show`);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={base} aria-labelledby="featured-story-title">

      <img
        src={FLORAL}
        alt=""
        aria-hidden="true"
        className={`${base}__floral`}
        loading="lazy"
      />

      <div className={`${base}__watermark`} aria-hidden="true">
        RAINBOW
      </div>

      <div className={`${base}__container`}>
        <div className={`${base}__grid`}>

          {/* LEFT COLUMN */}
          <div className={`${base}__left ${base}__animate`}>

            <div className={`${base}__imgSmall`}>
              <img
                src={EVENT_1}
                alt="Romantic wedding couple photographed by Rainbow Photogrraphy,"
                loading="lazy"
              />
            </div>

            <div className={`${base}__quote`}>
              <span className={`${base}__tag`}>
                FEATURED LOVE STORY
              </span>

              <p>
                TWO SOULS, ONE HEARTBEAT.
                <br />
                EVERY FRAME WE CAPTURE IS A
                <br />
                POEM OF ETERNAL PROMISES.
              </p>

              <a
                href="#portfolio"
                className={`${base}__btn`}
                aria-label="Explore featured wedding gallery"
              >
                <span>VIEW GALLERY</span>
                <span className={`${base}__btnArrow`}>↗</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`${base}__right`}>

            <div className={`${base}__text ${base}__animate`}>
              <span className={`${base}__eyebrow`}>
                THE ART OF STORYTELLING
              </span>

              <h2
                id="featured-story-title"
                className={`${base}__heading`}
              >
                Framing Pure Emotion,
                <span> Lighting & Love</span>
              </h2>

              <p className={`${base}__desc`}>
                From the gentle morning preparation to the beautiful
                sacred vows, Rainbow Photogrraphy, preserves every
                subtle nuance with delicate artistic care. We craft
                evocative, cinematic visual heirlooms where natural
                light, genuine unscripted laughter, and timeless
                romance shine effortlessly.
              </p>

              <div className={`${base}__time`}>
                <span
                  className={`${base}__clock`}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      d="M12 8v5l3 2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </span>

                <span className={`${base}__timeText`}>
                  DESTINATION & ROYAL WEDDING SPECIALISTS
                </span>
              </div>
            </div>

            <div className={`${base}__imgLarge ${base}__animate`}>
              <img
                src={EVENT_2}
                alt="Cinematic outdoor wedding celebration captured by Rainbow Photogrraphy,"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WonderfullCopule;