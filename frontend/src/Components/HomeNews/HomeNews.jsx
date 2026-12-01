import React, { useEffect, useState } from "react";

import "./HomeNews.css";
import API from "../../api/axios";

/* Images (same assets already used in HomeNews) */
import bgFlower from "../../assets/LeftFlower-2.webp";
import headingFlower from "../../assets/TwinFlower-1.webp";

/* ================= CONSTANTS ================= */

const EMAIL = "Rainbowphotography555@gmail.com";
const PHONE_DISPLAY = "+91 7375971966";
const PHONE_LINK = "+917375971966";
const ADDRESS = "Charampa, Bhadrak, Odisha - 756101";

const MAP_LINK =
  "https://www.google.com/maps/place/Rainbow+Photogrraphy/@21.0953565,86.5234836,21z/data=!4m15!1m8!3m7!1s0x3a1c0a41afd75d8d:0xbdbe859743a0a4b4!2sCharampa,+Odisha+756101!3b1!8m2!3d21.1028426!4d86.5173392!16s%2Fg%2F1tx13syf!3m5!1s0x3a1c0b00194f41ed:0x27c9ac104ce88bd0!8m2!3d21.095384!4d86.5234601!16s%2Fg%2F11zfs8f569?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D";

/* Change this to your real backend route */
const CONTACT_ENDPOINT = "/contact";

const MAX_MESSAGE = 600;

const EMPTY_FORM = { name: "", email: "", message: "" };


/* ================= VALIDATION ================= */

const validate = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Tell us about your event.";
  } else if (values.message.trim().length < 10) {
    errors.message = "At least 10 characters please.";
  }

  return errors;
};

/* ================= ICONS ================= */

const Icon = ({ children, size = 22 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7l8.5 6.5L20.5 7" />
  </Icon>
);

const PhoneIcon = () => (
  <Icon>
    <path d="M5 4h3.5l1.8 4.6-2.2 1.4a11 11 0 0 0 5.9 5.9l1.4-2.2L20 15.5V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Icon>
);

const PinIcon = () => (
  <Icon>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.6" />
  </Icon>
);

const SendIcon = () => (
  <Icon size={19}>
    <path d="M21 3L10 14" />
    <path d="M21 3l-7 18-4-7-7-4 18-7z" />
  </Icon>
);

const ArrowIcon = () => (
  <Icon size={16}>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </Icon>
);

const FacebookIcon = () => (
  <Icon size={22}>
    <path
      fill="currentColor"
      stroke="none"
      d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"
    />
  </Icon>
);

const InstagramIcon = () => (
  <Icon size={22}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </Icon>
);

const YoutubeIcon = () => (
  <Icon size={24}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
  </Icon>
);

/* Social links - replace the "#" with your real profile URLs */
const SOCIALS = [
  { label: "Facebook", href: "#", icon: <FacebookIcon /> },
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "YouTube", href: "#", icon: <YoutubeIcon /> },
];

/* ================= MAIN COMPONENT ================= */

