import React, { useEffect, useState, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const LOGO_IMG =
  "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/LOGO2-removebg-preview.webp";

const serviceItems = [
  { name: "Bridal Photoshoot", path: "/service/bridal" },
  { name: "Pre-wedding & Post wedding Shoot", path: "/service/wedding" },
  { name: "Engagement Shoot", path: "/service/maternity" },
  { name: "Wedding Shoot", path: "/service/birthday" },
  { name: "Haldi & Mehendi", path: "/service/baby-shoot" },
  { name: "Reception", path: "/service/advertise" },
];

const navItems = [
  { name: "Home", path: "/", end: true },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Show Case", path: "/showcase" },
  { name: "Pricing", path: "/pricing" },
  {
    name: "Service",
    path: "/service",
    isDropdown: true,
    children: serviceItems,
  },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();

  const isServiceActive =
    serviceItems.some((item) => location.pathname === item.path) ||
    location.pathname === "/service";

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDesktopDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll and handle Escape key
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        setDesktopDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  // Close menus when route changes
  useEffect(() => {
    closeMobileMenu();
    setDesktopDropdownOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="rp-navbar">
        <nav className="rp-nav-container" aria-label="Main navigation">

          {/* LOGO */}
          <NavLink
            to="/"
            className="rp-logo"
            aria-label="Rainbow Photogrraphy, home"
            onClick={closeMobileMenu}
          >
            <img src={LOGO_IMG} alt="Rainbow Photogrraphy," />
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <ul className="rp-nav-menu">
            {navItems.map((item) => {
              if (item.isDropdown) {
                return (
                  <li
                    className={`rp-nav-item rp-dropdown-container ${
                      desktopDropdownOpen ? "open" : ""
                    }`}
                    key={item.name}
                    ref={dropdownRef}
                    onMouseEnter={() => setDesktopDropdownOpen(true)}
                    onMouseLeave={() => setDesktopDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`rp-nav-link rp-dropdown-trigger ${
                        isServiceActive ? "active" : ""
                      }`}
                      aria-haspopup="true"
                      aria-expanded={desktopDropdownOpen}
                      onClick={() =>
                        setDesktopDropdownOpen(!desktopDropdownOpen)
                      }
                    >
                      <span>{item.name}</span>

                      <svg
                        className="rp-dropdown-chevron"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {/* DESKTOP DROPDOWN */}
                    <div className="rp-dropdown-menu">
                      <div className="rp-dropdown-inner">
                        {item.children.map((subItem) => (
                          <NavLink
                            key={subItem.path}
                            to={subItem.path}
                            className={({ isActive }) =>
                              `rp-dropdown-link ${
                                isActive ? "active" : ""
                              }`
                            }
                            onClick={() =>
                              setDesktopDropdownOpen(false)
                            }
                          >
                            <span className="rp-dropdown-bullet" />
                            <span className="rp-dropdown-text">
                              {subItem.name}
                            </span>
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li className="rp-nav-item" key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.end}
                    className={({ isActive }) =>
                      `rp-nav-link ${isActive ? "active" : ""}`
                    }
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className={`rp-menu-toggle ${
              mobileOpen ? "is-open" : ""
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={
              mobileOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={mobileOpen}
            aria-controls="rp-mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}

      <button
        type="button"
        className={`rp-nav-overlay ${
          mobileOpen ? "visible" : ""
        }`}
        onClick={closeMobileMenu}
        aria-label="Close navigation menu"
        tabIndex={mobileOpen ? 0 : -1}
        aria-hidden={!mobileOpen}
      />

      {/* ================= MOBILE SIDEBAR ================= */}

      <aside
        id="rp-mobile-navigation"
        className={`rp-mobile-menu ${
          mobileOpen ? "is-open" : ""
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        {/* MOBILE HEADER */}
        <div className="rp-mobile-header">
          <NavLink
            to="/"
            onClick={closeMobileMenu}
            className="rp-mobile-logo"
          >
            <img src={LOGO_IMG} alt="Rainbow Photogrraphy," />
          </NavLink>

          <button
            type="button"
            className="rp-mobile-close"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>

        <p className="rp-mobile-caption">
          CAPTURE YOUR MOMENTS
        </p>

        {/* MOBILE LINKS */}
        <ul className="rp-mobile-links">
          {navItems.map((item, index) => {
            const formattedIndex = String(index + 1).padStart(2, "0");

            if (item.isDropdown) {
              return (
                <li
                  key={item.name}
                  className="rp-mobile-accordion-item"
                >
                  <button
                    type="button"
                    className={`rp-mobile-link rp-mobile-accordion-btn ${
                      isServiceActive ? "active" : ""
                    } ${mobileServicesOpen ? "expanded" : ""}`}
                    onClick={() =>
                      setMobileServicesOpen(!mobileServicesOpen)
                    }
                    aria-expanded={mobileServicesOpen}
                  >
                    <span className="rp-mobile-number">
                      {formattedIndex}
                    </span>

                    <span>{item.name}</span>

                    <span
                      className={`rp-mobile-arrow rp-accordion-icon ${
                        mobileServicesOpen ? "rotate" : ""
                      }`}
                      aria-hidden="true"
                    >
                      ▾
                    </span>
                  </button>

                  {/* MOBILE SERVICE ACCORDION */}
                  <div
                    className={`rp-mobile-sublist-wrapper ${
                      mobileServicesOpen ? "open" : ""
                    }`}
                  >
                    <ul className="rp-mobile-sublist">
                      {item.children.map((subItem) => (
                        <li key={subItem.path}>
                          <NavLink
                            to={subItem.path}
                            onClick={closeMobileMenu}
                            className={({ isActive }) =>
                              `rp-mobile-sublink ${
                                isActive ? "active" : ""
                              }`
                            }
                          >
                            <span className="rp-sublink-bullet">
                              ✦
                            </span>

                            <span>{subItem.name}</span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            }

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `rp-mobile-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <span className="rp-mobile-number">
                    {formattedIndex}
                  </span>

                  <span>{item.name}</span>

                  <span
                    className="rp-mobile-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* MOBILE FOOTER */}
        <div className="rp-mobile-footer">
          <span className="rp-footer-line" />

          <p>Every picture tells a story.</p>

          <span>Rainbow Photogrraphy,</span>
        </div>
      </aside>
    </>
  );
};

export default Navbar;