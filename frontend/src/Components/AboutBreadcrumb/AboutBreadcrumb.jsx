import React from 'react';
import './AboutBreadcrumb.css';

const BREADCRUMB_IMAGE =
  'https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/bridal-3.webp';

const AboutBreadcrumb = () => {
  return (
    <section
      className="about-hero-section"
      style={{ backgroundImage: `url(${BREADCRUMB_IMAGE})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">About Us</h1>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/" className="breadcrumb-item">
            Home
          </a>

          <span
            className="breadcrumb-separator"
            aria-hidden="true"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>

          <span
            className="breadcrumb-item active"
            aria-current="page"
          >
            About Us
          </span>
        </nav>
      </div>
    </section>
  );
};

export default AboutBreadcrumb;