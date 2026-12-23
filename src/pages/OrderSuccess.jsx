
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Package,
  ShoppingBag,
  MapPin,
} from "lucide-react";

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

  const customer = latestOrder.customer;

  return (
    <section className="order-success-page">

      {/* Success Message */}
      <div className="success-icon">
        <CheckCircle size={65} />
      </div>

      <h1>Order Placed Successfully!</h1>

      <p className="success-message">
        Thank you for shopping with E-Mart.
        Your order has been received.
      </p>

      {/* Order Information */}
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
          <span>Order Status</span>
          <strong className="order-status">
            {latestOrder.status}
          </strong>
        </div>

        <div className="order-detail-row">
          <span>Payment Method</span>
          <strong>{latestOrder.paymentMethod}</strong>
        </div>

        <div className="order-detail-row">
          <span>Order Date</span>
          <strong>{latestOrder.orderDate}</strong>
        </div>

        <div className="order-detail-row">
          <span>Total Amount</span>
          <strong>
            ₹{latestOrder.totalPrice.toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      {/* Customer Information */}
      <div className="order-details-card">
        <h2>
          <MapPin size={21} />
          Delivery Information
        </h2>

        <div className="order-detail-row">
          <span>Full Name</span>
          <strong>{customer.fullName}</strong>
        </div>

        <div className="order-detail-row">
          <span>Email</span>
          <strong>{customer.email}</strong>
        </div>

        <div className="order-detail-row">
          <span>Phone</span>
          <strong>{customer.phone}</strong>
        </div>

        <div className="order-detail-row">
          <span>Address</span>
          <strong>
            {customer.address}, {customer.city} - {customer.pinCode}
          </strong>
        </div>
      </div>

      {/* Purchased Products */}
      <div className="order-details-card">
        <h2>
          <ShoppingBag size={21} />
          Purchased Products
        </h2>

        <div className="ordered-products">
          {latestOrder.items.map((item) => (
            <div className="ordered-product" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
              />

              <div className="ordered-product-info">
                <h3>{item.name}</h3>

                <p>Quantity: {item.quantity}</p>

                <p>
                  Unit Price: ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>

              <strong className="ordered-product-total">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>
      </div>

      <Link to="/" className="success-home-button">
        Continue Shopping
      </Link>

    </section>
  );
};

export default OrderSuccess;
