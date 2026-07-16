import { Link } from "react-router-dom";
import "../styles/categorySection.css";

const categories = [
  {
    name: "Shirts",
    image: "/products/shirt-banner.jpg",
    link: "shirts",
  },
  {
    name: "T-Shirts",
    image: "/products/tshirt-banner.jpg",
    link: "tshirts",
  },
  {
    name: "Jeans",
    image: "/products/jeans-banner.jpg",
    link: "jeans",
  },
  {
    name: "Baggy",
    image: "/products/baggy-banner.jpg",
    link: "baggy",
  },
  {
    name: "Jorts",
    image: "/products/jorts-banner.jpg",
    link: "jorts",
  },
  {
    name: "Shoes",
    image: "/products/shoes-banner.jpg",
    link: "shoes",
  },
];

function CategorySection() {
  return (
    <section className="category-section">

      {categories.map((item) => (

        <Link
          key={item.link}
          to={`/category/${item.link}`}
          className="category-card"
        >

          <img
            src={item.image}
            alt={item.name}
          />

          <div className="category-overlay">

            <h2>{item.name}</h2>

            <button>
              View Collection
            </button>

          </div>

        </Link>

      ))}

    </section>
  );
}

export default CategorySection;