import React from "react";
import "./BlogBreadcrumb.css";

const BLOG_BG =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/recep-2.webp";

const BlogBreadcrumb = () => {
  return (
    <section
      className="blogBread-wrapper"
      style={{ backgroundImage: `url(${BLOG_BG})` }}
    >
      <div className="blogBread-overlay">

        <h1 className="blogBread-title">
          Our Blog
        </h1>

        <div className="blogBread-path">
          <span className="blogBread-home">
            Home
          </span>

          <span className="blogBread-arrow">›</span>

          <span className="blogBread-current">
            Blog
          </span>
        </div>

      </div>
    </section>
  );
};

export default BlogBreadcrumb;