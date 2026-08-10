import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { getAllProducts } from "../services/productService";
import productsData from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  const { cart, addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        if (data && data.products && data.products.length > 0) {
          setProducts(data.products);
        } else {
          setProducts(productsData);
        }
      } catch (error) {
        console.log("Backend offline, loading static products catalog");
        setProducts(productsData);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  let filteredProducts = [...products];

  if (search) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category?.toLowerCase?.().includes(search.toLowerCase())
    );
  }

  if (sortBy === "priceLow") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }
  if (sortBy === "priceHigh") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  if (sortBy === "rating") {
    filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="products-page container" style={{ padding: "40px 0 80px" }}>
      <div className="section-header" style={{ marginBottom: "30px" }}>
        <h2>Explore All <span className="gradient-text">Products</span></h2>
        <p>Browse through our complete collection of authentic tech gadgets and smart devices.</p>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <ProductGrid
        products={filteredProducts}
        cart={cart}
        wishlist={wishlist}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />
    </div>
  );
}

export default Products;