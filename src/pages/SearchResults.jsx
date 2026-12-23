
import { Link, useSearchParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/search-results.css";

const SearchResults = () => {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  return (
    <section className="search-results-page">
      <div className="search-results-heading">
        <p className="section-label">SEARCH E-MART</p>

        <h1>Search Results</h1>

        <p>
          Results for: <strong>"{searchQuery}"</strong>
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <>
          <p className="search-product-count">
            {filteredProducts.length} Products Found
          </p>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="search-empty">
          <h2>No Products Found</h2>

          <p>
            We couldn't find products matching "{searchQuery}".
          </p>

          <Link to="/" className="search-home-link">
            Continue Shopping
          </Link>
        </div>
      )}
    </section>
  );
};

export default SearchResults;
