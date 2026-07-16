import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Package,
} from "lucide-react";
import { useContext } from "react";

import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

import "../styles/header.css";

function Header() {
  const { wishlist = [] } = useContext(WishlistContext);
  const { cart = [] } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) => total + (item.qty || 1),
    0
  );

  return (
    <header className="header">
      <Link to="/" className="logo">
        TOXIC <span>STORE</span> BY PRJ
      </Link>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Shirts, T-Shirts, Jeans..."
        />

        <button type="button">
          <Search size={20} />
        </button>
      </div>

      <div className="header-icons">
        <Link to="/track-order" className="icon">
          <Package size={22} />
        </Link>

        <Link to="/wishlist" className="icon">
          <Heart size={22} />
          <span>{wishlist.length}</span>
        </Link>

        <Link to="/cart" className="icon">
          <ShoppingCart size={22} />
          <span>{cartCount}</span>
        </Link>

        <Link to="/login" className="icon">
          <User size={22} />
        </Link>

        <Link to="/admin" className="admin-link">
          Admin
        </Link>
      </div>
    </header>
  );
}

export default Header;