import { useState } from "react";

import "./EditProfile.css";

function EditProfile() {

  const [formData, setFormData] = useState({

    name: "Hitesh Singh",

    email: "hitesh@example.com",

    phone: "+91 9876543210",

    address: "Raipur, Chhattisgarh",

    city: "Raipur",

    state: "Chhattisgarh",

    pincode: "492001",

  });

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]: event.target.value,

    });

  };

  const handleSubmit = (event) => {

    event.preventDefault();

    console.log(formData);

    alert("Profile Updated Successfully 🎉");

  };

  return (

    <section className="edit-profile">

      <div className="edit-container">

        <h1>

          Edit Profile

        </h1>

        <form onSubmit={handleSubmit}>

          <input

            type="text"

            name="name"

            placeholder="Full Name"

            value={formData.name}

            onChange={handleChange}

          />

          <input

            type="email"

            name="email"

            placeholder="Email"

            value={formData.email}

            onChange={handleChange}

          />

          <input

            type="text"

            name="phone"

            placeholder="Phone"

            value={formData.phone}

            onChange={handleChange}

          />

          <input

            type="text"

            name="address"

            placeholder="Address"

            value={formData.address}

            onChange={handleChange}

          />

          <input

            type="text"

            name="city"

            placeholder="City"

            value={formData.city}

            onChange={handleChange}

          />

          <input

            type="text"

            name="state"

            placeholder="State"

            value={formData.state}

            onChange={handleChange}

          />

          <input

            type="text"

            name="pincode"

            placeholder="Pincode"

            value={formData.pincode}

            onChange={handleChange}

          />

          <button type="submit">

            Save Changes

          </button>

        </form>

      </div>

    </section>

  );

}

export default EditProfile;