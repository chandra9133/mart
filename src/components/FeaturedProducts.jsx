
import products from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/featured.css";

const FeaturedProducts = () => {
  return (
    <section className="featured-products">

      <div className="section-heading">
        <div>
          <p className="section-label">OUR COLLECTION</p>
          <h2>Featured Products</h2>
        </div>
      </div>

      <div className="products-grid">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
};

export default FeaturedProducts;
