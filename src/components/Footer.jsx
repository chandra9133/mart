
import { Link } from "react-router-dom";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand">
          <h2>
            E-Mart<span>.</span>
          </h2>

          <p>
            Your everyday marketplace for technology,
            fashion, home essentials and more.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Social link one">
              <ArrowUpRight size={18} />
            </a>

            <a href="#" aria-label="Social link two">
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/signin">Sign In</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Categories */}
        <div className="footer-links">
          <h3>Categories</h3>

          <Link to="/category/mobiles">Mobiles</Link>
          <Link to="/category/computers">Computers</Link>
          <Link to="/category/watches">Watches</Link>
          <Link to="/category/furniture">Furniture</Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <Mail size={16} />
            support@emart.com
          </p>

          <p>
            <Phone size={16} />
            +91 9133746208
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 E-Mart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
