import "./Hero.css";
import heroData from "../data/heroData";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <motion.span
          className="hero-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {heroData.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Discover The Future Of{" "}
          <span>{heroData.highlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {heroData.description}
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >

          <button className="primary-btn">

            {heroData.primaryButton}

            <FaArrowRight />

          </button>

          <button className="secondary-btn">

            {heroData.secondaryButton}

          </button>

        </motion.div>

        <div className="hero-stats">

          {heroData.stats.map((item) => (

            <div
              className="stat-card"
              key={item.id}
            >

              <h2>{item.title}</h2>

              <p>{item.subtitle}</p>

            </div>

          ))}

        </div>

      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <img
          src={heroData.image}
          alt="Hero"
        />

      </motion.div>

    </section>
  );
}

export default Hero;