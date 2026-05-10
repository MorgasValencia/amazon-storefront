import { useState, useEffect } from "react";

const banners = [
  {
    id: 1,
    image: "https://m.media-amazon.com/images/I/61VSVHhJJEL._SX1500_.jpg",
  },
  {
    id: 2,
    image: "https://m.media-amazon.com/images/I/61ff0WN94qL._SX3000_.jpg",
  },
  {
    id: 3,
    image: "https://m.media-amazon.com/images/I/71KOWlHgg-L._SX3000_.jpg",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  const next = () => setCurrent((prev) => (prev + 1) % banners.length);

  return (
    <div className="hero">
      {/* LEFT ARROW */}
      <button className="hero-arrow left" onClick={prev}>
        ‹
      </button>

      {/* BANNER IMAGE */}
      <img
        src={banners[current].image}
        alt="Amazon Banner"
        className="hero-image"
      />

      {/* RIGHT ARROW */}
      <button className="hero-arrow right" onClick={next}>
        ›
      </button>
    </div>
  );
}

export default Hero;
