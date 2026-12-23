
import { Link } from "react-router-dom";
import { ShoppingBag, Star, Heart } from "lucide-react";

import "../styles/product.css";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  const wishlisted = isWishlisted(product.id);

  return (
    <article className="product-card">
      <div className="product-image-container">
        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <button
          className={`wishlist-button ${wishlisted ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
        >
          <Heart
            size={19}
            fill={wishlisted ? "currentColor" : "none"}
          />
        </button>

        <Link
          to={`/product/${product.slug}`}
          className="product-details-link"
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
        </Link>
      </div>

      <div className="product-details">
        <p className="product-brand">{product.brand}</p>

        <Link
          to={`/product/${product.slug}`}
          className="product-details-link"
        >
          <h3 className="product-name">{product.name}</h3>
        </Link>

        <div className="product-rating">
          <Star size={14} fill="currentColor" />
          <span>{product.rating}</span>
          <span className="product-reviews">
            ({product.reviews} reviews)
          </span>
        </div>

        <div className="product-price">
          <strong>
            ₹{product.price.toLocaleString("en-IN")}
          </strong>

          <del>
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </del>

          <span className="product-discount">
            {discount}% OFF
          </span>
        </div>

        <button
          className="add-to-cart-button"
          onClick={() => addToCart(product)}
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
