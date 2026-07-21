import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getCart,
  updateCartQuantity,
  removeFromCart as removeCartApi,
} from "../services/cartService";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  useEffect(() => {

  loadCart();

}, []);

const loadCart = async () => {

  try {

    const data = await getCart();

    const formattedCart = data.cart.map((item) => ({

      id: item.id,

      quantity: item.quantity,

      productId: item.product.id,

      name: item.product.name,

      price: item.product.price,

      image: item.product.image,

      brand: item.product.brand,

      stock: item.product.stock,

    }));

    setCart(formattedCart);

  }

  catch (error) {

    console.error("Failed to load cart:", error);

  }

};

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      setCart(

        cart.map((item) =>

          item.id === product.id

            ? {
                ...item,
                quantity: item.quantity + 1,
              }

            : item

        )

      );

    } else {

      setCart([

        ...cart,

        {
          ...product,
          quantity: 1,
        },

      ]);

    }

  };

  const removeFromCart = async (id) => {

  try {

    await removeCartApi(id);

    loadCart();

  }

  catch (error) {

    console.error(error);

  }

};

 const increaseQuantity = async (id) => {

  try {

    const currentItem = cart.find(

      (item) => item.id === id

    );

    await updateCartQuantity(

      id,

      currentItem.quantity + 1

    );

    loadCart();

  }

  catch (error) {

    console.error(error);

  }

};

  const decreaseQuantity = async (id) => {

  try {

    const currentItem = cart.find(

      (item) => item.id === id

    );

    if (currentItem.quantity <= 1) {

    await removeCartApi(id);

      return;

    }

    await updateCartQuantity(

      id,

      currentItem.quantity - 1

    );

    loadCart();

  }

  catch (error) {

    console.error(error);

  }

};

  const clearCart = () => {

    setCart([]);

  };

  const totalPrice = cart.reduce(

    (total, item) =>

      total + item.price * item.quantity,

    0

  );

  const totalItems = cart.reduce(

    (total, item) =>

      total + item.quantity,

    0

  );

  return (

    <CartContext.Provider

      value={{

        cart,

        addToCart,

        removeFromCart,

        increaseQuantity,

        decreaseQuantity,

        clearCart,

        totalPrice,

        totalItems,

      }}

    >

      {children}

    </CartContext.Provider>

  );

}

export function useCart() {

  return useContext(CartContext);

}