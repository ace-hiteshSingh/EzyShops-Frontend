import { useEffect, useState } from "react";

import AdminSidebar from "../components/AdminSidebar";

import { useNavigate } from "react-router-dom";
import {
  getAllProducts,
  deleteProduct,
} from "../services/productService";

function AdminProducts() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProducts();

  }, []);

  const navigate = useNavigate();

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

  const handleDelete = async (id) => {

    try {

      await deleteProduct(id);

      fetchProducts();

    }

    catch (error) {

      console.error(error);

    }

  };

  if (loading) {

    return <h2>Loading...</h2>;

  }

  return (

    <div style={{ display: "flex" }}>

      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >

        <h1>Products</h1>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            marginTop: "30px",
          }}
        >

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Price</th>

              <th>Stock</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {

              products.map((product) => (

                <tr key={product.id}>

                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>₹{product.price}</td>

                  <td>{product.stock}</td>

                  <td>

                   <button
  onClick={() =>
    navigate(`/admin/products/edit/${product.id}`)
  }
>

  Edit

</button>

                    <button
                      onClick={() =>
                        handleDelete(product.id)
                      }
                    >

                      Delete

                    </button>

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

export default AdminProducts;