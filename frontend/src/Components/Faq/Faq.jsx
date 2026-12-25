import React, { useState } from "react";
import "./Faq.css";

import { FiPlus, FiMinus } from "react-icons/fi";

const R2_BASE = "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets";

const HERO_BG = `${R2_BASE}/Bg-1.webp`;
const FLOWER_LEFT_BIG = `${R2_BASE}/MainF-2.webp`;
const FLOWER_RIGHT_FADE = `${R2_BASE}/MainF-1.webp`;
const TWIN_FLOWER = `${R2_BASE}/TwinFlower-1.webp`;
const YELLOW_FLOWER = `${R2_BASE}/yellow-1.webp`;
const DIVIDER_IMG = `${R2_BASE}/Devider.webp`;

const faqData = [
  {
    question: "What types of Photogrraphy, services do you offer?",
    answer:
      "Rainbow Photogrraphy offers wedding Photogrraphy,, pre-wedding shoots, engagement sessions, candid Photogrraphy,, portraits, and special event coverage. Contact us to discuss your Photogrraphy, needs.",
  },
  {
    question: "How do I book a Photogrraphy, session?",
    answer:
      "You can book a session by contacting us through our Contact page. Share your event date, location, and Photogrraphy, requirements, and we will help you plan the next steps.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We cover locations based on your event requirements and our availability. Please share your event location with us so we can confirm travel arrangements.",
  },
  {
    question: "How long will it take to receive our photos?",
    answer:
      "Delivery time depends on the type of event, number of photographs, and editing requirements. We will provide an estimated delivery timeline when your booking is confirmed.",
  },
  {
    question: "What packages are available for weddings?",
    answer:
      "Our wedding packages can be planned around your event schedule, Photogrraphy, coverage, and preferred services. Visit the Package page or contact us for details.",
  },
  {
    question: "Can we customize a Photogrraphy, package?",
    answer:
      "Yes! You can discuss your preferred coverage, event duration, and additional services with us. We will help you choose a package that suits your celebration.",
  },
  {
    question: "Do you provide albums or prints?",
    answer:
      "Album and print options can be discussed during booking. Let us know whether you prefer a printed album, individual prints, or digital photographs.",
  },
  {
    question: "What happens if it rains on our event day?",
    answer:
      "We will discuss suitable backup locations and alternative arrangements with you in advance. Weather-dependent plans will be coordinated according to your venue and event requirements.",
  },
];

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq((current) => (current === index ? null : index));
  };

  return (
    <main className="faqPage">
      <section className="faqHero">
        <div
          className="faqHero__bg"
          style={{ backgroundImage: `url(${HERO_BG})` }}
          aria-hidden="true"
        />

        <img
          src={FLOWER_LEFT_BIG}
          className="faqHero__flower faqHero__flower--left"
          alt=""
          aria-hidden="true"
        />

        <img
          src={FLOWER_RIGHT_FADE}
          className="faqHero__flower faqHero__flower--right"
          alt=""
          aria-hidden="true"
        />

        <img
          src={YELLOW_FLOWER}
          className="faqHero__flower faqHero__flower--yellowLeft"
          alt=""
          aria-hidden="true"
        />

        <img
          src={YELLOW_FLOWER}
          className="faqHero__flower faqHero__flower--yellowRight"
          alt=""
          aria-hidden="true"
        />

        <div className="faqHero__content">
          <span className="faqHero__eyebrow">
            Frequently Asked Questions
          </span>

          <img
            src={DIVIDER_IMG}
            className="faqHero__divider"
            alt=""
            aria-hidden="true"
          />

          <h1 className="faqHero__title">Have Any Questions?</h1>

          <p className="faqHero__subtitle">
            Find answers to common questions about our Photogrraphy, services,
            packages, and booking process.
          </p>

          <img
            src={TWIN_FLOWER}
            className="faqHero__twinFlower"
            alt=""
            aria-hidden="true"
          />
        </div>
      </section>

      <section className="faqQuestions" aria-label="Frequently asked questions">
        <div className="faqQuestions__header">
          <span className="faqQuestions__label">WE ARE HERE TO HELP</span>
          <h2 className="faqQuestions__title">
            Everything You Need to Know
          </h2>
          <p className="faqQuestions__description">
            Have a question about your special day? Explore our answers below.
          </p>
        </div>

        <div className="faqQuestions__grid">
          {faqData.map((faq, index) => {
            const isOpen = activeFaq === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                className={`faqItem ${isOpen ? "faqItem--open" : ""}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="faqItem__question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span className="faqItem__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faqItem__questionText">
                    {faq.question}
                  </span>

                  <span className="faqItem__icon" aria-hidden="true">
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </span>
                </button>

                {isOpen && (
                  <div className="faqItem__answer" id={answerId}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="faqQuestions__contact">
          <img src={DIVIDER_IMG} alt="" aria-hidden="true" />
          <h3>Still Have Questions?</h3>
          <p>
            Every love story is unique. We would love to hear about yours.
          </p>
          <a href="/contact" className="faqQuestions__contactLink">
            Contact Us <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default Faq;