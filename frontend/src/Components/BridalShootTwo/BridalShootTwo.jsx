import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import API, { IMG_URL } from "../../api/axios";
import "./BridalShootTwo.css";

const PAGE_SIZE = 6;

const MAIN_CATEGORY = "Bridal Shoot";

const CATEGORIES = [
  { id: "all", label: "All Bridal" },
  { id: "getting-ready", label: "Getting Ready" },
  { id: "portraits", label: "Bridal Portraits" },
  { id: "jewellery", label: "Jewellery & Veil" },
  { id: "candid", label: "Candid Moments" },
  { id: "royal", label: "Royal & Saree" },
];

// Exact subcategory values saved by the admin gallery.
const SUBCATEGORY_MAP = {
  "getting-ready": "Getting Ready",
  portraits: "Bridal Portraits",
  jewellery: "Jewellery & Veil",
  candid: "Candid Moments",
  royal: "Royal & Saree",
};

const normalizeText = (value) =>
  String(value || "").trim().toLowerCase();

/* ---------------- Image URL ---------------- */

const getImageUrl = (image) => {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("data:")
  ) {
    return image;
  }

  const baseURL = String(
    IMG_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");

  const imagePath = image.startsWith("/")
    ? image
    : `/${image}`;

  return `${baseURL}${imagePath}`;
};

/* ---------------- Backend Response ---------------- */

const getGalleryArray = (responseData) => {
  if (Array.isArray(responseData)) {
    return responseData;
  }

  if (Array.isArray(responseData?.data)) {
    return responseData.data;
  }

  if (Array.isArray(responseData?.gallery)) {
    return responseData.gallery;
  }

  if (Array.isArray(responseData?.photos)) {
    return responseData.photos;
  }

  return [];
};

/* ---------------- Format Gallery Data ---------------- */

const formatGalleryPhoto = (item) => {
  const image =
    item.image ||
    item.imageUrl ||
    item.imagePath ||
    item.url ||
    "";

  return {
    id: item._id || item.id,
    title: item.title || item.name || "Bridal Photogrraphy,",
    image: getImageUrl(image),
    category: item.category || "",
    subCategory: item.subCategory || item.subcategory || "",
    alt:
      item.title ||
      item.name ||
      "Bridal Photogrraphy, by Rainbow Photogrraphy,",
  };
};

/* ---------------- Icons ---------------- */

const ZoomIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="11"
      cy="11"
      r="6.5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 6l12 12M18 6L6 18"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const PrevIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M15 5l-7 7 7 7"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const NextIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M9 5l7 7-7 7"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------------- Gallery Card ---------------- */

