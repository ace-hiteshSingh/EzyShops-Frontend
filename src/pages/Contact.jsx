import "./Contact.css";

import {

  FaEnvelope,

  FaPhone,

  FaMapMarkerAlt,

  FaClock,

} from "react-icons/fa";

import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    subject: "",

    message: "",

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

    alert("Message Sent Successfully 🚀");

    setFormData({

      name: "",

      email: "",

      subject: "",

      message: "",

    });

  };

  return (

    <section className="contact">

      <div className="contact-container">

        <div className="contact-left">

          <span className="contact-tag">

            Contact Us

          </span>

          <h1>

            We'd Love To Hear From You

          </h1>

          <p>

            Have questions about products, orders or support?
            Our team is always ready to help you.

          </p>

          <div className="contact-info">

            <div>

              <FaEnvelope />

              <span>

                support@ezyshops.com

              </span>

            </div>

            <div>

              <FaPhone />

              <span>

                +91 9876543210

              </span>

            </div>

            <div>

              <FaMapMarkerAlt />

              <span>

                Raipur, Chhattisgarh, India

              </span>

            </div>

            <div>

              <FaClock />

              <span>

                Mon - Sat : 9 AM - 8 PM

              </span>

            </div>

          </div>

        </div>

        <div className="contact-right">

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

              type="text"

              name="subject"

              placeholder="Subject"

              value={formData.subject}

              onChange={handleChange}

              required

            />

            <textarea

              rows="6"

              name="message"

              placeholder="Write your message..."

              value={formData.message}

              onChange={handleChange}

              required

            />

            <button type="submit">

              Send Message

            </button>

          </form>

        </div>

      </div>

    </section>

  );

}

export default Contact;