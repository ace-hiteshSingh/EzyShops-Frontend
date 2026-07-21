import { useEffect, useState } from "react";

import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

import { getAllProducts } from "../services/productService";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Products() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("");

  const {

    cart,

    addToCart,

  } = useCart();

  const {

    wishlist,

    toggleWishlist,

  } = useWishlist();

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getAllProducts();

        setProducts(data);

      }

      catch (error) {

        console.log(error);

      }

      finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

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

  if (loading) {

    return <Loader />;

  }

  return (

    <>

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

    </>

  );

}

export default Products;