const BridalShootTwoCard = ({ photo, index, onOpen }) => {
  const [loaded, setLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <li
      className="BridalShootTwo__item"
      style={{
        "--delay": `${(index % PAGE_SIZE) * 70}ms`,
      }}
    >
      <button
        type="button"
        className={`BridalShootTwo__card ${
          loaded ? "is-loaded" : ""
        }`}
        onClick={() => onOpen(index)}
        aria-label={`Open bridal photo: ${photo.alt}`}
      >
        {imageError ? (
          <div className="BridalShootTwo__image-error">
            Image unavailable
          </div>
        ) : (
          <img
            className="BridalShootTwo__image"
            src={photo.image}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            draggable="false"
            onLoad={() => setLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}

        <span className="BridalShootTwo__overlay">
          <span className="BridalShootTwo__tag">
            {photo.subCategory || "Bridal"}
          </span>

          <span className="BridalShootTwo__zoom">
            <ZoomIcon />
          </span>
        </span>
      </button>
    </li>
  );
};

/* ---------------- Main Component ---------------- */

const BridalShootTwo = () => {
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState(null);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const tabRefs = useRef({});
  const requestRef = useRef(null);

  /* ---------------- Fetch Photos Using Axios ---------------- */

  const fetchBridalPhotos = useCallback(async () => {
    if (requestRef.current) {
      requestRef.current.abort();
    }

    const controller = new AbortController();
    requestRef.current = controller;

    try {
      setLoading(true);
      setError("");

      const response = await API.get("/gallery", {
        params: {
          category: MAIN_CATEGORY,
        },
        signal: controller.signal,
      });

      const galleryData = getGalleryArray(response.data);

      const formattedPhotos = galleryData
        .filter(
          (item) =>
            normalizeText(item.category) ===
            normalizeText(MAIN_CATEGORY)
        )
        .map(formatGalleryPhoto)
        .filter((photo) => photo.id && photo.image);

      setPhotos(formattedPhotos);
    } catch (err) {
      if (
        err.name === "CanceledError" ||
        err.code === "ERR_CANCELED"
      ) {
        return;
      }

      console.error(
        "Bridal gallery fetch error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
          "Unable to load bridal photographs. Please try again."
      );

      setPhotos([]);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchBridalPhotos();

    return () => {
      if (requestRef.current) {
        requestRef.current.abort();
      }
    };
  }, [fetchBridalPhotos]);

  /* ---------------- Category Wise Filtering ---------------- */

  const filtered = useMemo(() => {
    if (filter === "all") {
      return photos;
    }

    const selectedSubcategory = SUBCATEGORY_MAP[filter];

    return photos.filter(
      (photo) =>
        normalizeText(photo.subCategory) ===
        normalizeText(selectedSubcategory)
    );
  }, [photos, filter]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  /* ---------------- Sliding Tab Indicator ---------------- */

  const updateIndicator = useCallback(() => {
    const element = tabRefs.current[filter];

    if (element) {
      setIndicator({
        left: element.offsetLeft,
        width: element.offsetWidth,
      });
    }
  }, [filter]);

  useLayoutEffect(() => {
    updateIndicator();

    window.addEventListener("resize", updateIndicator);

    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator);
    }

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator]);

  /* ---------------- Change Category ---------------- */

  const handleFilter = (id, event) => {
    if (id === filter) return;

    setFilter(id);
    setVisibleCount(PAGE_SIZE);
    setLightbox(null);

    event.currentTarget.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  /* ---------------- Lightbox Controls ---------------- */

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightbox((current) => {
      if (current === null || filtered.length === 0) {
        return current;
      }

      return (
        (current - 1 + filtered.length) %
        filtered.length
      );
    });
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightbox((current) => {
      if (current === null || filtered.length === 0) {
        return current;
      }

      return (current + 1) % filtered.length;
    });
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightbox !== null ? filtered[lightbox] : null;

  /* ---------------- Render ---------------- */

  return (
    <section
      className="BridalShootTwo"
      aria-labelledby="BridalShootTwo-title"
    >
      <div className="BridalShootTwo__container">
        {/* Header */}
        <header className="BridalShootTwo__header">
          <span className="BridalShootTwo__eyebrow">
            Rainbow Photogrraphy, • Bridal Gallery
          </span>

          <h2
            className="BridalShootTwo__title"
            id="BridalShootTwo-title"
          >
            Bridal Shoot Portfolio
          </h2>

          <span
            className="BridalShootTwo__divider"
            aria-hidden="true"
          />

          <p className="BridalShootTwo__subtitle">
            Explore heirloom sarees, intricate jewellery framing,
            quiet dressing-room anticipation, and luminous bridal
            portraits across Odisha.
          </p>
        </header>

        {/* Category Tabs */}
        <div
          className="BridalShootTwo__filters"
          role="tablist"
          aria-label="Filter bridal photographs"
        >
          <div className="BridalShootTwo__tabs">
            <span
              className="BridalShootTwo__indicator"
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translateX(${indicator.left}px)`,
              }}
            />

            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={filter === category.id}
                ref={(element) => {
                  tabRefs.current[category.id] = element;
                }}
                className={`BridalShootTwo__tab ${
                  filter === category.id ? "is-active" : ""
                }`}
                onClick={(event) =>
                  handleFilter(category.id, event)
                }
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="BridalShootTwo__status">
            <p>Loading bridal photographs...</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="BridalShootTwo__status BridalShootTwo__error">
            <p>{error}</p>

            <button
              type="button"
              className="BridalShootTwo__button"
              onClick={fetchBridalPhotos}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Gallery */}
        {!loading && !error && (
          <>
            <ul
              className="BridalShootTwo__grid"
              key={filter}
            >
              {visible.map((photo, index) => (
                <BridalShootTwoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onOpen={setLightbox}
                />
              ))}
            </ul>

            {/* Empty State */}
            {filtered.length === 0 && (
              <p className="BridalShootTwo__empty">
                No bridal photographs in this category yet.
              </p>
            )}

            {/* Load More */}
            {filtered.length > 0 && (
              <div className="BridalShootTwo__footer">
                <p className="BridalShootTwo__count">
                  Showing {visible.length} of {filtered.length} photos
                </p>

                {hasMore && (
                  <button
                    type="button"
                    className="BridalShootTwo__button"
                    onClick={() =>
                      setVisibleCount(
                        (count) => count + PAGE_SIZE
                      )
                    }
                  >
                    Load More
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {activePhoto && (
        <div
          className="BridalShootTwo__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Bridal photo viewer"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="BridalShootTwo__lightbox-close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <CloseIcon />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                className="BridalShootTwo__lightbox-nav BridalShootTwo__lightbox-nav--prev"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
              >
                <PrevIcon />
              </button>

              <button
                type="button"
                className="BridalShootTwo__lightbox-nav BridalShootTwo__lightbox-nav--next"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
              >
                <NextIcon />
              </button>
            </>
          )}

          <figure
            className="BridalShootTwo__lightbox-figure"
            key={activePhoto.id}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              className="BridalShootTwo__lightbox-image"
              src={activePhoto.image}
              alt={activePhoto.alt}
            />

            <figcaption className="BridalShootTwo__lightbox-caption">
              <span className="BridalShootTwo__lightbox-tag">
                {activePhoto.subCategory || "Bridal"}
              </span>

              <span className="BridalShootTwo__lightbox-counter">
                {lightbox + 1} / {filtered.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default BridalShootTwo;