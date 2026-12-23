
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ShoppingBag,
  Star,
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  Check,
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/CartContext";

import "../styles/product-details.css";

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return (
      <section className="product-not-found">
        <h2>Product Not Found</h2>

        <p>The product you're looking for doesn't exist.</p>

        <Link to="/" className="back-home-link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </section>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setAddedToCart(true);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    navigate("/cart");
  };

  const handleQuantityChange = (action) => {
    setQuantity((previousQuantity) => {
      if (action === "increase") {
        return previousQuantity + 1;
      }

      return Math.max(1, previousQuantity - 1);
    });
  };

  return (
    <section className="product-details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={17} />
        Continue Shopping
      </Link>

      <div className="product-details-layout">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <p className="details-brand">{product.brand}</p>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <Star size={16} fill="currentColor" />

            <strong>{product.rating}</strong>

            <span>({product.reviews} reviews)</span>
          </div>

          <div className="details-price">
            <strong>
              ₹{product.price.toLocaleString("en-IN")}
            </strong>

            <del>
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </del>

            <span>{discount}% OFF</span>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-specifications">
            <h2>Product Specifications</h2>

            <div className="specifications-list">
              {product.specifications.map((specification, index) => (
                <div
                  className="specification-row"
                  key={index}
                >
                  <span>{specification.label}</span>
                  <strong>{specification.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="details-category">
            Category: <strong>{product.category}</strong>
          </div>

          <div className="details-stock">
            {product.inStock ? (
              <span className="stock-available">
                <Check size={16} />
                In Stock
              </span>
            ) : (
              <span className="stock-unavailable">
                Out of Stock
              </span>
            )}
          </div>

          {product.inStock && (
            <>
              <div className="details-quantity">
                <span>Quantity:</span>

                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange("decrease")}
                    disabled={quantity === 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>

                  <strong>{quantity}</strong>

                  <button
                    type="button"
                    onClick={() => handleQuantityChange("increase")}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="details-action-buttons">
                <button
                  type="button"
                  className="details-add-button"
                  onClick={handleAddToCart}
                >
                  {addedToCart ? (
                    <>
                      <Check size={18} />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="details-buy-button"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  className={`details-wishlist-button ${wishlisted ? "active" : ""
                    }`}
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                >
                  <Heart
                    size={20}
                    fill={wishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </>
          )}

          {!product.inStock && (
            <button
              type="button"
              className="details-disabled-button"
              disabled
            >
              Currently Unavailable
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
