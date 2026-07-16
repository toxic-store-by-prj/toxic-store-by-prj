import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaBoxOpen,
  FaUser,
} from "react-icons/fa";

import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (e) => {
    e.preventDefault();

    const keyword = search.trim().toLowerCase();

    if (keyword) {
      navigate(`/category/${keyword}`);
      setSearch("");
    }
  };

  return (
    <nav className="navbar">

      {/* =========================
          LOGO
      ========================= */}

      <div className="logo">
        <Link to="/">
          <h2>TOXIC STORE BY PRJ</h2>
        </Link>
      </div>

      {/* =========================
          SEARCH
      ========================= */}

      <form
        className="search-box"
        onSubmit={handleSearch}
      >
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search Shirts, T-Shirts, Jeans..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </form>

      {/* =========================
          MENU
      ========================= */}

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/category/all">
            Shop
          </Link>
        </li>

        <li>
          <Link to="/category/all">
            Collections
          </Link>
        </li>

      </ul>

      {/* =========================
          ICONS
      ========================= */}

      <div className="nav-icons">

        <Link
          to="/wishlist"
          className="icon"
        >
          <FaHeart />
          <span>0</span>
        </Link>

        <Link
          to="/cart"
          className="icon"
        >
          <FaShoppingCart />
          <span>0</span>
        </Link>

        <Link
          to="/category/all"
          className="icon"
          title="Products"
        >
          <FaBoxOpen />
        </Link>

        <Link
          to="/admin-login"
          className="admin-btn"
        >
          Admin
        </Link>

        <Link
          to="/login"
          className="login-btn"
        >
          <FaUser />
          <span>Login</span>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;