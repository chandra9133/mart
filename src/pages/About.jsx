
import { Link } from "react-router-dom";
import { ShoppingBag, ShieldCheck, Truck, Headphones } from "lucide-react";

import "../styles/about.css";

const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-label">ABOUT E-MART</span>
        <h1>Shopping made simple.</h1>
        <p>
          E-Mart is a frontend ecommerce project designed to
          bring products across technology, fashion and home
          essentials into one convenient shopping experience.
        </p>

        <Link to="/" className="about-shop-button">
          Explore Products
        </Link>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <span className="about-label">OUR STORY</span>
          <h2>One marketplace. Everyday essentials.</h2>
          <p>
            E-Mart was built to demonstrate a modern online
            shopping experience with product discovery,
            category browsing, wishlists, shopping carts
            and a simulated checkout process.
          </p>
          <p>
            Our goal is to make browsing and managing
            products straightforward through a clean,
            responsive interface.
          </p>
        </div>

        <div className="about-story-icon">
          <ShoppingBag size={90} strokeWidth={1.2} />
          <h3>Everything in one place</h3>
          <p>A simple way to explore products.</p>
        </div>
      </section>

      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-label">WHAT WE FOCUS ON</span>
          <h2>A better shopping interface</h2>
        </div>

        <div className="about-feature-grid">
          <div className="about-feature-card">
            <ShoppingBag size={28} />
            <h3>Easy Browsing</h3>
            <p>
              Explore products through organized categories
              and product details.
            </p>
          </div>

          <div className="about-feature-card">
            <ShieldCheck size={28} />
            <h3>Simple Experience</h3>
            <p>
              A clean interface designed to make shopping
              interactions easy to understand.
            </p>
          </div>

          <div className="about-feature-card">
            <Truck size={28} />
            <h3>Order Simulation</h3>
            <p>
              Experience a sample checkout and order
              confirmation flow.
            </p>
          </div>

          <div className="about-feature-card">
            <Headphones size={28} />
            <h3>Customer Support</h3>
            <p>
              A dedicated support section is planned for
              future development.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
