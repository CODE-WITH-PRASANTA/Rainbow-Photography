
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiMaximize2,
  FiShare2,
  FiRefreshCw,
} from "react-icons/fi";

import "./HomeGallerySection.css";
import API, { IMG_URL } from "../../api/axios";

const normalizeImageUrl = (image) => {
  if (!image) return "";

  const value = String(image).trim();

  if (/^(https?:|blob:|data:)/.test(value)) {
    return value;
  }

  const baseUrl = String(IMG_URL || "").replace(/\/+$/, "");
  const imagePath = value.startsWith("/") ? value : `/${value}`;

  return `${baseUrl}${imagePath}`;
};

const pad = (number) => String(number).padStart(2, "0");

const HomeGallerySection = () => {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [direction, setDirection] = useState("next");
  const [isSliding, setIsSliding] = useState(false);

  const [popupIndex, setPopupIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const closeTimerRef = useRef(null);
  const slideLockRef = useRef(false);

  // =====================================
  // FETCH GALLERY
  // =====================================

  const fetchGallery = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/gallery");
      const result = response.data;

      const galleryData = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result?.gallery)
            ? result.gallery
            : Array.isArray(result?.images)
              ? result.images
              : [];

      const formattedImages = galleryData
        .map((item, position) => ({
          id: item._id || item.id || `gallery-${position}`,
          title: item.title || `Photograph ${position + 1}`,
          category: item.category || "photogrraphy",
          image: normalizeImageUrl(
            item.image || item.imageUrl || item.url
          ),
        }))
        .filter((item) => item.image);

      setImages(formattedImages);
      setIndex(0);
    } catch (err) {
      console.error("Gallery error:", err);

      setError(
        err?.response?.data?.message ||
          "Unable to load gallery images. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();

    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [fetchGallery]);

  // =====================================
  // IMAGE HELPERS
  // =====================================

  const getImage = (position) => {
    if (!images.length) return null;

    return images[
      (position + images.length) % images.length
    ];
  };

  // =====================================
  // TRUE ONE-BY-ONE SLIDER
  // =====================================

  const navigate = (type) => {
    if (images.length < 2 || slideLockRef.current) return;

    slideLockRef.current = true;

    setDirection(type);
    setIsSliding(true);
  };

  const prev = () => navigate("prev");
  const next = () => navigate("next");

  // Called when CSS animation finishes
  const handleSlideEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (!slideLockRef.current) return;

    setIndex((current) =>
      direction === "next"
        ? (current + 1) % images.length
        : (current - 1 + images.length) % images.length
    );

    setIsSliding(false);
    slideLockRef.current = false;
  };

  // Four cards are used during animation.
  // The fourth card is the incoming photograph.

  const slideImages =
    direction === "next"
      ? [
          getImage(index - 1),
          getImage(index),
          getImage(index + 1),
          getImage(index + 2),
        ]
      : [
          getImage(index - 2),
          getImage(index - 1),
          getImage(index),
          getImage(index + 1),
        ];

  // =====================================
  // IMAGE POPUP
  // =====================================

  const openPopup = (image) => {
    const selectedIndex = images.findIndex(
      (item) => item.id === image.id
    );

    if (selectedIndex === -1) return;

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    setPopupIndex(selectedIndex);
    setIsClosing(false);
  };

  const closePopup = () => {
    if (popupIndex === null || isClosing) return;

    setIsClosing(true);

    closeTimerRef.current = setTimeout(() => {
      setPopupIndex(null);
      setIsClosing(false);
    }, 280);
  };

  const popupPrev = (event) => {
    event?.stopPropagation();

    setPopupIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  };

  const popupNext = (event) => {
    event?.stopPropagation();

    setPopupIndex((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  };

  // =====================================
  // KEYBOARD AND SCROLL LOCK
  // =====================================

  useEffect(() => {
    if (popupIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePopup();

      if (event.key === "ArrowLeft") popupPrev();

      if (event.key === "ArrowRight") popupNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [popupIndex, images.length, isClosing]);

  // =====================================
  // SHARE IMAGE
  // =====================================

  const shareImage = async () => {
    if (popupIndex === null || !images[popupIndex]) return;

    const selectedImage = images[popupIndex];

    try {
      if (navigator.share) {
        await navigator.share({
          title: selectedImage.title,
          text: `View this photograph from Rainbow photogrraphy: ${selectedImage.title}`,
          url: selectedImage.image,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(selectedImage.image);
        window.alert("Image link copied to clipboard.");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Share error:", err);
      }
    }
  };

  // =====================================
  // FULLSCREEN
  // =====================================

  const toggleImageFullscreen = async () => {
    const imageElement = document.querySelector(
      ".gallerySlider__popupImg"
    );

    if (!imageElement) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await imageElement.requestFullscreen();
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  // =====================================
  // GALLERY CARD
  // =====================================

  const renderCard = (image, position, slot) => {
    if (!image) return null;

    return (
      <div
        className={`gallerySlider__slide gallerySlider__slide--${position}`}
        key={`${slot}-${image.id}`}
      >
        <button
          type="button"
          className="gallerySlider__imageButton"
          onClick={() => openPopup(image)}
          aria-label={`View ${image.title}`}
          tabIndex={isSliding ? -1 : 0}
        >
          <span className="gallerySlider__frame">

            <img
              src={image.image}
              className="gallerySlider__img"
              alt={image.title}
              loading={slot === 1 || slot === 2 ? "eager" : "lazy"}
              decoding="async"
            />

            <span className="gallerySlider__shade" />

            <span className="gallerySlider__meta">
              <small>{image.category}</small>
              <strong>{image.title}</strong>
            </span>

            <span className="gallerySlider__zoom">
              <FiMaximize2 />
            </span>

          </span>
        </button>
      </div>
    );
  };

  // =====================================
  // POPUP
  // =====================================

  const popup =
    popupIndex !== null && images[popupIndex] ? (
      <div
        className={`gallerySlider__popup ${
          isClosing ? "gallerySlider__popup--closing" : ""
        }`}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePopup();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Gallery image preview"
      >

        <div className="gallerySlider__popupCounter">
          <span>{pad(popupIndex + 1)}</span>
          <i />
          <span>{pad(images.length)}</span>
        </div>

        <div className="gallerySlider__popupActionsBar">

          <button
            type="button"
            className="gallerySlider__popupIcon"
            onClick={toggleImageFullscreen}
            aria-label="Fullscreen"
          >
            <FiMaximize2 />
          </button>

          <button
            type="button"
            className="gallerySlider__popupIcon"
            onClick={shareImage}
            aria-label="Share"
          >
            <FiShare2 />
          </button>

          <button
            type="button"
            className="gallerySlider__popupIcon gallerySlider__closeButton"
            onClick={closePopup}
            aria-label="Close"
          >
            <FiX />
          </button>

        </div>

        <button
          type="button"
          className="gallerySlider__popupNav gallerySlider__popupNav--prev"
          onClick={popupPrev}
          disabled={images.length < 2}
          aria-label="Previous photograph"
        >
          <FiChevronLeft />
        </button>

        <div className="gallerySlider__popupInner">

          <div className="gallerySlider__popupFrame">

            <img
              key={images[popupIndex].id}
              src={images[popupIndex].image}
              className="gallerySlider__popupImg"
              alt={images[popupIndex].title}
            />

          </div>

          <div className="gallerySlider__popupCaption">
            <small>{images[popupIndex].category}</small>
            <p>{images[popupIndex].title}</p>
          </div>

        </div>

        <button
          type="button"
          className="gallerySlider__popupNav gallerySlider__popupNav--next"
          onClick={popupNext}
          disabled={images.length < 2}
          aria-label="Next photograph"
        >
          <FiChevronRight />
        </button>

      </div>
    ) : null;

  // =====================================
  // MAIN RENDER
  // =====================================

  return (
    <section className="gallerySlider" id="gallery">

      <header className="gallerySlider__header">

        <span className="gallerySlider__eyebrow">
          CAPTURING BEAUTIFUL MOMENTS
        </span>

        <h2 className="gallerySlider__title">
          Our Premium <span>Gallery</span>
        </h2>

        <div className="gallerySlider__ornament">
          <span />

          <svg viewBox="0 0 40 24" fill="none">
            <path
              d="M20 19C16 15 3 10 5 5C7 0 14 5 20 12C26 5 33 0 35 5C37 10 24 15 20 19Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="20" cy="12" r="1.6" fill="currentColor" />
          </svg>

          <span />
        </div>

        <p className="gallerySlider__subtitle">
          Every frame tells a story. Explore the love, emotions
          and unforgettable celebrations.
        </p>

      </header>

      {loading && (
        <div className="gallerySlider__status">
          <span className="gallerySlider__loader" />
          <p>Loading our beautiful photographs...</p>
        </div>
      )}

      {!loading && error && (
        <div className="gallerySlider__status gallerySlider__error">
          <p>{error}</p>

          <button
            type="button"
            className="gallerySlider__retry"
            onClick={fetchGallery}
          >
            <FiRefreshCw />
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && images.length === 0 && (
        <div className="gallerySlider__status">
          <p>No showcase photographs available yet.</p>
        </div>
      )}

      {!loading && !error && images.length > 0 && (

        <>

          <div className="gallerySlider__viewport">

            <div
              className={`gallerySlider__track ${
                isSliding
                  ? `gallerySlider__track--${direction}`
                  : ""
              }`}
              onAnimationEnd={handleSlideEnd}
            >

              {slideImages.map((image, slot) => {
                const position =
                  slot === 1 || slot === 2
                    ? slot === 1 ? "side" : "center"
                    : "side";

                return renderCard(image, position, slot);
              })}

            </div>

          </div>

          {/* Controls */}

          <div className="gallerySlider__controls">

            <button
              type="button"
              onClick={prev}
              className="gallerySlider__arrow"
              disabled={images.length < 2 || isSliding}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </button>

            <div
              className="gallerySlider__progress"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={images.length}
              aria-valuenow={index + 1}
            >
              <div
                className="gallerySlider__progressFill"
                style={{
                  width: `${((index + 1) / images.length) * 100}%`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={next}
              className="gallerySlider__arrow"
              disabled={images.length < 2 || isSliding}
              aria-label="Next image"
            >
              <FiChevronRight />
            </button>

          </div>

          <div className="gallerySlider__count">
            {pad(index + 1)}
            <span>/</span>
            {pad(images.length)}
          </div>

        </>
      )}

      {popup && typeof document !== "undefined"
        ? createPortal(popup, document.body)
        : null}

    </section>
  );
};

export default HomeGallerySection;
