
import { Link } from "react-router-dom";
import { Package, ShoppingBag, CalendarDays } from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/order-history.css";

const OrderHistory = () => {
    const { orders } = useCart();

    if (orders.length === 0) {
        return (
            <section className="order-history-page">
                <div className="order-history-empty">
                    <Package size={55} />

                    <h1>No Orders Yet</h1>

                    <p>
                        You haven't placed any orders with E-Mart.
                    </p>

                    <Link to="/" className="order-history-button">
                        Start Shopping
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="order-history-page">
            <div className="order-history-header">
                <h1>My Orders</h1>
                <p>View your previous purchases and order details.</p>
            </div>

            <div className="order-history-list">
                {orders.map((order) => (
                    <article className="history-order-card" key={order.orderId}>
                        <div className="history-order-header">
                            <div>
                                <span>Order ID</span>
                                <strong>{order.orderId}</strong>
                            </div>

                            <span className="history-order-status">
                                {order.status}
                            </span>
                        </div>

                        <div className="history-order-meta">
                            <p>
                                <CalendarDays size={16} />
                                {order.orderDate}
                            </p>

                            <p>
                                <ShoppingBag size={16} />
                                {order.items.reduce(
                                    (total, item) => total + item.quantity,
                                    0
                                )}{" "}
                                items
                            </p>
                        </div>

                        <div className="history-order-products">
                            {order.items.map((item) => (
                                <div
                                    className="history-order-product"
                                    key={item.id}
                                >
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
                        </div>

                        <div className="history-order-footer">
                            <div className="history-order-total">
                                <span>Total Amount</span>

                                <strong>
                                    ₹{order.totalPrice.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <Link
                                to={`/order-details/${order.orderId}`}
                                className="view-order-button"
                            >
                                View Details
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default OrderHistory;
