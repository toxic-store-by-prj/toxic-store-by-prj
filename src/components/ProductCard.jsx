import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

import "../styles/productCard.css";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  const { addToWishlist } = useContext(WishlistContext);

  return (

    <div className="product-card">

      <div className="discount-badge">

        {Math.round(
          ((product.oldPrice - product.price) /
            product.oldPrice) *
            100
        )}
        % OFF

      </div>

      <div
        className="wishlist-btn"
        onClick={() => addToWishlist(product)}
      >
        ❤️
      </div>

      <Link to={`/product/${product.id}`}>

        <img
          src={product.image}
          alt={product.name}
        />

      </Link>

      <div className="product-info">

        <p className="brand">
          {product.brand}
        </p>

        <h3>{product.name}</h3>

        <p className="rating">
          ⭐ {product.rating}
        </p>

        <div className="price-box">

          <span className="price">
            ₹{product.price}
          </span>

          <span className="old-price">
            ₹{product.oldPrice}
          </span>

        </div>

        <div className="btn-group">

          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>

          <Link
            to={`/product/${product.id}`}
            className="buy-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>

  );

}

export default ProductCard;