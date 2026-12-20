
import React from 'react';
import './AboutBreadcrumb.css';
import breadcrumbImage from '../../assets/bridal-3.webp';

const AboutBreadcrumb = () => {
  return (
    <section
      className="about-hero-section"
      style={{ backgroundImage: `url(${breadcrumbImage})` }}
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
