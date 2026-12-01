import React, { useEffect, useRef, useState } from 'react';
import './AdvertisePackage.css';

/* Background image: src/assets/packagebg.webp
   Adjust the path if your component lives in a different folder. */
import packageBg from '../../assets/packagebg.webp';

const BRAND = 'rainbow photogrraphy';
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // <-- put your WhatsApp number here (country code + number, no + or spaces)
const CONTACT_LINK = '/contact'; // <-- your contact page route

const bookLink = (packageName) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ${BRAND}, I would like to book the ${packageName}.`
  )}`;

/* ---------- Icons ---------- */

const iconProps = {
  viewBox: '0 0 24 24',
  width: 26,
  height: 26,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const CameraIcon = () => (
  <svg {...iconProps}>
    <path d="M3 8a2 2 0 0 1 2-2h2.5l1.5-2h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
    <circle cx="12" cy="13" r="3.6" />
  </svg>
);

const HeartIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9Z" />
  </svg>
);

const SparkleIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7L12 3Z" />
  </svg>
);

const FamilyIcon = () => (
  <svg {...iconProps}>
    <circle cx="8" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M2.5 20c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5" />
    <path d="M14.5 15.2c3-.6 7 .8 7 4.8" />
  </svg>
);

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

/* ---------- Data ---------- */

const PACKAGE = {
  name: 'Reception Shoot',
  tagline:
    'Grand couple entries, regal stage portraits and glamorous evening celebrations framed forever.',
  price: '\u20B940,000',
  priceNote: 'Complete reception coverage',
  moments: [
    'Grand Couple Entry',
    'Stage Portraits',
    'Family & Guests',
    'Dance & Toasts',
    'Candid Moments',
  ],
  outputs: [
    'Edited softcopy photos (all key reception moments)',
    'Cinematic reception highlight reel for Instagram',
    'Rich, evening-lit colour grading & skin retouching',
    'Private cloud gallery with 1 year free storage',
  ],
};

const BENEFITS = [
  {
    id: 'b1',
    icon: <SparkleIcon />,
    title: 'Low-Light Mastery',
    text: 'Balanced studio-grade lighting that makes stage decor, outfits and sparkle shine.',
  },
  {
    id: 'b2',
    icon: <HeartIcon />,
    title: 'Candid Storytelling',
    text: 'Heartfelt hugs, laughter with friends and unscripted dance floor energy captured naturally.',
  },
  {
    id: 'b3',
    icon: <FamilyIcon />,
    title: 'Effortless Guest Flow',
    text: 'Quick, well-directed stage portraits so you enjoy your evening without long queues.',
  },
  {
    id: 'b4',
    icon: <CameraIcon />,
    title: 'Cinematic Reels & Film',
    text: 'Dynamic highlight reels crafted to relive your grand entrance and celebrations.',
  },
];

