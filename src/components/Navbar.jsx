
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

import {
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  Package,
} from "lucide-react";

import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "Mobiles", path: "/category/mobiles" },
    { name: "Computers", path: "/category/computers" },
    { name: "Watches", path: "/category/watches" },
    { name: "Men's Wear", path: "/category/fashion" },
    { name: "Women's Wear", path: "/category/fashion" },
    { name: "Furniture", path: "/category/furniture" },
    { name: "Kitchen", path: "/category/kitchen" },
    { name: "Fridge", path: "/category/electronics" },
    { name: "Books", path: "/category/books" },
    { name: "Speakers", path: "/category/electronics" },
    { name: "TVs", path: "/category/electronics" },
    { name: "AC", path: "/category/electronics" },
  ];

  const { cartItems, wishlistItems } = useCart();

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalWishlistItems = wishlistItems.length;

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      return;
    }

    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchQuery("");
  };

  return (
    <header className="navbar">
      <div className="navbar-top">

        <Link to="/" className="navbar-logo">
          E-Mart<span>.</span>
        </Link>

        {/* Navbar Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <button type="submit" aria-label="Search products">
            <Search size={20} />
          </button>

          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </form>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          <Link to="/signin" className="account-button">
            <UserRound size={21} />
            <span>
              <small>Welcome</small>
              <strong>Sign In</strong>
            </span>
          </Link>

          {/* Wishlist */}
          <Link to="/wishlist" className="wishlist-nav-button">
            <Heart size={21} />
            <span>
              <small>Saved</small>
              <strong>Wishlist ({totalWishlistItems})</strong>
            </span>
          </Link>
          {/* Order History */}
          <Link to="/orders" className="orders-nav-button">
            <Package size={21} />
            <span>
              <small>Your</small>
              <strong>Orders</strong>
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="cart-button">
            <ShoppingBag size={22} />
            <span>
              <small>Your</small>
              <strong>Cart ({totalCartItems})</strong>
            </span>
          </Link>

        </div>
      </div>

      {/* Categories Navigation */}
      <nav className="category-nav">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.path}
            className="category-link"
          >
            {category.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
