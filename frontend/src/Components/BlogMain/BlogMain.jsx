
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./BlogMain.css";

const BlogMain = () => {

  const blogPosts = [
    {
      id: 1,
      date: "Dec 15, 2025",
      title: "Wedding Photography Trends in 2025",
      description: "Discover the latest wedding photography trends that are making every celebration unforgettable.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp",
      category: "Wedding Photography",
    },
    {
      id: 2,
      date: "Dec 10, 2025",
      title: "The Power of Candid Photography",
      description: "Real emotions, natural moments and beautiful memories make the best wedding photographs.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp",
      category: "Photography Tips",
    },
    {
      id: 3,
      date: "Dec 05, 2025",
      title: "Pre-Wedding Shoot Ideas for Every Couple",
      description: "Creative and romantic ideas to make your pre-wedding photoshoot truly special.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp",
      category: "Pre-Wedding",
    },
    {
      id: 4,
      date: "Nov 28, 2025",
      title: "Baby Photography Tips for Adorable Shots",
      description: "Capture your little one's innocent expressions and precious childhood memories.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp",
      category: "Baby Photography",
    },
    {
      id: 5,
      date: "Nov 25, 2025",
      title: "Creative Engagement Photography Ideas",
      description: "Make your engagement unforgettable with creative and beautiful photography ideas.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp",
      category: "Engagement",
    },
    {
      id: 6,
      date: "Nov 20, 2025",
      title: "Family Photography: Cherish Togetherness",
      description: "Beautiful family photos that tell your story and preserve moments for a lifetime.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp",
      category: "Family Photography",
    },
    {
      id: 7,
      date: "Nov 15, 2025",
      title: "Wedding Decor Ideas for a Dream Day",
      description: "Turn your wedding venue into a magical space with beautiful decoration ideas.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp",
      category: "Wedding Ideas",
    },
    {
      id: 8,
      date: "Nov 10, 2025",
      title: "Bridal Photography: Tips for Perfection",
      description: "Look your best on your special day with these timeless bridal photography tips.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp",
      category: "Bridal Photography",
    },
    {
      id: 9,
      date: "Nov 05, 2025",
      title: "Traditional Indian Wedding Photography",
      description: "Explore the beauty of traditional rituals and timeless Indian wedding celebrations.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp",
      category: "Wedding Photography",
    },
    {
      id: 10,
      date: "Oct 28, 2025",
      title: "How to Choose Your Wedding Photographer",
      description: "Everything you need to know before choosing the perfect photographer for your big day.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp",
      category: "Photography Tips",
    },
    {
      id: 11,
      date: "Oct 20, 2025",
      title: "Beautiful Wedding Portrait Inspiration",
      description: "Get inspired by elegant wedding portraits that capture genuine love and emotions.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp",
      category: "Wedding Ideas",
    },
    {
      id: 12,
      date: "Oct 15, 2025",
      title: "The Art of Capturing Wedding Emotions",
      description: "Discover how little details and candid emotions create unforgettable photographs.",
      image: "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp",
      category: "Photography Tips",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 8;

  const totalPages = Math.ceil(blogPosts.length / postsPerPage);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const currentPosts = blogPosts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);

      window.scrollTo({
        top: document.querySelector(".BlogMain")?.offsetTop || 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="BlogMain">

      {/* BLOG SECTION */}
      <section className="BlogMain-section">

        {/* SECTION HEADING */}
        <div className="BlogMain-heading">

          <span className="BlogMain-subtitle">
            ✧ RAINBOW PHOTOGRAPHY ✧
          </span>

          <div className="BlogMain-headingDivider">
            <span></span>
            <i>♡</i>
            <span></span>
          </div>

          <h2>
            Stories Behind <span>Every Moment</span>
          </h2>

          <p>
            Explore our latest photography stories, creative ideas,
            wedding inspirations and beautiful memories.
          </p>

        </div>

        {/* BLOG GRID */}
        <div className="BlogMain-container">

          <div className="BlogMain-grid">

            {currentPosts.map((post) => (

              <article className="BlogMain-card" key={post.id}>

                {/* IMAGE */}
                <div className="BlogMain-imageBox">

                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                  />

                  <span className="BlogMain-imageCategory">
                    {post.category}
                  </span>

                </div>

                {/* CONTENT */}
                <div className="BlogMain-cardContent">

                  <div className="BlogMain-date">
                    <span>▣</span>
                    {post.date}
                  </div>

                  <h3>{post.title}</h3>

                  <p>{post.description}</p>

                  <Link
                    to="/blog-details"
                    className="BlogMain-readMore"
                  >
                    Read More
                    <span>→</span>
                  </Link>

                </div>

              </article>

            ))}

          </div>

          {/* PAGINATION */}
          <div className="BlogMain-pagination">

            <button
              className="BlogMain-pageArrow"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              ←
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                className={`BlogMain-pageNumber ${
                  currentPage === page ? "active" : ""
                }`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>

            ))}

            <button
              className="BlogMain-pageArrow"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              →
            </button>

          </div>

          {/* PAGE INFORMATION */}
          <div className="BlogMain-pageInfo">
            Showing {indexOfFirstPost + 1} -{" "}
            {Math.min(indexOfLastPost, blogPosts.length)} of{" "}
            {blogPosts.length} articles
          </div>

        </div>

      </section>

    </main>
  );
};

export default BlogMain;
