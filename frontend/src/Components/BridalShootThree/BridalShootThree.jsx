import React, { useEffect, useRef, useState } from 'react';
import './BridalShootThree.css';

/* Background image: src/assets/packagebg.webp
   Adjust the path if your component lives in a different folder. */
import packageBg from '../../assets/packagebg.webp';

const BRAND = 'Rainbow Photogrraphy,';
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // <-- put your WhatsApp number here (country code + number, no + or spaces)
const CONTACT_LINK = '/contact'; // <-- your contact page route

const bookLink = (packageName) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ${BRAND}, I would like to enquire about ${packageName}.`
  )}`;

/* ---------- Data ---------- */

const BRIDAL_PACKAGES = [
  {
    id: 'b1',
    days: 'Half Day',
    place: 'Getting Ready & Portraits',
    price: '₹18,000',
    note: 'Ideal for morning bridal prep',
  },
  {
    id: 'b2',
    days: '1 Day',
    place: 'Charampa & Bhadrak',
    price: '₹30,000',
    note: 'Full bridal coverage & reels',
  },
  {
    id: 'b3',
    days: '2 Days',
    place: 'Inside Odisha',
    price: '₹52,000',
    note: 'Save ₹8,000 • Bridal + Ceremonies',
    badge: 'Best Value',
  },
  {
    id: 'b4',
    days: '2 Days',
    place: 'Destination / Outside Odisha',
    price: '₹80,000',
    note: 'Save ₹15,000 • Multi-look editorial',
    badge: 'Best Value',
  },
];

const BRIDAL_OUTPUTS = [
  '1 cinematic bridal highlight film (up to 3 minutes)',
  '2–3 editorial bridal & lehenga reels',
  'Edited high-resolution bridal softcopy gallery',
];

const BRIDAL_CHIPS = [
  'Bridal Portraits',
  'Jewellery Details',
  'Candid Veil Shots',
  'Indoor & Outdoor Looks',
];

const CUSTOM_BRIDAL = {
  name: 'Royal Bridal Portrait Session',
  text: 'Planning a standalone bridal lookbook, heirloom saree shoot, or intimate family-side coverage? Share your outfit count and venue and we will tailor the crew.',
  price: 'On Request',
};

const HIGHLIGHTS = [
  {
    id: 'h1',
    title: '6200+ Shoots',
    text: 'Experience that understands every bridal expression.',
  },
  {
    id: 'h2',
    title: 'Fair Pricing',
    text: 'Editorial bridal frames without hidden add-ons.',
  },
  {
    id: 'h3',
    title: '1 Year Storage',
    text: 'Your bridal gallery stays protected in our cloud.',
  },
];

/* ---------- Helpers ---------- */

const OBSERVER_OPTIONS = { threshold: 0.15, rootMargin: '0px 0px -6% 0px' };

const useInView = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, OBSERVER_OPTIONS);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
};

