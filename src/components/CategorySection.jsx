import { Link } from "react-router-dom";
import categories from "../data/categories"
import "../styles/category.css";

const CategorySection=()=>{
    return(
        <section className="category-section">
            <div className="section-heading">
                <div>
                    <p className="section-label">EXPLORE</p>
                    <h2>Shop by Category</h2>
                </div>
            </div>

            <div className="category-grid">
                {categories.map((category)=>(
                    <Link key={category.id} to={category.path} className="category-card">
                        <div className="category-icon">{category.icon}</div>
                        <h3>{category.name}</h3>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;