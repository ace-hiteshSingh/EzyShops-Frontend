import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({

    email: "",

    password: "",

  });

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]: event.target.value,

    });

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    try {

      const data = await loginUser(formData);

      login(data.user, data.token);

      alert(data.message);

      navigate("/");

    }

    catch (error) {

      console.error(error);

      alert(

        error.response?.data?.message ||

        "Login failed."

      );

    }

  };

  return (

    <section className="auth-page">

      <div className="auth-card">

        <h1>Welcome Back 👋</h1>

        <p>

          Login to continue shopping

        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">

            Login

          </button>

        </form>

        <p className="bottom-text">

          Don't have an account?

          <Link to="/register">

            Register

          </Link>

        </p>

      </div>

    </section>

  );

}

export default Login;