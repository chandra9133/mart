import { Link } from "react-router-dom";
import {
  Trash2,
  ShoppingBag,
  Plus,
  Minus,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section className="empty-cart">
        <ShoppingBag size={55} />
        <h2>Your Cart Is Empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Your Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>{item.brand}</p>

                <strong>
                  ₹{item.price.toLocaleString("en-IN")}
                </strong>

                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, "decrease")}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, "increase")}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  className="remove-item-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="summary-row">
            <span>Total Price</span>
            <strong>
              ₹{totalPrice.toLocaleString("en-IN")}
            </strong>
          </div>

          <Link to="/checkout" className="checkout-button">Proceed to Checkout</Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;