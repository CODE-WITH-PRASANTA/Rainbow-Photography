import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiImage,
  FiBookOpen,
  FiUsers,
  FiClipboard,
  FiX,
  FiCamera,
  FiArrowUpRight,
  FiMessageSquare,
} from "react-icons/fi";

import "./Sidebar.css";

const menuItems = [
  {
    text: "Dashboard",
    path: "/dashboard",
    icon: FiGrid,
    description: "Overview",
  },
  {
    text: "Gallery",
    path: "/gallary",
    icon: FiImage,
    description: "Photo collection",
  },
  {
    text: "Blog",
    path: "/blog",
    icon: FiBookOpen,
    description: "Stories & articles",
  },
  {
    text: "Team Member",
    path: "/team-member",
    icon: FiUsers,
    description: "Member details",
  },
  {
    text: "Cold Lead",
    path: "/cold-lead",
    icon: FiUsers,
    description: "Potential clients",
  },
  {
    text: "Enquiry",
    path: "/enquiries",
    icon: FiClipboard,
    description: "Client requests",
  },
  {
    text: "Testimonial",
    path: "/testimonial",
    icon: FiMessageSquare,
    description: "Client feedback",
  },
];

const Sidebar = ({
  isCollapsed = false,
  isMobileOpen = false,
  onClose,
}) => {
  const handleNavClick = () => {
    if (isMobileOpen && onClose) onClose();
  };

  return (
    <aside
      className={`rp-sidebar ${
        isCollapsed ? "rp-sidebar--collapsed" : ""
      } ${isMobileOpen ? "rp-sidebar--mobile-open" : ""}`}
      aria-label="Rainbow Photogrraphy, navigation"
    >
      {/* Brand */}
      <div className="rp-brand">
        <div className="rp-brand__logo">
          <FiCamera size={22} strokeWidth={1.8} />
          <span className="rp-brand__sparkle">✦</span>
        </div>

        {(!isCollapsed || isMobileOpen) && (
          <div className="rp-brand__content">
            <h2>Rainbow</h2>
            <span className="rp-brand__subtitle">Photogrraphy,</span>
          </div>
        )}

        {isMobileOpen && (
          <button
            className="rp-close"
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <FiX size={20} />
          </button>
        )}
      </div>

      {/* Studio Card */}
      {(!isCollapsed || isMobileOpen) && (
        <div className="rp-business-card">
          <div className="rp-business-card__image">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=180&q=85"
              alt="Professional Photogrraphy, camera"
            />
          </div>

          <div className="rp-business-card__text">
            <span className="rp-eyebrow">YOUR STUDIO</span>
            <h3>Creative Workspace</h3>
            <p>Capture something beautiful.</p>
          </div>

          <span className="rp-business-card__status" />
        </div>
      )}

      {/* Section Label */}
      <div className="rp-section-heading">
        {(!isCollapsed || isMobileOpen) && (
          <>
            <span>WORKSPACE</span>
            <span className="rp-section-line" />
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="rp-nav">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.text}
              to={item.path}
              end={item.path === "/"}
              onClick={handleNavClick}
              title={isCollapsed && !isMobileOpen ? item.text : undefined}
              className={({ isActive }) =>
                `rp-nav__link ${isActive ? "rp-nav__link--active" : ""}`
              }
            >
              <span className="rp-nav__icon">
                <Icon size={18} strokeWidth={1.9} />
              </span>

              {(!isCollapsed || isMobileOpen) && (
                <>
                  <span className="rp-nav__details">
                    <span className="rp-nav__title">{item.text}</span>
                    <span className="rp-nav__description">
                      {item.description}
                    </span>
                  </span>

                  <span className="rp-nav__arrow">
                    {index === 0 ? (
                      <FiArrowUpRight size={15} />
                    ) : (
                      <span className="rp-nav__dot" />
                    )}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      {(!isCollapsed || isMobileOpen) && (
        <div className="rp-footer">
          <span className="rp-footer__symbol">✦</span>
          <span>Made for beautiful memories</span>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;