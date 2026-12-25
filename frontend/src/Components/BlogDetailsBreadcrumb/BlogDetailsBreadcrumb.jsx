import React from "react";
import "./BlogDetailsBreadcrumb.css";

const PRICING_BG =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/recep-2.webp";

const BlogDetailsBreadcrumb = () => {
  return (
    <section
      className="blogDetailsBread-wrapper"
      style={{ backgroundImage: `url(${PRICING_BG})` }}
    >
      <div className="blogDetailsBread-overlay">

        <h1 className="blogDetailsBread-title">
          Blog Details
        </h1>

        <div className="blogDetailsBread-path">
          <span className="blogDetailsBread-home">
            Home
          </span>

          <span className="blogDetailsBread-arrow">
            ›
          </span>

          <span className="blogDetailsBread-current">
            Blog Details
          </span>
        </div>

      </div>
    </section>
  );
};

export default BlogDetailsBreadcrumb;