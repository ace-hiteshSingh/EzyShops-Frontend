import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import categoriesData from "../data/categories";
import productsData from "../data/products";
import { getAllProducts } from "../services/productService";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./CategoriesPage.css";

function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState(productsData);

  const { cart, addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();
      if (data && data.products && data.products.length > 0) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log("Backend offline, using fallback products data");
    }
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory ||
            product.category?.name === selectedCategory
        );

  return (
    <section className="categories-page container" style={{ padding: "40px 0 80px" }}>
      <div className="categories-header" style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1>Shop By <span className="gradient-text">Categories</span></h1>
        <p style={{ color: "#64748b" }}>Browse products by category and explore the latest tech devices.</p>
      </div>

      <div className="category-buttons" style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
        <button
          className={selectedCategory === "All" ? "active" : ""}
          onClick={() => setSelectedCategory("All")}
        >
          ✨ All Products
        </button>
        {categoriesData.map((category) => (
          <button
            key={category.id}
            className={selectedCategory === category.name ? "active" : ""}
            onClick={() => setSelectedCategory(category.name)}
          >
            {category.icon} {category.name}
          </button>
        ))}
      </div>

      <ProductGrid
        products={filteredProducts}
        cart={cart}
        wishlist={wishlist}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />
    </section>
  );
}

export default CategoriesPage;