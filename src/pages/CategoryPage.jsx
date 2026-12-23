
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/category-page.css";

const CategoryPage = () => {
  const { categoryName } = useParams();

  const [sortOption, setSortOption] = useState("default");
  const [minimumRating, setMinimumRating] = useState("all");
  const [availability, setAvailability] = useState("all");

  const formattedCategory = categoryName
    .replace("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const categoryProducts = products.filter(
    (product) =>
      product.category.toLowerCase() ===
      formattedCategory.toLowerCase()
  );

  const sortedProducts = useMemo(() => {
    const result = [...categoryProducts];

    if (sortOption === "low-to-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "high-to-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [categoryProducts, sortOption]);

  const filteredProducts = sortedProducts.filter((product) => {
    const matchesRating =
      minimumRating === "all" ||
      product.rating >= Number(minimumRating);

    const matchesAvailability =
      availability === "all" || product.inStock === true;

    return matchesRating && matchesAvailability;
  });

  const clearFilters = () => {
    setSortOption("default");
    setMinimumRating("all");
    setAvailability("all");
  };

  return (
    <section className="category-page">
      <div className="category-page-heading">
        <p className="section-label">EXPLORE OUR COLLECTION</p>

        <h1>{formattedCategory}</h1>

        <p>
          Discover products available in the {formattedCategory} category.
        </p>
      </div>

      {categoryProducts.length > 0 ? (
        <>
          <div className="category-toolbar">
            <p className="category-product-count">
              {filteredProducts.length} Products Found
            </p>

            {/* Sorting */}
            <div className="category-sort">
              <label htmlFor="sort-products">Sort By:</label>

              <select
                id="sort-products"
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value)
                }
              >
                <option value="default">Default</option>

                <option value="low-to-high">
                  Price: Low to High
                </option>

                <option value="high-to-low">
                  Price: High to Low
                </option>
              </select>
            </div>

            {/* Rating Filter */}
            <div className="category-filter">
              <label htmlFor="filter-rating">
                Minimum Rating:
              </label>

              <select
                id="filter-rating"
                value={minimumRating}
                onChange={(event) =>
                  setMinimumRating(event.target.value)
                }
              >
                <option value="all">All Ratings</option>
                <option value="3">3+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
              </select>
            </div>

            {/* Availability Filter */}
            <div className="category-availability">
              <label htmlFor="filter-availability">
                Availability:
              </label>

              <select
                id="filter-availability"
                value={availability}
                onChange={(event) =>
                  setAvailability(event.target.value)
                }
              >
                <option value="all">All Products</option>
                <option value="in-stock">In Stock</option>
              </select>
            </div>

            {/* Clear Filters */}
            <button
              type="button"
              className="clear-filters-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>

          {/* Products */}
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
            <div className="category-empty">
              <h2>No Matching Products</h2>
              <p>
                Try changing your filters to see more products.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="category-empty">
          <h2>No Products Available</h2>

          <p>
            Products in this category will be added soon.
          </p>
        </div>
      )}
    </section>
  );
};

export default CategoryPage;
