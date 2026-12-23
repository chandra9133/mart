
import { useParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/category-page.css";

const CategoryPage = () => {
  const { categoryName } = useParams();

  const formattedCategory = categoryName
    .replace("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const categoryProducts = products.filter(
    (product) =>
      product.category.toLowerCase() ===
      formattedCategory.toLowerCase()
  );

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
          <p className="category-product-count">
            {categoryProducts.length} Products Found
          </p>

          <div className="products-grid">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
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
