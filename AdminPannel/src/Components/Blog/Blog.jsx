
import React, { useMemo, useRef, useState } from "react";
import {
  FiEdit,
  FiTrash2,
  FiEye,
  FiPlus,
  FiCalendar,
  FiImage,
  FiSearch,
  FiX,
  FiUploadCloud,
  FiHome,
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiAlertTriangle,
  FiCheckCircle,
  FiFileText,
} from "react-icons/fi";

import "./Blog.css";

const initialBlogs = [
  {
    id: 1,
    title: "Wedding Photography Trends in 2025",
    category: "Wedding Photography",
    date: "Dec 15, 2024",
    description:
      "Discover the latest wedding photography trends and creative ideas for unforgettable memories.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp",
  },
  {
    id: 2,
    title: "The Power of Candid Photography",
    category: "Wedding Photography",
    date: "Dec 10, 2024",
    description:
      "Real emotions, natural moments make the best memories.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp",
  },
  {
    id: 3,
    title: "Pre-Wedding Shoot Ideas for Every Couple",
    category: "Pre-Wedding Shoot",
    date: "Dec 05, 2024",
    description:
      "Creative and romantic ideas to make your pre-wedding special.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp",
  },
  {
    id: 4,
    title: "Baby Photography Tips for Adorable Shots",
    category: "Baby Photography",
    date: "Nov 28, 2024",
    description:
      "Capture your little one's innocence perfectly with these tips.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp",
  },
  {
    id: 5,
    title: "Creative Engagement Photography Ideas",
    category: "Engagement",
    date: "Nov 25, 2024",
    description:
      "Make your engagement unforgettable with creative photography.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-7.webp",
  },
  {
    id: 6,
    title: "Family Photography: Cherish Togetherness",
    category: "Family Photography",
    date: "Nov 20, 2024",
    description:
      "Beautiful family photos that last a lifetime.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-9.webp",
  },
  {
    id: 7,
    title: "Wedding Decor Ideas for a Dream Day",
    category: "Wedding Photography",
    date: "Nov 15, 2024",
    description:
      "Turn your wedding venue into a magical space with beautiful decor.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-4.webp",
  },
  {
    id: 8,
    title: "Bridal Photography: Tips for Perfect Shots",
    category: "Wedding Photography",
    date: "Nov 10, 2024",
    description:
      "Look your best on your special day with these photography tips.",
    image:
      "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/wedding-2.webp",
  },
];

const categories = [
  "Wedding Photography",
  "Pre-Wedding Shoot",
  "Baby Photography",
  "Engagement",
  "Family Photography",
  "Bridal Photography",
];

