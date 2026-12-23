
import { Link, useParams } from "react-router-dom";
import {
  Package,
  MapPin,
  CalendarDays,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/order-details.css";

const OrderDetails = () => {
  const { orderId } = useParams();
  const { orders } = useCart();

  const order = orders.find(
    (item) => item.orderId === orderId
  );

  if (!order) {
    return (
      <section className="order-details-page">
        <div className="order-not-found">
          <Package size={55} />

          <h1>Order Not Found</h1>

          <p>
            We couldn't find the order you're looking for.
          </p>

          <Link to="/orders" className="back-orders-button">
            Back to Orders
          </Link>
        </div>
      </section>
    );
  }

  const customer = order.customer;

  return (
    <section className="order-details-page">
      <div className="order-details-header">
        <div>
          <h1>Order Details</h1>
          <p>Order ID: {order.orderId}</p>
        </div>

        <span className="order-details-status">
          {order.status}
        </span>
      </div>

      {/* Order Information */}
      <div className="order-details-section">
        <h2>
          <Package size={21} />
          Order Information
        </h2>

        <div className="order-info-grid">
          <div>
            <span>Order ID</span>
            <strong>{order.orderId}</strong>
          </div>

          <div>
            <span>
              <CalendarDays size={15} />
              Order Date
            </span>
            <strong>{order.orderDate}</strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{order.paymentMethod}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong>{order.status}</strong>
          </div>
        </div>
      </div>

      {/* Delivery Information */}
      <div className="order-details-section">
        <h2>
          <MapPin size={21} />
          Delivery Information
        </h2>

        <div className="delivery-info">
          <p><strong>{customer.fullName}</strong></p>
          <p>{customer.email}</p>
          <p>{customer.phone}</p>
          <p>
            {customer.address}, {customer.city} - {customer.pinCode}
          </p>
        </div>
      </div>

      {/* Purchased Products */}
      <div className="order-details-section">
        <h2>
          <ShoppingBag size={21} />
          Purchased Products
        </h2>

        <div className="order-details-products">
          {order.items.map((item) => (
            <div className="order-details-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="order-details-product-info">
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Unit Price: ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>

              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>

        <div className="order-details-total">
          <span>Total Amount</span>
          <strong>
            ₹{order.totalPrice.toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      <Link to="/orders" className="back-orders-button">
        Back to Orders
      </Link>
    </section>
  );
};

export default OrderDetails;
