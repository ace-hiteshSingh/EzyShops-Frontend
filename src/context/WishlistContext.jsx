import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getWishlist,
  removeFromWishlist as removeWishlistApi,
} from "../services/wishlistService";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {

  const [wishlist, setWishlist] = useState([]);
  useEffect(() => {

  loadWishlist();

}, []);

const loadWishlist = async () => {

  try {

    const data = await getWishlist();

    const formattedWishlist = data.wishlist.map(

      (item) => ({

        id: item.id,
        productId: item.product.id,
        name: item.product.name,
        image: item.product.image,
        price: item.product.price,
        brand: item.product.brand,
        stock: item.product.stock,

      })

    );

    setWishlist(formattedWishlist);

  }

  catch (error) {

    console.error(error);

  }

};

  const toggleWishlist = async (product) => {

  try {

    await removeWishlistApi(product.id);

    loadWishlist();

  }

  catch (error) {

    console.error(error);

  }

};

 const removeFromWishlist = async (id) => {

  try {

    await removeWishlistApi(id);

    loadWishlist();

  }

  catch (error) {

    console.error(error);

  }

};

  const clearWishlist = () => {

    setWishlist([]);

  };

  const isWishlisted = (id) => {

    return wishlist.some(

      (item) => item.id === id

    );

  };

  return (

    <WishlistContext.Provider

      value={{

        wishlist,

        toggleWishlist,

        removeFromWishlist,

        clearWishlist,

        isWishlisted,

      }}

    >

      {children}

    </WishlistContext.Provider>

  );

}

export function useWishlist() {

  return useContext(WishlistContext);

}