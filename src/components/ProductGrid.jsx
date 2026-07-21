import "./ProductGrid.css";

import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  cart,
  wishlist,
  onAddToCart,
  onToggleWishlist,
}) {
  if (products.length === 0) {
    return (
      <section className="product-grid-section">

        <div className="no-products">

          <h2>No Products Found</h2>

          <p>
            Try searching with another keyword.
          </p>

        </div>

      </section>
    );
  }

  return (
    <section className="product-grid-section">

      <div className="section-title">

        <h2>Featured Products</h2>

        <p>
          Explore our latest premium gadgets and accessories.
        </p>

      </div>

      <div className="product-grid">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            wishlist={wishlist}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />

        ))}

      </div>

    </section>
  );
}

export default ProductGrid;