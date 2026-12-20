import React from 'react';
import './BreadcrumbFaq.css';
import heroBg from '../../assets/recep-2.webp'; // Adjust the path/filename if needed

const BreadcrumbFaq = () => {
  return (
    <section
      className="about-hero-section"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay to ensure text readability */}
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">FAQ</h1>

        <nav className="breadcrumb">
          <a href="/" className="breadcrumb-item">Home</a>
          <span className="breadcrumb-separator">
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
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </span>
          <span className="breadcrumb-item active">Faq</span>
        </nav>
      </div>
    </section>
  );
};

export default BreadcrumbFaq;