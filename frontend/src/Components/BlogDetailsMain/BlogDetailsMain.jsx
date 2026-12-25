
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./BlogDetailsMain.css";

const BlogDetailsMain = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const image1 =
    "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp";

  const image2 =
    "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp";

  const image3 =
    "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp";

  const image4 =
    "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp";

  const categories = [
    "Wedding Photography",
    "Pre-Wedding Shoot",
    "Baby Photography",
    "Engagement",
    "Family Photography",
    "Bridal Photography",
  ];

  const recentPosts = [
    {
      id: 1,
      title: "Wedding Photography Trends in 2025",
      date: "Dec 15, 2025",
      category: "Wedding Photography",
      image: image1,
    },
    {
      id: 2,
      title: "The Power of Candid Photography",
      date: "Dec 10, 2025",
      category: "Wedding Photography",
      image: image2,
    },
    {
      id: 3,
      title: "Pre-Wedding Shoot Ideas for Every Couple",
      date: "Dec 05, 2025",
      category: "Pre-Wedding Shoot",
      image: image3,
    },
    {
      id: 4,
      title: "Baby Photography Tips for Adorable Shots",
      date: "Nov 28, 2025",
      category: "Baby Photography",
      image: image4,
    },
    {
      id: 5,
      title: "Creative Engagement Photography Ideas",
      date: "Nov 25, 2025",
      category: "Engagement",
      image: image3,
    },
    {
      id: 6,
      title: "Family Photography: Cherish Togetherness",
      date: "Nov 20, 2025",
      category: "Family Photography",
      image: image2,
    },
  ];

  const relatedBlogs = [
    {
      id: 1,
      title: "Creative Engagement Photography Ideas",
      date: "Nov 25, 2025",
      image: image3,
    },
    {
      id: 2,
      title: "Family Photography: Cherish Togetherness",
      date: "Nov 20, 2025",
      image: image2,
    },
    {
      id: 3,
      title: "Wedding Decor Ideas for a Dream Day",
      date: "Nov 15, 2025",
      image: image4,
    },
    {
      id: 4,
      title: "Bridal Photography: Tips for Perfection",
      date: "Nov 10, 2025",
      image: image1,
    },
  ];

  const filteredPosts = recentPosts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCategory = (category) => {
    setSelectedCategory(
      selectedCategory === category ? "All" : category
    );
  };

  const shareArticle = () => {
    const shareData = {
      title: "Wedding Photography Trends in 2025",
      text: "Explore beautiful wedding photography inspiration from Rainbow Photography.",
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareData.url);
    }
  };

  return (
    <main className="BlogDetailsMain">

      <section className="BlogDetailsMain-section">

        <div className="BlogDetailsMain-container">

          {/* =================================
              LEFT ARTICLE CONTENT
          ================================= */}

          <div className="BlogDetailsMain-article">

            {/* FEATURED IMAGE */}

            <div className="BlogDetailsMain-featuredImage">

              <img
                src={image1}
                alt="Beautiful Indian wedding photography"
                fetchPriority="high"
              />

              <div className="BlogDetailsMain-imageBadge">
                ✦ Wedding Stories
              </div>

            </div>

            {/* ARTICLE META */}

            <div className="BlogDetailsMain-meta">

              <span>
                <i>▣</i> Dec 15, 2025
              </span>

              <span>
                <i>♙</i> By Admin
              </span>

              <span>
                <i>✦</i> Wedding Photography
              </span>

              <span>
                <i>◉</i> 2.1K Views
              </span>

              <button
                type="button"
                onClick={shareArticle}
                className="BlogDetailsMain-share"
              >
                ↗ Share
              </button>

            </div>

            {/* ARTICLE TITLE */}

            <h1 className="BlogDetailsMain-articleTitle">
              Wedding Photography Trends in 2025
            </h1>

            {/* ARTICLE INTRODUCTION */}

            <div className="BlogDetailsMain-intro">

              Wedding photography is constantly evolving, and 2025
              brings new styles, creative ideas, and timeless
              techniques to capture your special day in the most
              beautiful way. From candid moments to cinematic
              storytelling, here are the top wedding photography
              trends you must know about this year.

            </div>

            {/* ARTICLE CONTENT */}

            <div className="BlogDetailsMain-content">

              {/* POINT 1 */}

              <div className="BlogDetailsMain-point">

                <span className="BlogDetailsMain-pointNumber">
                  01
                </span>

                <div>
                  <h3>Candid Moments</h3>

                  <p>
                    Natural and unposed shots are more popular than
                    ever. Couples love genuine emotions and real-life
                    moments over staged poses.
                  </p>
                </div>

              </div>

              {/* POINT 2 */}

              <div className="BlogDetailsMain-point">

                <span className="BlogDetailsMain-pointNumber">
                  02
                </span>

                <div>
                  <h3>Cinematic Storytelling</h3>

                  <p>
                    Photographers are now focusing on storytelling,
                    capturing the entire wedding journey with a
                    cinematic touch and artistic composition.
                  </p>
                </div>

              </div>

              {/* POINT 3 */}

              <div className="BlogDetailsMain-point">

                <span className="BlogDetailsMain-pointNumber">
                  03
                </span>

                <div>
                  <h3>Creative Angles & New Perspectives</h3>

                  <p>
                    Drone shots, unique angles and artistic
                    compositions are making wedding memories
                    even more magical.
                  </p>
                </div>

              </div>

              {/* POINT 4 */}

              <div className="BlogDetailsMain-point">

                <span className="BlogDetailsMain-pointNumber">
                  04
                </span>

                <div>
                  <h3>Minimal & Elegant Edits</h3>

                  <p>
                    Clean, natural edits with a timeless look are
                    the preferred choice for 2025 couples.
                  </p>
                </div>

              </div>

              {/* QUOTE */}

              <blockquote className="BlogDetailsMain-quote">

                <span className="BlogDetailsMain-quoteIcon">
                  “
                </span>

                <p>
                  Your wedding is a story of love, and we are here
                  to capture every chapter with perfection.
                </p>

                <span className="BlogDetailsMain-quoteAuthor">
                  — Rainbow Photography
                </span>

              </blockquote>

              {/* CONCLUSION */}

              <div className="BlogDetailsMain-conclusion">

                <p>
                  Every wedding deserves to be remembered through
                  photographs that preserve genuine emotions,
                  beautiful traditions and unforgettable moments.
                </p>

                <p>
                  At Rainbow Photography, we turn your dreams into
                  timeless memories that you will cherish forever.
                </p>

              </div>

            </div>

            {/* ARTICLE TAGS */}

            <div className="BlogDetailsMain-tags">

              <span className="BlogDetailsMain-tagsLabel">
                Tags:
              </span>

              <span>Wedding</span>
              <span>Photography</span>
              <span>Memories</span>

            </div>

            {/* RELATED BLOGS */}

            <div className="BlogDetailsMain-related">

              <div className="BlogDetailsMain-relatedHeading">

                <div>
                  <span className="BlogDetailsMain-relatedLabel">
                    ✦ EXPLORE MORE
                  </span>

                  <h2>Related Blogs</h2>
                </div>

                <Link to="/blog" className="BlogDetailsMain-viewAll">
                  View All →
                </Link>

              </div>

              <div className="BlogDetailsMain-relatedGrid">

                {relatedBlogs.map((blog) => (

                  <article
                    className="BlogDetailsMain-relatedCard"
                    key={blog.id}
                  >

                    <Link
                      to="/blog-details"
                      className="BlogDetailsMain-relatedImage"
                    >
                      <img
                        src={blog.image}
                        alt={blog.title}
                        loading="lazy"
                      />
                    </Link>

                    <div className="BlogDetailsMain-relatedContent">

                      <h3>{blog.title}</h3>

                      <span>{blog.date}</span>

                      <Link to="/blog-details">
                        Read More →
                      </Link>

                    </div>

                  </article>

                ))}

              </div>

            </div>

          </div>

          {/* =================================
              RIGHT SIDEBAR
          ================================= */}

          <aside className="BlogDetailsMain-sidebar">

            {/* SEARCH */}

            <div className="BlogDetailsMain-sidebarBox">

              <h3 className="BlogDetailsMain-sidebarTitle">
                <span>⌕</span> Search Blog
              </h3>

              <div className="BlogDetailsMain-searchBox">

                <input
                  type="text"
                  placeholder="Search blog title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search blog posts"
                />

                <span>⌕</span>

              </div>

            </div>

            {/* CATEGORIES */}

            <div className="BlogDetailsMain-sidebarBox">

              <h3 className="BlogDetailsMain-sidebarTitle">
                <span>▤</span> Blog Categories
              </h3>

              <div className="BlogDetailsMain-categoryList">

                {categories.map((category, index) => (

                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategory(category)}
                    className={`BlogDetailsMain-category ${
                      selectedCategory === category ? "active" : ""
                    }`}
                  >

                    <span className="BlogDetailsMain-categoryIcon">
                      {["▣", "◇", "♡", "✧", "♧", "✦"][index]}
                    </span>

                    <span>{category}</span>

                    <span className="BlogDetailsMain-categoryArrow">
                      ›
                    </span>

                  </button>

                ))}

                {selectedCategory !== "All" && (
                  <button
                    className="BlogDetailsMain-clearFilter"
                    onClick={() => setSelectedCategory("All")}
                  >
                    Clear category filter ×
                  </button>
                )}

              </div>

            </div>

            {/* RECENT POSTS */}

            <div className="BlogDetailsMain-sidebarBox">

              <h3 className="BlogDetailsMain-sidebarTitle">
                <span>◷</span> Recent Posts
              </h3>

              <div className="BlogDetailsMain-recentList">

                {filteredPosts.length > 0 ? (

                  filteredPosts.map((post) => (

                    <Link
                      to="/blog-details"
                      className="BlogDetailsMain-recentPost"
                      key={post.id}
                    >

                      <div className="BlogDetailsMain-recentImage">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                        />
                      </div>

                      <div className="BlogDetailsMain-recentContent">

                        <h4>{post.title}</h4>

                        <span>▣ {post.date}</span>

                      </div>

                    </Link>

                  ))

                ) : (

                  <div className="BlogDetailsMain-noResults">
                    No matching blog posts found.
                  </div>

                )}

              </div>

            </div>

            {/* SIDEBAR BANNER */}

            <div className="BlogDetailsMain-sidebarBanner">

              <img
                src={image4}
                alt="Wedding photography inspiration"
                loading="lazy"
              />

              <div className="BlogDetailsMain-bannerOverlay">

                <span>RAINBOW PHOTOGRAPHY</span>

                <h3>
                  Every Picture
                  <br />
                  Tells a Story
                </h3>

                <Link to="/contact">
                  Book Your Session →
                </Link>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
};

export default BlogDetailsMain;
