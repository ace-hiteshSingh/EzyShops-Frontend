import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";
import { placeOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";

import "./Cart.css";

function Cart() {

  const navigate = useNavigate();

  const {

    cart,

    increaseQuantity,

    decreaseQuantity,

    removeFromCart,

    totalPrice,

  } = useCart();

  const handleCheckout = async () => {

  try {

    await placeOrder({

      paymentMethod: "Cash On Delivery",

      shippingAddress: "Raipur, Chhattisgarh",

    });

    alert("Order placed successfully!");

    window.location.reload();

    navigate("/orders");

  }

  catch (error) {

    console.error(error);

    alert(

      error.response?.data?.message ||

      "Failed to place order."

    );

  }

};

  return (

    <section className="cart-page">

      <div className="cart-container">

        <h1>Your Shopping Cart</h1>

        {

          cart.length === 0 ? (

            <div className="empty-cart">

              <h2>Your cart is empty 🛒</h2>

              <p>

                Add some amazing products.

              </p>

            </div>

          ) : (

            <>

              {

                cart.map((item) => (

                  <div

                    className="cart-card"

                    key={item.id}

                  >

                    <img

                      src={item.image}

                      alt={item.name}

                    />

                    <div className="cart-info">

                      <h3>

                        {item.name}

                      </h3>

                      <p>

                        {formatCurrency(item.price)}

                      </p>

                    </div>

                    <div className="quantity-box">

                      <button

                        onClick={() =>

                          decreaseQuantity(item.id)

                        }

                      >

                        -

                      </button>

                      <span>

                        {item.quantity}

                      </span>

                      <button

                        onClick={() =>

                          increaseQuantity(item.id)

                        }

                      >

                        +

                      </button>

                    </div>

                    <h3>

                      {

                        formatCurrency(

                          item.price *

                          item.quantity

                        )

                      }

                    </h3>

                    <button

                      className="remove-btn"

                      onClick={() =>

                        removeFromCart(item.id)

                      }

                    >

                      Remove

                    </button>

                  </div>

                ))

              }

              <div className="cart-summary">

                <h2>

                  Total :

                  {

                    formatCurrency(

                      totalPrice

                    )

                  }

                </h2>

                <button
  onClick={handleCheckout}
>

  Proceed To Checkout

</button>

              </div>

            </>

          )

        }

      </div>

    </section>

  );

}

export default Cart;