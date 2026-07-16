import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "../styles/heroSlider.css";

const banners = [
  {
  image:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1600&auto=format&fit=crop",
  title: "Premium Men's Fashion",
  subtitle: "Shirts • T-Shirts • Jeans",
  link: "/category/shirts",
},

  {
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1600&auto=format&fit=crop",
    title: "Exclusive Collections",
    subtitle: "New Trend • Premium Quality",
    link: "/category/jeans",
  },

  {
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1600&auto=format&fit=crop",
    title: "TOXIC STORE BY PRJ",
    subtitle: "Style Beyond Fashion",
    link: "/category/shoes",
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-slider">
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`slide ${index === current ? "active" : ""}`}
        >
          <img src={banner.image} alt={banner.title} />

          <div className="hero-content">
            <h1>{banner.title}</h1>

            <p>{banner.subtitle}</p>

            <Link to={banner.link}>
              <button>Shop Now</button>
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}

export default HeroSlider;