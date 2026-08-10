import "./Categories.css";
import categories from "../data/categories";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function Categories() {
  const navigate = useNavigate();

  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <h2>Shop By <span className="gradient-text">Categories</span></h2>
          <p>
            Find your favourite tech products from our curated premium collections.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className="category-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              onClick={() => navigate("/categories")}
            >
              <div className="category-icon-box">
                {category.icon}
              </div>

              <h3>{category.name}</h3>
              <p>{category.products} Items</p>
              
              <div className="category-arrow">
                <FaArrowRight />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;