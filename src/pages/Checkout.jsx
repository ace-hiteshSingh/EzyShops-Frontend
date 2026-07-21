import { useState } from "react";

import { useCart } from "../context/CartContext";

import { formatCurrency } from "../utils/formatCurrency";

import "./Checkout.css";

function Checkout() {

  const {

    cart,

    totalPrice,

    clearCart,

  } = useCart();

  const [formData, setFormData] = useState({

    fullName: "",

    email: "",

    phone: "",

    address: "",

    city: "",

    state: "",

    pincode: "",

  });

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]: event.target.value,

    });

  };

  const handleSubmit = (event) => {

    event.preventDefault();

    console.log({

      customer: formData,

      products: cart,

      total: totalPrice,

    });

    alert("Order Placed Successfully 🎉");

    clearCart();

  };

  return (

    <section className="checkout-page">

      <div className="checkout-container">

        <div className="checkout-form">

          <h2>Shipping Details</h2>

          <form onSubmit={handleSubmit}>

            <input

              type="text"

              name="fullName"

              placeholder="Full Name"

              value={formData.fullName}

              onChange={handleChange}

              required

            />

            <input

              type="email"

              name="email"

              placeholder="Email"

              value={formData.email}

              onChange={handleChange}

              required

            />

            <input

              type="text"

              name="phone"

              placeholder="Phone Number"

              value={formData.phone}

              onChange={handleChange}

              required

            />

            <textarea

              name="address"

              placeholder="Full Address"

              rows="4"

              value={formData.address}

              onChange={handleChange}

              required

            />

            <input

              type="text"

              name="city"

              placeholder="City"

              value={formData.city}

              onChange={handleChange}

              required

            />

            <input

              type="text"

              name="state"

              placeholder="State"

              value={formData.state}

              onChange={handleChange}

              required

            />

            <input

              type="text"

              name="pincode"

              placeholder="Pincode"

              value={formData.pincode}

              onChange={handleChange}

              required

            />

            <button type="submit">

              Place Order

            </button>

          </form>

        </div>

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {

            cart.map((item) => (

              <div

                key={item.id}

                className="summary-item"

              >

                <span>

                  {item.name}

                  {" × "}

                  {item.quantity}

                </span>

                <strong>

                  {

                    formatCurrency(

                      item.price *

                      item.quantity

                    )

                  }

                </strong>

              </div>

            ))

          }

          <hr />

          <h3>

            Total

            <span>

              {

                formatCurrency(

                  totalPrice

                )

              }

            </span>

          </h3>

        </div>

      </div>

    </section>

  );

}

export default Checkout;