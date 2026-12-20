import React, { useEffect, useState } from "react";
import "./BridalShootOne.css";

import bridal1 from "../../assets/bridal-1.webp";
import bridal2 from "../../assets/bridal-2.webp";
import bridal3 from "../../assets/bridal-3.webp";
import bridal4 from "../../assets/bridal-4.webp";
import bridal5 from "../../assets/bridal-5.webp";
import bridal6 from "../../assets/bridal-6.webp";
import bridal7 from "../../assets/bridal-7.webp";
import bridal8 from "../../assets/bridal-8.webp";
import bridal9 from "../../assets/bridal-9.webp";
import bridal10 from "../../assets/bridal-10.webp";

const SLIDE_INTERVAL = 4000; // background image changes every 4 seconds
const SUCCESS_DURATION = 7000; // thank-you panel stays 7 seconds, then the form returns
const COMPANY = "rainbow photogrraphy";
const GALLERY_LINK = "#gallery"; // change to your bridal gallery page or section
const PACKAGES_LINK = "#pricing"; // change to your bridal packages section

const slides = [
  bridal1,
  bridal2,
  bridal3,
  bridal4,
  bridal5,
  bridal6,
  bridal7,
  bridal8,
  bridal9,
  bridal10,
];

const highlights = [
  "Royal bridal portraits",
  "Mehndi, haldi & wedding day coverage",
  "Editorial & candid storytelling",
];

const initialForm = { name: "", phone: "", email: "", requirements: "" };

