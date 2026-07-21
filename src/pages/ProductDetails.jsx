import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getProductById } from "../services/productService";

import "./ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProduct();

  }, [id]);

  const fetchProduct = async () => {

    try {

      const data = await getProductById(id);

      setProduct(data.product);

    }

    catch (error) {

      console.error(error);

    }

    finally {

      setLoading(false);

    }

  };

  if (loading) {

    return <h2>Loading...</h2>;

  }

  if (!product) {

    return <h2>Product Not Found</h2>;

  }

  return (

    <div className="product-details">

      <div className="left">

        <img

          src={product.image}

          alt={product.name}

        />

      </div>

      <div className="right">

        <h1>{product.name}</h1>

        <h3>{product.brand}</h3>

        <h2>₹{product.price.toLocaleString()}</h2>

        <p>

          <del>

            ₹{product.oldPrice.toLocaleString()}

          </del>

        </p>

        <p>

          ⭐ {product.rating}

        </p>

        <p>

          Category :

          {product.category.name}

        </p>

        <p>

          Stock :

          {product.stock}

        </p>

        <p>

          {product.description}

        </p>

        <button>

          Add To Cart

        </button>

      </div>

    </div>

  );

}

export default ProductDetails;