const HomeNews = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState("success");

  /* Auto-hide notification */
  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 6000);

    return () => clearTimeout(timer);
  }, [notice]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const foundErrors = validate(form);

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) return;

    try {
      setIsSubmitting(true);
      setNotice("");

      const response = await API.post(CONTACT_ENDPOINT, {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });

      if (response.data?.success === false) {
        throw new Error(response.data?.message || "Unable to send message.");
      }

      setForm(EMPTY_FORM);
      setErrors({});
      setNoticeType("success");
      setNotice(
        response.data?.message ||
          "Message sent. We will get back to you shortly."
      );
    } catch (error) {
      console.error(
        "Contact form error:",
        error.response?.data || error.message
      );

      setNoticeType("error");
      setNotice(
        error.response?.data?.message ||
          error.message ||
          "Unable to send your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* Reusable input field (a function, not a component, so inputs keep focus while typing) */
  const renderField = ({ id, label, type = "text", ...rest }) => (
    <div
      key={id}
      className={`HomeNews__field ${errors[id] ? "is-invalid" : ""}`}
    >
      <input
        id={`hc-${id}`}
        name={id}
        type={type}
        placeholder=" "
        value={form[id]}
        onChange={handleChange}
        {...rest}
      />
      <label htmlFor={`hc-${id}`}>{label}</label>
      {errors[id] && <p className="HomeNews__err">{errors[id]}</p>}
    </div>
  );

  return (
    <section className="HomeNews" id="contact">
      {/* Background flowers */}
      <img
        src={bgFlower}
        className="HomeNews__bg HomeNews__bg--left"
        alt=""
      />
      <img
        src={bgFlower}
        className="HomeNews__bg HomeNews__bg--right"
        alt=""
      />

      <span className="HomeNews__watermark" aria-hidden="true">
        CONTACT
      </span>

      <div className="HomeNews__wrap">
        {/* ================= LEFT : INFO ================= */}
        <aside className="HomeNews__info">
          <h2 className="HomeNews__title">Contact Information</h2>
          <img
            src={headingFlower}
            className="HomeNews__flower"
            alt=""
          />

          <p className="HomeNews__lead">
            Planning a wedding, pre-wedding shoot or celebration? Call, write
            or visit us and we will help you capture every moment.
          </p>

          <ul className="HomeNews__list">
            <li>
              <a href={`mailto:${EMAIL}`} className="HomeNews__item">
                <span className="HomeNews__iconBox">
                  <MailIcon />
                </span>
                <span className="HomeNews__itemText">
                  <small>Email us</small>
                  <b>{EMAIL}</b>
                </span>
              </a>
            </li>

            <li>
              <a href={`tel:${PHONE_LINK}`} className="HomeNews__item">
                <span className="HomeNews__iconBox">
                  <PhoneIcon />
                </span>
                <span className="HomeNews__itemText">
                  <small>Call us</small>
                  <b>{PHONE_DISPLAY}</b>
                </span>
              </a>
            </li>

            <li>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="HomeNews__item"
                aria-label="Open our location in Google Maps"
              >
                <span className="HomeNews__iconBox">
                  <PinIcon />
                </span>
                <span className="HomeNews__itemText">
                  <small>Visit our studio</small>
                  <b>{ADDRESS}</b>
                </span>
                <span className="HomeNews__go">
                  <ArrowIcon />
                </span>
              </a>
            </li>
          </ul>

          <div className="HomeNews__social">
            <h3>Get Connected</h3>

            <div className="HomeNews__socialRow">
              {SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="HomeNews__socialBtn"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* ================= RIGHT : FORM ================= */}
        <form
          className="HomeNews__form"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2 className="HomeNews__title">Here’s how to plan a wedding</h2>
          <i className="HomeNews__line" />

          <p className="HomeNews__lead">
            Share a few details and our team will reply within 24 hours.
          </p>

          <div className="HomeNews__row">
            {renderField({
              id: "name",
              label: "Complete name",
              maxLength: 60,
              autoComplete: "name",
            })}
            {renderField({
              id: "email",
              label: "Email address",
              type: "email",
              maxLength: 80,
              autoComplete: "email",
            })}
          </div>

          <div
            className={`HomeNews__field HomeNews__field--area ${
              errors.message ? "is-invalid" : ""
            }`}
          >
            <textarea
              id="hc-message"
              name="message"
              placeholder=" "
              rows={5}
              maxLength={MAX_MESSAGE}
              value={form.message}
              onChange={handleChange}
            />
            <label htmlFor="hc-message">Tell us about your event</label>
            <span className="HomeNews__count">
              {form.message.length}/{MAX_MESSAGE}
            </span>
            {errors.message && (
              <p className="HomeNews__err">{errors.message}</p>
            )}
          </div>

          <div className="HomeNews__footer">
            <button
              type="submit"
              className="HomeNews__submit"
              disabled={isSubmitting}
            >
              <SendIcon />
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="HomeNews__mapLink"
            >
              <PinIcon />
              Find us on Google Maps
            </a>
          </div>

          {notice && (
            <p
              role="status"
              className={`HomeNews__banner HomeNews__banner--${
                noticeType === "error" ? "error" : "ok"
              }`}
            >
              {noticeType === "error" ? "!" : "✓"} {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default HomeNews;