const Reveal = ({ as: Tag = 'div', className = '', delay = 0, children }) => {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`BridalShootThree__reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" aria-hidden="true">
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SectionHead = ({ kicker, title, text }) => (
  <Reveal className="BridalShootThree__section-head">
    <span className="BridalShootThree__kicker">{kicker}</span>
    <h3 className="BridalShootThree__section-title">{title}</h3>
    {text && <p className="BridalShootThree__section-text">{text}</p>}
  </Reveal>
);

const CheckList = ({ items }) => (
  <ul className="BridalShootThree__list">
    {items.map((item) => (
      <li key={item} className="BridalShootThree__list-item">
        <span className="BridalShootThree__check">
          <CheckIcon />
        </span>
        <span className="BridalShootThree__list-text">{item}</span>
      </li>
    ))}
  </ul>
);

/* ---------- Main component ---------- */

const BridalShootThree = () => {
  return (
    <section
      className="BridalShootThree"
      style={{ '--package-bg': `url(${packageBg})` }}
      aria-labelledby="BridalShootThree-title"
    >
      <div className="BridalShootThree__background" aria-hidden="true" />

      <div className="BridalShootThree__container">
        {/* Header */}
        <header className="BridalShootThree__header">
          <span className="BridalShootThree__eyebrow">{BRAND}</span>
          <h2 className="BridalShootThree__title" id="BridalShootThree-title">
            Bridal Shoot{' '}
            <span className="BridalShootThree__title-accent">Packages</span>
          </h2>
          <span className="BridalShootThree__divider" aria-hidden="true" />
          <p className="BridalShootThree__subtitle">
            Every glance, veil fold, and quiet breath before you walk down the
            mandap matters. {BRAND} crafts timeless bridal portraits and films
            across Odisha.
          </p>
        </header>

        {/* Bridal Coverage */}
        <SectionHead
          kicker="Bridal Coverage"
          title="Signature Bridal Sessions"
          text="Choose your shoot duration and location. Lighting, posing guidance, and edits are handled end to end."
        />

        <Reveal className="BridalShootThree__pre">
          <div className="BridalShootThree__pre-prices">
            {BRIDAL_PACKAGES.map((item) => (
              <div
                key={item.id}
                className={`BridalShootThree__tile ${item.badge ? 'is-best' : ''}`}
              >
                {item.badge && (
                  <span className="BridalShootThree__tile-badge">{item.badge}</span>
                )}
                <span className="BridalShootThree__tile-days">{item.days}</span>
                <span className="BridalShootThree__tile-place">{item.place}</span>
                <span className="BridalShootThree__tile-price">{item.price}</span>
                <span className="BridalShootThree__tile-note">{item.note}</span>
              </div>
            ))}
          </div>

          <div className="BridalShootThree__pre-info">
            <h4 className="BridalShootThree__block-title">What You Get</h4>
            <CheckList items={BRIDAL_OUTPUTS} />

            <ul className="BridalShootThree__chips">
              {BRIDAL_CHIPS.map((chip) => (
                <li key={chip} className="BridalShootThree__chip">
                  {chip}
                </li>
              ))}
            </ul>

            <a
              className="BridalShootThree__button BridalShootThree__button--solid"
              href={bookLink('Bridal Shoot Package')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Bridal Shoot
            </a>
          </div>
        </Reveal>

        {/* Standalone Bridal Session */}
        <SectionHead
          kicker="Editorial Add-On"
          title="Dedicated Bridal Lookbook"
          text="Calm, unhurried portraits designed around your makeup, attire, and mood."
        />

        <Reveal className="BridalShootThree__post">
          <div className="BridalShootThree__post-body">
            <h4 className="BridalShootThree__post-title">{CUSTOM_BRIDAL.name}</h4>
            <p className="BridalShootThree__post-text">{CUSTOM_BRIDAL.text}</p>
          </div>
          <div className="BridalShootThree__post-side">
            <span className="BridalShootThree__post-price">{CUSTOM_BRIDAL.price}</span>
            <a
              className="BridalShootThree__button BridalShootThree__button--outline"
              href={bookLink(CUSTOM_BRIDAL.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire Now
            </a>
          </div>
        </Reveal>

        {/* About */}
        <SectionHead
          kicker="Why Us"
          title={`Why Brides Choose ${BRAND}`}
          text={`${BRAND} pairs editorial lighting with warm, unobtrusive direction. Across 6200+ shoots, we have helped brides feel confident in front of the camera while keeping cloud delivery reliable for at least one full year.`}
        />

        <ul className="BridalShootThree__highlights">
          {HIGHLIGHTS.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              className="BridalShootThree__highlight"
              delay={index * 120}
            >
              <span className="BridalShootThree__highlight-title">{item.title}</span>
              <span className="BridalShootThree__highlight-text">{item.text}</span>
            </Reveal>
          ))}
        </ul>

        {/* Customize */}
        <Reveal className="BridalShootThree__custom">
          <h3 className="BridalShootThree__custom-title">Customize Your Bridal Shoot</h3>
          <p className="BridalShootThree__custom-text">
            Need an extra cinematographer, drone coverage, or a specific bridal
            album finish? Tell us your dates and preferences and we will build a
            custom quote.
          </p>
          <a
            className="BridalShootThree__button BridalShootThree__button--outline"
            href={CONTACT_LINK}
          >
            Contact Us
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default BridalShootThree;