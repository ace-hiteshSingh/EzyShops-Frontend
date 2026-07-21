import "./Categories.css";

import categories from "../data/categories";

import { motion } from "framer-motion";

function Categories() {
  return (
    <section className="categories">

      <div className="section-header">

        <h2>Shop By Category</h2>

        <p>
          Find your favourite tech products from our premium collection.
        </p>

      </div>

      <div className="categories-grid">

        {categories.map((category, index) => (

          <motion.div
            key={category.id}
            className="category-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -8,
            }}
          >

            <div className="category-icon">

              {category.icon}

            </div>

            <h3>

              {category.name}

            </h3>

            <p>

              {category.products} Products

            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Categories;