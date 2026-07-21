import { useState } from "react";

import ProductGrid from "../components/ProductGrid";

import categories from "../data/categories";
import productsData from "../data/products";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./CategoriesPage.css";

function CategoriesPage() {

  const [selectedCategory, setSelectedCategory] = useState("All");

  const { cart, addToCart } = useCart();

  const {

    wishlist,

    toggleWishlist,

  } = useWishlist();

  const filteredProducts =

    selectedCategory === "All"

      ? productsData

      : productsData.filter(

          (product) =>

            product.category ===

            selectedCategory

        );

  return (

    <section className="categories-page">

      <div className="categories-header">

        <h1>

          Shop By Categories

        </h1>

        <p>

          Browse products category-wise.

        </p>

      </div>

      <div className="category-buttons">

        <button

          className={

            selectedCategory === "All"

              ? "active"

              : ""

          }

          onClick={() =>

            setSelectedCategory("All")

          }

        >

          All

        </button>

        {

          categories.map((category) => (

            <button

              key={category.id}

              className={

                selectedCategory ===

                category.name

                  ? "active"

                  : ""

              }

              onClick={() =>

                setSelectedCategory(

                  category.name

                )

              }

            >

              {category.icon}

              {" "}

              {category.name}

            </button>

          ))

        }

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