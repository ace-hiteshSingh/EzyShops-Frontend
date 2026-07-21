import { useState } from "react";
import { Link } from "react-router-dom";

import "./Register.css";

function Register() {

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    password: "",

    confirmPassword: "",

  });

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]: event.target.value,

    });

  };

  const handleSubmit = (event) => {

    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {

      alert("Passwords do not match");

      return;

    }

    console.log(formData);

    // Backend Integration
    // POST /auth/register

  };

  return (

    <section className="auth-page">

      <div className="auth-card">

        <h1>Create Account 🚀</h1>

        <p>

          Join EzyShops today

        </p>

        <form onSubmit={handleSubmit}>

          <input

            type="text"

            name="name"

            placeholder="Full Name"

            value={formData.name}

            onChange={handleChange}

            required

          />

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

          <input

            type="password"

            name="confirmPassword"

            placeholder="Confirm Password"

            value={formData.confirmPassword}

            onChange={handleChange}

            required

          />

          <button type="submit">

            Register

          </button>

        </form>

        <p className="bottom-text">

          Already have an account?

          <Link to="/login">

            Login

          </Link>

        </p>

      </div>

    </section>

  );

}

export default Register;