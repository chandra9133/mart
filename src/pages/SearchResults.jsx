
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/search-results.css";

const SearchResults = () => {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";

  const [sortOption, setSortOption] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [availability, setAvailability] = useState("all");

  const matchingProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const categories = [
    ...new Set(matchingProducts.map((product) => product.category)),
  ];

  const sortedProducts = useMemo(() => {
    const result = [...matchingProducts];

    if (sortOption === "low-to-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "high-to-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [matchingProducts, sortOption]);

  const filteredProducts = sortedProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesAvailability =
      availability === "all" || product.inStock === true;

    return matchesCategory && matchesAvailability;
  });

  const clearFilters = () => {
    setSortOption("default");
    setSelectedCategory("all");
    setAvailability("all");
  };

  return (
    <section className="search-results-page">
      <div className="search-results-heading">
        <p className="section-label">SEARCH E-MART</p>

        <h1>Search Results</h1>

        <p>
          Results for: <strong>"{searchQuery}"</strong>
        </p>
      </div>

      {matchingProducts.length > 0 ? (
        <>
          <div className="search-toolbar">
            <p className="search-product-count">
              {filteredProducts.length} Products Found
            </p>

            <div className="search-filter">
              <label htmlFor="search-sort">Sort By:</label>

              <select
                id="search-sort"
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value)
                }
              >
                <option value="default">Default</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>

            <div className="search-filter">
              <label htmlFor="search-category">Category:</label>

              <select
                id="search-category"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
              >
                <option value="all">All Categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-filter">
              <label htmlFor="search-availability">
                Availability:
              </label>

              <select
                id="search-availability"
                value={availability}
                onChange={(event) =>
                  setAvailability(event.target.value)
                }
              >
                <option value="all">All Products</option>
                <option value="in-stock">In Stock</option>
              </select>
            </div>

            <button
              type="button"
              className="search-clear-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="search-empty">
              <h2>No Matching Products</h2>

              <p>
                Try changing your filters to see more products.
              </p>
            </div>
          )}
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