const Blog = () => {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    content: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [previewBlog, setPreviewBlog] = useState(null);
  const [message, setMessage] = useState("");

  const fileRef = useRef(null);

  const blogsPerPage = 8;

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        filterCategory === "All" ||
        blog.category === filterCategory;

      return matchesSearch && matchesCategory;
    });
  }, [blogs, search, filterCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / blogsPerPage)
  );

  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setSelectedImage(reader.result);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      content: "",
    });

    setSelectedImage(null);
    setEditingId(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.category) {
      setMessage("Please complete all required fields.");
      return;
    }

    if (!editingId && !selectedImage) {
      setMessage("Please upload a featured image.");
      return;
    }

    if (editingId) {
      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === editingId
            ? {
                ...blog,
                ...formData,
                image: selectedImage || blog.image,
              }
            : blog
        )
      );

      setMessage("Blog updated successfully!");
    } else {
      const newBlog = {
        id: Date.now(),
        ...formData,
        image: selectedImage,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      setBlogs((prev) => [newBlog, ...prev]);
      setMessage("Blog published successfully!");
    }

    resetForm();
    setCurrentPage(1);

    setTimeout(() => setMessage(""), 3000);
  };

  const handleEdit = (blog) => {
    setEditingId(blog.id);

    setFormData({
      title: blog.title,
      category: blog.category,
      description: blog.description,
      content: blog.content || "",
    });

    setSelectedImage(blog.image);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = () => {
    setBlogs((prev) => prev.filter((blog) => blog.id !== deleteId));
    setDeleteId(null);

    setCurrentPage((page) =>
      Math.min(
        page,
        Math.max(
          1,
          Math.ceil(
            (filteredBlogs.length - 1) / blogsPerPage
          )
        )
      )
    );
  };

  return (
    <div className="Blog">

      {/* HEADER */}
      <div className="Blog-header">
        <div className="Blog-header-left">
          <div className="Blog-header-icon">
            <FiEdit />
          </div>

          <div>
            <h1>Blog Management</h1>
            <p>
              Manage your blog posts and share photography tips.
            </p>
          </div>
        </div>

        <div className="Blog-breadcrumb">
          <FiHome />
          <span>/</span>
          <span>Blog</span>
        </div>
      </div>

      {/* NOTIFICATION */}
      {message && (
        <div className="Blog-notification">
          <FiCheckCircle />
          <span>{message}</span>
          <button onClick={() => setMessage("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* MAIN LAYOUT */}
      <div className="Blog-layout">

        {/* LEFT FORM */}
        <section className="Blog-form-panel">

          <div className="Blog-panel-heading">
            <div className="Blog-heading-icon">
              <FiEdit />
            </div>

            <div>
              <h2>
                {editingId ? "Edit Blog" : "Add New Blog"}
              </h2>
              <p>
                {editingId
                  ? "Update your existing blog post."
                  : "Create a new blog post for your website."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="Blog-form-group">
              <label>
                Blog Title <span>*</span>
              </label>

              <input
                type="text"
                name="title"
                placeholder="Enter blog title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="Blog-form-group">
              <label>
                Category <span>*</span>
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="Blog-form-group">
              <label>
                Upload Featured Image <span>*</span>
              </label>

              <div
                className={`Blog-upload-box ${
                  selectedImage ? "has-image" : ""
                }`}
                onClick={() => fileRef.current?.click()}
              >
                {selectedImage ? (
                  <div className="Blog-upload-preview">
                    <img
                      src={selectedImage}
                      alt="Blog preview"
                    />

                    <div className="Blog-upload-overlay">
                      <FiUploadCloud />
                      <span>Change Image</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <FiUploadCloud className="Blog-upload-icon" />

                    <h4>
                      <span>Click to upload</span> or drag and drop
                    </h4>

                    <p>JPG, PNG, WEBP (Max 5MB)</p>
                  </>
                )}

                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImage}
                  hidden
                />
              </div>
            </div>

            <div className="Blog-form-group">
              <label>
                Short Description <span>*</span>
              </label>

              <textarea
                name="description"
                rows="3"
                placeholder="Enter short description..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="Blog-form-group">
              <label>Full Content</label>

              <textarea
                name="content"
                rows="5"
                placeholder="Write your blog content here..."
                value={formData.content}
                onChange={handleChange}
              />
            </div>

            <div className="Blog-form-actions">
              <button type="submit" className="Blog-submit-btn">
                <FiPlus />
                {editingId ? "Update Blog" : "Publish Blog"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="Blog-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>

          </form>
        </section>

        {/* RIGHT BLOG DATA */}
        <section className="Blog-data-panel">

          <div className="Blog-data-heading">
            <div className="Blog-panel-heading">
              <div className="Blog-heading-icon">
                <FiBookOpen />
              </div>

              <div>
                <h2>All Blog Posts</h2>
                <p>
                  {blogs.length} blogs available in your website.
                </p>
              </div>
            </div>

            <div className="Blog-total-count">
              {blogs.length} Posts
            </div>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="Blog-toolbar">

            <div className="Blog-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search blog title..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <select
              className="Blog-filter"
              value={filterCategory}
              onChange={(e) => {
                setFilterCategory(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

          </div>

          {/* BLOG GRID */}
          {currentBlogs.length > 0 ? (
            <div className="Blog-grid">

              {currentBlogs.map((blog) => (
                <article className="Blog-card" key={blog.id}>

                  <div className="Blog-card-image">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                    />

                    <span className="Blog-card-category">
                      {blog.category}
                    </span>
                  </div>

                  <div className="Blog-card-content">

                    <div className="Blog-card-date">
                      <FiCalendar />
                      {blog.date}
                    </div>

                    <h3>{blog.title}</h3>

                    <p>{blog.description}</p>

                    <div className="Blog-card-actions">

                      <button
                        type="button"
                        title="View Blog"
                        onClick={() => setPreviewBlog(blog)}
                      >
                        <FiEye />
                      </button>

                      <button
                        type="button"
                        title="Edit Blog"
                        onClick={() => handleEdit(blog)}
                      >
                        <FiEdit />
                      </button>

                      <button
                        type="button"
                        title="Delete Blog"
                        className="Blog-delete-action"
                        onClick={() => setDeleteId(blog.id)}
                      >
                        <FiTrash2 />
                      </button>

                    </div>

                  </div>
                </article>
              ))}

            </div>
          ) : (
            <div className="Blog-empty">
              <FiFileText />
              <h3>No Blogs Found</h3>
              <p>
                No blog posts match your search. Try another keyword.
              </p>
            </div>
          )}

          {/* PAGINATION */}
          <div className="Blog-pagination">

            <span className="Blog-pagination-info">
              Showing{" "}
              <strong>
                {filteredBlogs.length === 0
                  ? 0
                  : (currentPage - 1) * blogsPerPage + 1}
                -
                {Math.min(
                  currentPage * blogsPerPage,
                  filteredBlogs.length
                )}
              </strong>{" "}
              of {filteredBlogs.length} blogs
            </span>

            <div className="Blog-pagination-controls">

              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
              >
                <FiChevronLeft />
              </button>

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((page) => (
                <button
                  key={page}
                  className={
                    currentPage === page ? "active" : ""
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((p) =>
                    Math.min(totalPages, p + 1)
                  )
                }
              >
                <FiChevronRight />
              </button>

            </div>
          </div>

        </section>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteId !== null && (
        <div
          className="Blog-modal-overlay"
          onClick={() => setDeleteId(null)}
        >
          <div
            className="Blog-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="Blog-modal-close"
              onClick={() => setDeleteId(null)}
            >
              <FiX />
            </button>

            <div className="Blog-delete-icon">
              <FiAlertTriangle />
            </div>

            <h2>Delete Blog Post?</h2>

            <p>
              Are you sure you want to delete this blog post?
              This action cannot be undone.
            </p>

            <div className="Blog-modal-actions">
              <button
                className="Blog-modal-cancel"
                onClick={() => setDeleteId(null)}
              >
                Keep Blog
              </button>

              <button
                className="Blog-modal-delete"
                onClick={handleDelete}
              >
                <FiTrash2 />
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BLOG PREVIEW MODAL */}
      {previewBlog && (
        <div
          className="Blog-modal-overlay"
          onClick={() => setPreviewBlog(null)}
        >
          <div
            className="Blog-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="Blog-modal-close"
              onClick={() => setPreviewBlog(null)}
            >
              <FiX />
            </button>

            <img
              src={previewBlog.image}
              alt={previewBlog.title}
            />

            <div className="Blog-preview-content">
              <span>{previewBlog.category}</span>
              <div className="Blog-card-date">
                <FiCalendar />
                {previewBlog.date}
              </div>

              <h2>{previewBlog.title}</h2>
              <p>{previewBlog.description}</p>

              {previewBlog.content && (
                <p>{previewBlog.content}</p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Blog;
