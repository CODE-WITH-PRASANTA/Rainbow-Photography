import React, { useEffect, useState } from "react";
import "./HomeScoring.css";

const R2_BASE = "https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets";

/* images */
const DIVIDER_IMG = `${R2_BASE}/Devider-2.webp`;
const FLOWER_IMG = `${R2_BASE}/Flower-33.webp`;

const stats = [
  { number: 148, text: "Best wedding suppliers with quality products" },
  { number: 365, text: "We cover every day of the year for weddings" },
  { number: 271, text: "Types of ready-made and packaged dress" },
  { number: 184, text: "External collaborators will have a cool wedding" }
];

const Counter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = Math.max(Math.floor(duration / target), 10);

    const timer = setInterval(() => {
      start += Math.ceil(target / 40);
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

const HomeScoring = () => {
  return (
    <section className="HomeScoring">
      <div className="HomeScoring__container">

        {stats.map((item, i) => (
          <div className="HomeScoring__item" key={i}>

            {/* flower background */}
            <img src={FLOWER_IMG} alt="" className="HomeScoring__flower" />

            <h3 className="HomeScoring__number">
              <Counter target={item.number} />
            </h3>

            <p className="HomeScoring__text">{item.text}</p>

            {/* divider except last */}
            {i !== stats.length - 1 && (
              <img src={DIVIDER_IMG} alt="" className="HomeScoring__divider" />
            )}

          </div>
        ))}

      </div>
    </section>
  );
};

export default HomeScoring;