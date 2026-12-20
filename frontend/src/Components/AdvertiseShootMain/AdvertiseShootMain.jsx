import React, { useEffect, useState } from "react";
import "./AdvertiseShootMain.css";

import recep1 from "../../assets/recep-1.webp";
import recep2 from "../../assets/recep-2.webp";
import recep3 from "../../assets/recep-3.webp";
import recep4 from "../../assets/recep-4.webp";
import recep5 from "../../assets/recep-5.webp";
import recep6 from "../../assets/recep-6.webp";
import recep7 from "../../assets/recep-7.webp";
import recep8 from "../../assets/recep-8.webp";
import recep9 from "../../assets/recep-9.webp";
import recep10 from "../../assets/recep-10.webp";

const SLIDE_INTERVAL = 4000;
const SUCCESS_DURATION = 7000;
const COMPANY = "rainbow photogrraphy";
const GALLERY_LINK = "#gallery";
const PACKAGES_LINK = "#pricing";

const slides = [
  { id: "recep-slide-1", src: recep1 },
  { id: "recep-slide-2", src: recep2 },
  { id: "recep-slide-3", src: recep3 },
  { id: "recep-slide-4", src: recep4 },
  { id: "recep-slide-5", src: recep5 },
  { id: "recep-slide-6", src: recep6 },
  { id: "recep-slide-7", src: recep7 },
  { id: "recep-slide-8", src: recep8 },
  { id: "recep-slide-9", src: recep9 },
  { id: "recep-slide-10", src: recep10 },
];

