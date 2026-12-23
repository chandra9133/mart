
import { Link, useParams } from "react-router-dom";
import { ShoppingBag, Star, ArrowLeft } from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/CartContext";

import "../styles/product-details.css";

const ProductDetails = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();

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
            Explore the {product.name} at E-Mart.
            Discover quality products at attractive prices.
          </p>

          <div className="details-category">
            Category: <strong>{product.category}</strong>
          </div>

          <button
            className="details-add-button"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