const STEPS = [
  {
    id: 'st1',
    title: 'Share Reception Details',
    text: 'Tell us your reception date, venue, stage setup and evening schedule.',
  },
  {
    id: 'st2',
    title: 'Celebrate Your Evening',
    text: 'Enjoy your grand entry, stage greetings and dance floor while we cover every angle.',
  },
  {
    id: 'st3',
    title: 'Relive the Night',
    text: 'Receive your edited reception gallery and highlight reel in your private cloud link.',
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
      className={`AdvertisePackage__reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

const SectionHead = ({ kicker, title, text }) => (
  <Reveal className="AdvertisePackage__section-head">
    <span className="AdvertisePackage__kicker">{kicker}</span>
    <h3 className="AdvertisePackage__section-title">{title}</h3>
    {text && <p className="AdvertisePackage__section-text">{text}</p>}
  </Reveal>
);

const CheckList = ({ items }) => (
  <ul className="AdvertisePackage__list">
    {items.map((item) => (
      <li key={item} className="AdvertisePackage__list-item">
        <span className="AdvertisePackage__check">
          <CheckIcon />
        </span>
        <span className="AdvertisePackage__list-text">{item}</span>
      </li>
    ))}
  </ul>
);

/* ---------- Main component ---------- */

const AdvertisePackage = () => {
  return (
    <section
      className="AdvertisePackage"
      style={{ '--package-bg': `url(${packageBg})` }}
      aria-labelledby="AdvertisePackage-title"
    >
      <div className="AdvertisePackage__background" aria-hidden="true" />

      <div className="AdvertisePackage__container">
        {/* Header */}
        <header className="AdvertisePackage__header">
          <span className="AdvertisePackage__eyebrow">{BRAND}</span>
          <h2 className="AdvertisePackage__title" id="AdvertisePackage-title">
            Wedding Reception{' '}
            <span className="AdvertisePackage__title-accent">Package</span>
          </h2>
          <span className="AdvertisePackage__divider" aria-hidden="true" />
          <p className="AdvertisePackage__subtitle">
            Your reception is a night of glamour, music and togetherness.{' '}
            {BRAND} captures your grand entrance, regal couple portraits and
            joyful family moments in timeless frames.
          </p>
        </header>

        {/* Package card */}
        <Reveal className="AdvertisePackage__wrap">
          <article className="AdvertisePackage__card">
            <span className="AdvertisePackage__badge">Evening Special</span>

            <div className="AdvertisePackage__card-left">
              <h3 className="AdvertisePackage__card-title">{PACKAGE.name}</h3>
              <p className="AdvertisePackage__card-tagline">{PACKAGE.tagline}</p>

              <div className="AdvertisePackage__price">
                <span className="AdvertisePackage__price-amount">{PACKAGE.price}</span>
                <span className="AdvertisePackage__price-note">{PACKAGE.priceNote}</span>
              </div>

              <div className="AdvertisePackage__block">
                <h4 className="AdvertisePackage__block-title">Moments Covered</h4>
                <ul className="AdvertisePackage__chips">
                  {PACKAGE.moments.map((moment) => (
                    <li key={moment} className="AdvertisePackage__chip">
                      {moment}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="AdvertisePackage__card-right">
              <div className="AdvertisePackage__block AdvertisePackage__block--grow">
                <h4 className="AdvertisePackage__block-title">What You Get</h4>
                <CheckList items={PACKAGE.outputs} />
              </div>

              <a
                className="AdvertisePackage__button AdvertisePackage__button--solid"
                href={bookLink(PACKAGE.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Now
              </a>
            </div>
          </article>
        </Reveal>

        {/* Benefits */}
        <SectionHead
          kicker="Our Promise"
          title="Crafted for Glamorous Evenings"
          text={`Why couples trust ${BRAND} to capture their wedding reception.`}
        />

        <ul className="AdvertisePackage__care">
          {BENEFITS.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              className="AdvertisePackage__care-item"
              delay={index * 110}
            >
              <span className="AdvertisePackage__care-icon">{item.icon}</span>
              <span className="AdvertisePackage__care-title">{item.title}</span>
              <span className="AdvertisePackage__care-text">{item.text}</span>
            </Reveal>
          ))}
        </ul>

        {/* Steps */}
        <SectionHead
          kicker="How It Works"
          title="Simple & Stress Free"
          text="Three easy steps so you can enjoy every moment with your guests."
        />

        <ol className="AdvertisePackage__steps">
          {STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.id}
              className="AdvertisePackage__step"
              delay={index * 120}
            >
              <span className="AdvertisePackage__step-number">{index + 1}</span>
              <span className="AdvertisePackage__step-title">{step.title}</span>
              <span className="AdvertisePackage__step-text">{step.text}</span>
            </Reveal>
          ))}
        </ol>

        {/* Customize */}
        <Reveal className="AdvertisePackage__custom">
          <h3 className="AdvertisePackage__custom-title">Customize Your Package</h3>
          <p className="AdvertisePackage__custom-text">
            Planning a multi-camera cinematic reception film, drone coverage, or a
            handcrafted luxury album? Tell us your reception plans and we will
            craft a custom package for your celebration.
          </p>
          <a
            className="AdvertisePackage__button AdvertisePackage__button--outline"
            href={CONTACT_LINK}
          >
            Contact Us
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default AdvertisePackage;