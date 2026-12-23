
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/checkout.css";

const Checkout = () => {
  const { cartItems, placeOrder } = useCart();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const customerDetails = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      pinCode: formData.get("pinCode"),
    };

    const order = placeOrder(customerDetails);

    if (order) {
      navigate("/order-success");
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="empty-cart">
        <h2>Your Cart Is Empty</h2>
        <p>Add products before proceeding to checkout.</p>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <div className="checkout-form-section">
          <h2>Delivery Information</h2>

          <form
            className="checkout-form"
            onSubmit={handlePlaceOrder}
          >
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete address"
                rows="4"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  required
                />
              </div>

              <div className="form-group">
                <label>PIN Code</label>
                <input
                  type="text"
                  name="pinCode"
                  placeholder="PIN Code"
                  required
                />
              </div>
            </div>

            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                defaultChecked
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="online"
                disabled
              />
              Online Payment (Coming Soon)
            </label>

            <button
              type="submit"
              className="place-order-button"
            >
              Place Order
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>
              ₹{totalPrice.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