const highlights = [
  "Grand couple entry & stage portraits",
  "Cinematic reception films & reels",
  "Candid guest & family celebrations",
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

const AdvertiseShootMain = ({ onSubmit }) => {
  const [isReady, setIsReady] = useState(false);
  const [active, setActive] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [formError, setFormError] = useState("");

  /* Start entrance animation and preload slide images */
  useEffect(() => {
    slides.forEach(({ src }) => {
      const image = new Image();
      image.src = src;
    });

    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  /* Pause auto-play when tab is not visible */
  useEffect(() => {
    const handleVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  /* Slideshow interval timer */
  useEffect(() => {
    if (tabHidden) return undefined;

    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearTimeout(timer);
  }, [active, tabHidden]);

  /* Reset form after success message duration */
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

  /* Form handling */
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
        source: "Reception shoot hero enquiry form",
      };

      if (typeof onSubmit === "function") {
        await onSubmit(payload);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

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
      className={`advertise-shoot-main ${isReady ? "advertise-shoot-main--ready" : ""}`}
      id="reception-shoot"
      aria-labelledby="advertise-shoot-main-title"
    >
      {/* Background slideshow */}
      <div className="advertise-shoot-main__slides" aria-hidden="true">
        {slides.map(({ id, src }, index) => (
          <div
            key={id}
            className={`advertise-shoot-main__slide ${
              index === active ? "advertise-shoot-main__slide--active" : ""
            }`}
          >
            <img
              src={src}
              alt=""
              className="advertise-shoot-main__image"
              decoding="async"
              loading={index < 2 ? "eager" : "lazy"}
              draggable="false"
            />
          </div>
        ))}

        <span className="advertise-shoot-main__overlay"></span>
        <span className="advertise-shoot-main__vignette"></span>
      </div>

      <div className="advertise-shoot-main__container">
        {/* Left: Content */}
        <div className="advertise-shoot-main__content">
          <span className="advertise-shoot-main__eyebrow">
            <span className="advertise-shoot-main__eyebrow-line"></span>
            {COMPANY.toUpperCase()}
          </span>

          <h1 className="advertise-shoot-main__title" id="advertise-shoot-main-title">
            Wedding Reception <span>Photogrraphy, &amp; Films</span>
          </h1>

          <p className="advertise-shoot-main__tagline">
            Glamorous Evenings, Grand Entries, and Unforgettable Celebrations.
          </p>

          <svg
            className="advertise-shoot-main__squiggle"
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

          <p className="advertise-shoot-main__description">
            At {COMPANY}, we capture the sparkle of your reception night—from your
            royal couple entrance and regal stage portraits to heartfelt toasts,
            music, and candid moments with family and guests.
          </p>

          <ul className="advertise-shoot-main__highlights">
            {highlights.map((item) => (
              <li className="advertise-shoot-main__highlight" key={item}>
                <span className="advertise-shoot-main__highlight-icon" aria-hidden="true">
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

          <div className="advertise-shoot-main__actions">
            <a
              className="advertise-shoot-main__button advertise-shoot-main__button--primary"
              href={GALLERY_LINK}
            >
              <span>View Gallery</span>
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
              className="advertise-shoot-main__button advertise-shoot-main__button--ghost"
              href={PACKAGES_LINK}
            >
              Packages
            </a>
          </div>
        </div>

        {/* Right: Glass Enquiry Card */}
        <div className="advertise-shoot-main__form-wrap">
          <div
            className={`advertise-shoot-main__form-card ${
              isSubmitted ? "advertise-shoot-main__form-card--success" : ""
            }`}
          >
            {isSubmitted ? (
              <div className="advertise-shoot-main__success" role="status" aria-live="polite">
                <span className="advertise-shoot-main__success-icon" aria-hidden="true">
                  <svg viewBox="0 0 52 52" fill="none">
                    <circle
                      className="advertise-shoot-main__success-ring"
                      cx="26"
                      cy="26"
                      r="23"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      className="advertise-shoot-main__success-tick"
                      d="M15 27L23 35L37 19"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <h2 className="advertise-shoot-main__success-title">
                  Thank you{submittedName ? `, ${submittedName}` : ""}!
                </h2>

                <p className="advertise-shoot-main__success-text">
                  Your reception shoot enquiry has been received. Our team will
                  call you shortly to plan your evening coverage.
                </p>

                <button
                  type="button"
                  className="advertise-shoot-main__success-button"
                  onClick={handleNewEnquiry}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="advertise-shoot-main__form-heading">
                  <span className="advertise-shoot-main__form-badge" aria-hidden="true">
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
                  <h2 className="advertise-shoot-main__form-title">Enquiry Form</h2>
                  <span className="advertise-shoot-main__form-rule" aria-hidden="true"></span>
                  <p className="advertise-shoot-main__form-subtitle">
                    Tell us about your reception date, venue, and evening schedule.
                  </p>
                </div>

                <form className="advertise-shoot-main__form" onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className="advertise-shoot-main__field">
                    <label className="advertise-shoot-main__sr-only" htmlFor="advertise-form-name">
                      Couple / Your name
                    </label>
                    <input
                      className={`advertise-shoot-main__input ${errors.name ? "advertise-shoot-main__input--error" : ""}`}
                      id="advertise-form-name"
                      type="text"
                      name="name"
                      placeholder="Couple / Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "advertise-form-name-error" : undefined}
                    />
                    {errors.name && (
                      <span className="advertise-shoot-main__error" id="advertise-form-name-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="advertise-shoot-main__field">
                    <label className="advertise-shoot-main__sr-only" htmlFor="advertise-form-phone">
                      Mobile number
                    </label>
                    <div
                      className={`advertise-shoot-main__phone ${errors.phone ? "advertise-shoot-main__phone--error" : ""}`}
                    >
                      <span className="advertise-shoot-main__phone-code">
                        <span className="advertise-shoot-main__flag" aria-hidden="true"></span>
                        +91
                      </span>
                      <input
                        className="advertise-shoot-main__phone-input"
                        id="advertise-form-phone"
                        type="tel"
                        inputMode="numeric"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel-national"
                        maxLength={10}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "advertise-form-phone-error" : undefined}
                      />
                    </div>
                    {errors.phone && (
                      <span className="advertise-shoot-main__error" id="advertise-form-phone-error">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="advertise-shoot-main__field">
                    <label className="advertise-shoot-main__sr-only" htmlFor="advertise-form-email">
                      Email address
                    </label>
                    <input
                      className={`advertise-shoot-main__input ${errors.email ? "advertise-shoot-main__input--error" : ""}`}
                      id="advertise-form-email"
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      maxLength={254}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "advertise-form-email-error" : undefined}
                    />
                    {errors.email && (
                      <span className="advertise-shoot-main__error" id="advertise-form-email-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Requirements */}
                  <div className="advertise-shoot-main__field">
                    <label className="advertise-shoot-main__sr-only" htmlFor="advertise-form-requirements">
                      Reception details and requirements
                    </label>
                    <textarea
                      className="advertise-shoot-main__textarea"
                      id="advertise-form-requirements"
                      name="requirements"
                      placeholder="Requirements (reception date, venue, guest count, candid/cinematic coverage...)"
                      value={formData.requirements}
                      onChange={handleChange}
                      rows={3}
                      maxLength={1500}
                    />
                  </div>

                  {formError && (
                    <div className="advertise-shoot-main__status" role="alert">
                      {formError}
                    </div>
                  )}

                  <button
                    className="advertise-shoot-main__submit"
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

                  <p className="advertise-shoot-main__note">
                    Share your reception date and venue details, and our team will
                    reach out with packages and availability.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Slideshow controls */}
      <div className="advertise-shoot-main__controls">
        <div className="advertise-shoot-main__controls-inner">
          <div className="advertise-shoot-main__arrows">
            <button
              type="button"
              className="advertise-shoot-main__arrow"
              onClick={goPrev}
              aria-label="Previous photo"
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
              className="advertise-shoot-main__arrow"
              onClick={goNext}
              aria-label="Next photo"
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

          <span className="advertise-shoot-main__counter" aria-live="off">
            <strong>{current}</strong> / {total}
          </span>

          <div className="advertise-shoot-main__progress" role="tablist" aria-label="Choose photo">
            {slides.map(({ id }, index) => (
              <button
                type="button"
                key={id}
                role="tab"
                aria-selected={index === active}
                aria-label={`Show photo ${index + 1}`}
                className={`advertise-shoot-main__bar ${
                  index === active ? "advertise-shoot-main__bar--active" : ""
                } ${index < active ? "advertise-shoot-main__bar--done" : ""}`}
                onClick={() => setActive(index)}
              >
                {index === active && (
                  <span
                    key={`${active}-${tabHidden}`}
                    className="advertise-shoot-main__bar-fill"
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

export default AdvertiseShootMain;