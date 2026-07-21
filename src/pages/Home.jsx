import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import Categories from "../components/Categories";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";

import { getAllProducts } from "../services/productService";
import { addToCart } from "../services/cartService";
import {
  addToWishlist,
  getWishlist,
} from "../services/wishlistService";

function Home() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] = useState([]);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("");

useEffect(() => {

  fetchProducts();

  fetchWishlist();

}, []);

  const fetchProducts = async () => {

    try {

      const data = await getAllProducts();

      setProducts(data.products);

    }

    catch (error) {

      console.error(error);

    }

    finally {

      setLoading(false);

    }

  };

  const fetchWishlist = async () => {

  try {

    const data = await getWishlist();

    const formattedWishlist = data.wishlist.map(

      (item) => ({

        id: item.product.id,

      })

    );

    setWishlist(formattedWishlist);

  }

  catch (error) {

    console.error(error);

  }

};

  const handleAddToCart = async (product) => {

  try {

    await addToCart(product.id);

    alert(`${product.name} added to cart successfully!`);

  }

  catch (error) {

    console.error(error);

    alert(

      error.response?.data?.message ||

      "Failed to add product to cart."

    );

  }

};

 const handleWishlist = async (product) => {

  try {

    await addToWishlist(product.id);

    alert(`${product.name} added to wishlist successfully!`);

  }

  catch (error) {

    console.error(error);

    alert(

      error.response?.data?.message ||

      "Failed to add product to wishlist."

    );

  }

}; 

  let filteredProducts = [...products];

  if (search) {

    filteredProducts = filteredProducts.filter(

      (product) =>

        product.name

          .toLowerCase()

          .includes(search.toLowerCase())

    );

  }

  if (sortBy === "priceLow") {

    filteredProducts.sort(

      (a, b) => a.price - b.price

    );

  }

  if (sortBy === "priceHigh") {

    filteredProducts.sort(

      (a, b) => b.price - a.price

    );

  }

  if (sortBy === "rating") {

    filteredProducts.sort(

      (a, b) => b.rating - a.rating

    );

  }

  if (sortBy === "latest") {

    filteredProducts.sort(

      (a, b) => b.id - a.id

    );

  }

  if (loading) {

    return <h2 style={{ textAlign: "center" }}>Loading Products...</h2>;

  }

  return (

    <>

      <Hero />

      <Categories />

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

        onAddToCart={handleAddToCart}

        onToggleWishlist={handleWishlist}

      />

    </>

  );

}

export default Home;