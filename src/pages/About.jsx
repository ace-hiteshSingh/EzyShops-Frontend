import "./About.css";

function About() {

  return (

    <section className="about">

      <div className="about-container">

        <div className="about-left">

          <span className="about-tag">

            About EzyShops

          </span>

          <h1>

            The Future Of Online Shopping

          </h1>

          <p>

            EzyShops is a modern e-commerce platform built to
            provide premium gadgets, electronics and accessories
            with the best shopping experience.

          </p>

          <p>

            We focus on quality products, secure payments,
            lightning-fast delivery and excellent customer
            support.

          </p>

          <div className="about-stats">

            <div>

              <h2>10K+</h2>

              <p>Customers</p>

            </div>

            <div>

              <h2>500+</h2>

              <p>Products</p>

            </div>

            <div>

              <h2>99%</h2>

              <p>Positive Reviews</p>

            </div>

          </div>

        </div>

        <div className="about-right">

          <img

            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"

            alt="About"

          />

        </div>

      </div>

    </section>

  );

}

export default About;