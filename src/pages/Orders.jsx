import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";
import { formatCurrency } from "../utils/formatCurrency";

import "./Orders.css";

function Orders() {

 const [orders, setOrders] = useState([]);

const [loading, setLoading] = useState(true);

useEffect(() => {

  fetchOrders();

}, []);

const fetchOrders = async () => {

  try {

    const data = await getOrders();

    setOrders(data.orders);

  }

  catch (error) {

    console.error(error);

  }

  finally {

    setLoading(false);

  }

};

if (loading) {

  return (

    <h2 style={{ textAlign: "center" }}>

      Loading Orders...

    </h2>

  );

}

  return (

    <section className="orders-page">

      <div className="orders-container">

        <div className="orders-header">

          <h1>

            My Orders

          </h1>

          <p>

            Track all your recent purchases.

          </p>

        </div>

        {

          orders.length === 0 ? (

            <div className="empty-orders">

              <h2>

                No Orders Yet

              </h2>

              <p>

                Looks like you haven't purchased anything.

              </p>

              <Link

                to="/products"

                className="shop-btn"

              >

                Shop Now

              </Link>

            </div>

          ) : (

            <div className="orders-list">

              {

                orders.map((order) => (

                  <div

                    key={order.id}

                    className="order-card"

                  >

                    <div>

                      <span>

                        Order ID

                      </span>

                      <h3>

  EZY-{order.id}

</h3>

                    </div>

                    <div>

                      <span>

                        Date

                      </span>

                     <h3>

  {new Date(order.createdAt).toLocaleDateString()}

</h3>

                    </div>

                    <div>

                      <span>

                        Total

                      </span>

                      <h3>

  {formatCurrency(order.totalAmount)}

</h3>

                    </div>

                    <div>

                      <span>

                        Status

                      </span>

                      <p className={order.orderStatus.toLowerCase()}>

  {order.orderStatus}

</p>

                    </div>

                    <button>

                      View Details

                    </button>

                  </div>

                ))

              }

            </div>

          )

        }

      </div>

    </section>

  );

}

export default Orders;