
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";

import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

import "../styles/wishlist.css";

const Wishlist = () => {
  const { wishlistItems, toggleWishlist } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <section className="empty-wishlist">
        <Heart size={55} />
        <h2>Your Wishlist Is Empty</h2>
        <p>Save products you like to find them here later.</p>

        <Link to="/" className="wishlist-home-button">
          Explore Products
        </Link>
      </section>
    );
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <p className="section-label">YOUR SAVED ITEMS</p>
        <h1>My Wishlist</h1>
        <p>{wishlistItems.length} Products Saved</p>
      </div>

      <div className="products-grid">
        {wishlistItems.map((product) => (
          <div className="wishlist-product" key={product.id}>
            <button
              className="wishlist-remove-button"
              onClick={() => toggleWishlist(product)}
              aria-label="Remove from wishlist"
            >
              <Trash2 size={17} />
            </button>

            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Wishlist;
