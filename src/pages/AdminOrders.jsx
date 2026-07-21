import { useEffect, useState } from "react";

import AdminSidebar from "../components/AdminSidebar";

import {

  getAllOrders,

  updateOrderStatus,

} from "../services/adminService";

function AdminOrders() {

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    try {

      const data = await getAllOrders();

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

    return <h2>Loading Orders...</h2>;

  }

  const handleStatusChange = async (

  id,

  status

) => {

  try {

    await updateOrderStatus(

      id,

      status

    );

    fetchOrders();

  }

  catch (error) {

    console.error(error);

  }

};

  return (

    <div style={{ display: "flex" }}>

      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >

        <h1>All Orders</h1>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            marginTop: "20px",
          }}
        >

          <thead>

            <tr>

              <th>ID</th>

              <th>Customer</th>

              <th>Email</th>

              <th>Total</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {

              orders.map((order) => (

                <tr key={order.id}>

                  <td>{order.id}</td>

                  <td>{order.user.fullName}</td>

                  <td>{order.user.email}</td>

                  <td>₹{order.totalAmount}</td>

                  <td>

  <select

    value={order.orderStatus}

    onChange={(e) =>

      handleStatusChange(

        order.id,

        e.target.value

      )

    }

  >

    <option>

      Processing

    </option>

    <option>

      Shipped

    </option>

    <option>

      Delivered

    </option>

    <option>

      Cancelled

    </option>

  </select>

</td>

                </tr>

              ))

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AdminOrders;