const validate = (values) => {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[6-9]\d{9}$/.test(values.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
};

/*
- Optional prop: onSubmit(payload) -> Promise
- Pass a function that sends the enquiry to your API / email service.
- Without it, the form shows the success panel but does not store anything.
 */
const BridalShootOne = ({ onSubmit }) => {
  const [isReady, setIsReady] = useState(false);
  const [active, setActive] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [formError, setFormError] = useState("");

  /* Start the entrance animation and preload every slide */
  useEffect(() => {
    slides.forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  /* Pause the slideshow while the browser tab is hidden */
  useEffect(() => {
    const handleVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  /* Automatic slideshow: next image every 4 seconds */
  useEffect(() => {
    if (tabHidden) return undefined;

    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearTimeout(timer);
  }, [active, tabHidden]);

  /* After a successful submit, show the thank-you for a few seconds, then bring back a fresh form */
  useEffect(() => {
    if (!isSubmitted) return undefined;

    const timer = setTimeout(() => {
      setIsSubmitted(false);
      setSubmittedName("");
    }, SUCCESS_DURATION);

    return () => clearTimeout(timer);
  }, [isSubmitted]);

  const goNext = () => setActive((current) => (current + 1) % slides.length);
  const goPrev = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);

  /* Form */
  const handleChange = (event) => {
    const { name } = event.target;
    let { value } = event.target;

    if (name === "phone") value = value.replace(/\D/g, "").slice(0, 10);

    setFormData((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: "" }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const foundErrors = validate(formData);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      setFormError("Please check the highlighted fields.");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      const payload = {
        name: formData.name.trim(),
        phone: `+91${formData.phone}`,
        email: formData.email.trim(),
        requirements: formData.requirements.trim(),
        source: "Bridal hero enquiry form",
      };

      if (typeof onSubmit === "function") {
        await onSubmit(payload);
      } else {
        // TODO: connect your API / email service here
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      // Success: remove the form and show the thank-you panel
      setSubmittedName(payload.name.split(" ")[0]);
      setFormData(initialForm);
      setErrors({});
      setIsSubmitted(true);
    } catch {
      setFormError("Something went wrong. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewEnquiry = () => {
    setIsSubmitted(false);
    setSubmittedName("");
    setFormError("");
  };

  const total = String(slides.length).padStart(2, "0");
  const current = String(active + 1).padStart(2, "0");

  return (
    <section
      className={`bridal-shoot-one ${isReady ? "bridal-shoot-one--ready" : ""}`}
      id="bridal"
      aria-labelledby="bridal-shoot-one-title"
    >
      {/* Background slideshow */}
      <div className="bridal-shoot-one__slides" aria-hidden="true">
        {slides.map((src, index) => (
          <div
            key={index}
            className={`bridal-shoot-one__slide ${
              index === active ? "bridal-shoot-one__slide--active" : ""
            }`}
          >
            <img
              src={src}
              alt=""
              className="bridal-shoot-one__image"
              decoding="async"
              loading={index < 2 ? "eager" : "lazy"}
              draggable="false"
            />
          </div>
        ))}

        <span className="bridal-shoot-one__overlay"></span>
        <span className="bridal-shoot-one__vignette"></span>
      </div>

      <div className="bridal-shoot-one__container">
        {/* Left: content */}
        <div className="bridal-shoot-one__content">
          <span className="bridal-shoot-one__eyebrow">
            <span className="bridal-shoot-one__eyebrow-line"></span>
            {COMPANY.toUpperCase()}
          </span>

          <h1 className="bridal-shoot-one__title" id="bridal-shoot-one-title">
            Bridal &amp; Wedding <span>Photogrraphy,</span>
          </h1>

          <p className="bridal-shoot-one__tagline">
            Timeless Grace, Sacred Traditions &amp; Unforgettable Bridal Moments.
          </p>

          <svg
            className="bridal-shoot-one__squiggle"
            viewBox="0 0 220 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 12C12 2 20 2 24 12C28 22 36 22 44 12C52 2 60 2 64 12C68 22 76 22 84 12C92 2 100 2 104 12C108 22 116 22 124 12C132 2 140 2 144 12C148 22 156 22 164 12C172 2 180 2 184 12C188 22 196 22 216 12"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <p className="bridal-shoot-one__description">
            At {COMPANY}, we frame every intricate jewel, heirloom attire,
            quiet pre-ceremony breath, and emotional celebration with refined
            lighting and artistic poise across your bridal journey.
          </p>

          <ul className="bridal-shoot-one__highlights">
            {highlights.map((item) => (
              <li className="bridal-shoot-one__highlight" key={item}>
                <span className="bridal-shoot-one__highlight-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12.5L10 17.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="bridal-shoot-one__actions">
            <a
              className="bridal-shoot-one__button bridal-shoot-one__button--primary"
              href={GALLERY_LINK}
            >
              <span>View Bridal Gallery</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M12 5L19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              className="bridal-shoot-one__button bridal-shoot-one__button--ghost"
              href={PACKAGES_LINK}
            >
              Packages
            </a>
          </div>
        </div>

        {/* Right: premium glass enquiry card (form or success) */}
        <div className="bridal-shoot-one__form-wrap">
          <div
            className={`bridal-shoot-one__form-card ${
              isSubmitted ? "bridal-shoot-one__form-card--success" : ""
            }`}
          >
            {isSubmitted ? (
              <div className="bridal-shoot-one__success" role="status" aria-live="polite">
                <span className="bridal-shoot-one__success-icon" aria-hidden="true">
                  <svg viewBox="0 0 52 52" fill="none">
                    <circle
                      className="bridal-shoot-one__success-ring"
                      cx="26"
                      cy="26"
                      r="23"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      className="bridal-shoot-one__success-tick"
                      d="M15 27L23 35L37 19"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <h2 className="bridal-shoot-one__success-title">
                  Thank you{submittedName ? `, ${submittedName}` : ""}!
                </h2>

                <p className="bridal-shoot-one__success-text">
                  Your bridal enquiry has been received. Our team will contact you
                  shortly to discuss dates and shoot details.
                </p>

                <button
                  type="button"
                  className="bridal-shoot-one__success-button"
                  onClick={handleNewEnquiry}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="bridal-shoot-one__form-heading">
                  <span className="bridal-shoot-one__form-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.4l1-1.5h6.2l1 1.5h1.4A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-8Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <h2 className="bridal-shoot-one__form-title">Bridal Enquiry</h2>
                  <span className="bridal-shoot-one__form-rule" aria-hidden="true"></span>
                  <p className="bridal-shoot-one__form-subtitle">
                    Share your wedding dates and vision to book your bridal shoot.
                  </p>
                </div>

                <form className="bridal-shoot-one__form" onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className="bridal-shoot-one__field">
                    <label
                      className="bridal-shoot-one__sr-only"
                      htmlFor="bridal-shoot-one-name"
                    >
                      Your name
                    </label>
                    <input
                      className={`bridal-shoot-one__input ${
                        errors.name ? "bridal-shoot-one__input--error" : ""
                      }`}
                      id="bridal-shoot-one-name"
                      type="text"
                      name="name"
                      placeholder="Bride / Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "bridal-shoot-one-name-error" : undefined
                      }
                    />
                    {errors.name && (
                      <span
                        className="bridal-shoot-one__error"
                        id="bridal-shoot-one-name-error"
                      >
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="bridal-shoot-one__field">
                    <label
                      className="bridal-shoot-one__sr-only"
                      htmlFor="bridal-shoot-one-phone"
                    >
                      Mobile number
                    </label>
                    <div
                      className={`bridal-shoot-one__phone ${
                        errors.phone ? "bridal-shoot-one__phone--error" : ""
                      }`}
                    >
                      <span className="bridal-shoot-one__phone-code">
                        <span className="bridal-shoot-one__flag" aria-hidden="true"></span>
                        +91
                      </span>
                      <input
                        className="bridal-shoot-one__phone-input"
                        id="bridal-shoot-one-phone"
                        type="tel"
                        inputMode="numeric"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel-national"
                        maxLength={10}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "bridal-shoot-one-phone-error" : undefined
                        }
                      />
                    </div>
                    {errors.phone && (
                      <span
                        className="bridal-shoot-one__error"
                        id="bridal-shoot-one-phone-error"
                      >
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="bridal-shoot-one__field">
                    <label
                      className="bridal-shoot-one__sr-only"
                      htmlFor="bridal-shoot-one-email"
                    >
                      Email address
                    </label>
                    <input
                      className={`bridal-shoot-one__input ${
                        errors.email ? "bridal-shoot-one__input--error" : ""
                      }`}
                      id="bridal-shoot-one-email"
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      maxLength={254}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "bridal-shoot-one-email-error" : undefined
                      }
                    />
                    {errors.email && (
                      <span
                        className="bridal-shoot-one__error"
                        id="bridal-shoot-one-email-error"
                      >
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Requirements */}
                  <div className="bridal-shoot-one__field">
                    <label
                      className="bridal-shoot-one__sr-only"
                      htmlFor="bridal-shoot-one-requirements"
                    >
                      Your requirements
                    </label>
                    <textarea
                      className="bridal-shoot-one__textarea"
                      id="bridal-shoot-one-requirements"
                      name="requirements"
                      placeholder="Requirements (wedding dates, venue, functions, portrait style...)"
                      value={formData.requirements}
                      onChange={handleChange}
                      rows={3}
                      maxLength={1500}
                    />
                  </div>

                  {formError && (
                    <div className="bridal-shoot-one__status" role="alert">
                      {formError}
                    </div>
                  )}

                  <button
                    className="bridal-shoot-one__submit"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? "Sending..." : "Request Quote"}</span>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 12H19M12 5L19 12L12 19"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <p className="bridal-shoot-one__note">
                    Share your ceremony dates and details, and our bridal team will
                    connect with you shortly.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Slideshow controls */}
      <div className="bridal-shoot-one__controls">
        <div className="bridal-shoot-one__controls-inner">
          <div className="bridal-shoot-one__arrows">
            <button
              type="button"
              className="bridal-shoot-one__arrow"
              onClick={goPrev}
              aria-label="Previous bridal photo"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19 12H5M12 19L5 12L12 5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="bridal-shoot-one__arrow"
              onClick={goNext}
              aria-label="Next bridal photo"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M12 5L19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <span className="bridal-shoot-one__counter" aria-live="off">
            <strong>{current}</strong> / {total}
          </span>

          <div
            className="bridal-shoot-one__progress"
            role="tablist"
            aria-label="Choose bridal photo"
          >
            {slides.map((_src, index) => (
              <button
                type="button"
                key={index}
                role="tab"
                aria-selected={index === active}
                aria-label={`Show bridal photo ${index + 1}`}
                className={`bridal-shoot-one__bar ${
                  index === active ? "bridal-shoot-one__bar--active" : ""
                } ${index < active ? "bridal-shoot-one__bar--done" : ""}`}
                onClick={() => setActive(index)}
              >
                {index === active && (
                  <span
                    key={`${active}-${tabHidden}`}
                    className="bridal-shoot-one__bar-fill"
                    style={{
                      animationDuration: `${SLIDE_INTERVAL}ms`,
                      animationPlayState: tabHidden ? "paused" : "running",
                    }}
                  ></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BridalShootOne;