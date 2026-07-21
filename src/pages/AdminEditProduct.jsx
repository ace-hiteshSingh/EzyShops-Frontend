import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getProductById, updateProduct } from "../services/productService";

function AdminEditProduct() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState({

    name: "",

    description: "",

    brand: "",

    price: "",

    oldPrice: "",

    stock: "",

    image: "",

    featured: false,

    categoryId: "",

  });

  useEffect(() => {

    fetchProduct();

  }, []);

  const fetchProduct = async () => {

    try {

      const data = await getProductById(id);

      setProduct(data.product);

    }

    catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setProduct({

      ...product,

      [name]: type === "checkbox" ? checked : value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const updatedProduct = {

  name: product.name,

  description: product.description,

  brand: product.brand,

  price: product.price,

  oldPrice: product.oldPrice,

  stock: product.stock,

  image: product.image,

  featured: product.featured,

  categoryId: product.categoryId,

};

await updateProduct(id, updatedProduct);

      alert("Product Updated Successfully!");

      navigate("/admin/products");

    }

    catch (error) {

      console.error(error);

      alert("Failed to update product.");

    }

  };

  return (

    <div style={{ padding: "40px", maxWidth: "700px" }}>

      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <br /><br />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <br /><br />

        <input
          name="brand"
          value={product.brand}
          onChange={handleChange}
          placeholder="Brand"
        />

        <br /><br />

        <input
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <br /><br />

        <input
          name="oldPrice"
          value={product.oldPrice || ""}
          onChange={handleChange}
          placeholder="Old Price"
        />

        <br /><br />

        <input
          name="stock"
          value={product.stock}
          onChange={handleChange}
          placeholder="Stock"
        />

        <br /><br />

        <input
          name="image"
          value={product.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <br /><br />

        <input
          name="categoryId"
          value={product.categoryId}
          onChange={handleChange}
          placeholder="Category ID"
        />

        <br /><br />

        <label>

          Featured

          <input
            type="checkbox"
            name="featured"
            checked={product.featured}
            onChange={handleChange}
          />

        </label>

        <br /><br />

        <button type="submit">

          Save Changes

        </button>

      </form>

    </div>

  );

}

export default AdminEditProduct;