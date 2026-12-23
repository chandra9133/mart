
import { Link } from "react-router-dom";
import { CheckCircle, Package } from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/order-success.css";

const OrderSuccess = () => {
  const { latestOrder } = useCart();

  if (!latestOrder) {
    return (
      <section className="order-success-page">
        <h2>No Recent Order Found</h2>
        <p>You haven't placed an order yet.</p>
        <Link to="/" className="success-home-button">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="order-success-page">
      <div className="success-icon">
        <CheckCircle size={65} />
      </div>

      <h1>Order Placed Successfully!</h1>

      <p className="success-message">
        Thank you for shopping with E-Mart.
        Your order has been received.
      </p>

      <div className="order-details-card">
        <h2>
          <Package size={21} />
          Order Details
        </h2>

        <div className="order-detail-row">
          <span>Order ID</span>
          <strong>{latestOrder.orderId}</strong>
        </div>

        <div className="order-detail-row">
          <span>Customer</span>
          <strong>{latestOrder.customer.fullName}</strong>
        </div>

        <div className="order-detail-row">
          <span>Payment Method</span>
          <strong>{latestOrder.paymentMethod}</strong>
        </div>

        <div className="order-detail-row">
          <span>Order Status</span>
          <strong>{latestOrder.status}</strong>
        </div>

        <div className="order-detail-row">
          <span>Total Amount</span>
          <strong>
            ₹{latestOrder.totalPrice.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="order-detail-row">
          <span>Order Date</span>
          <strong>{latestOrder.orderDate}</strong>
        </div>
      </div>

      <Link to="/" className="success-home-button">
        Continue Shopping
      </Link>
    </section>
  );
};

export default OrderSuccess;
