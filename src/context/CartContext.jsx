
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("emart-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("emart-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [latestOrder, setLatestOrder] = useState(() => {
    const savedOrder = localStorage.getItem("emart-latest-order");
    return savedOrder ? JSON.parse(savedOrder) : null;
  });

  // Store all orders
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("emart-orders");

    if (savedOrders) {
      return JSON.parse(savedOrders);
    }

    const oldOrder = localStorage.getItem("emart-latest-order");

    return oldOrder ? [JSON.parse(oldOrder)] : [];
  });

  useEffect(() => {
    localStorage.setItem("emart-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(
      "emart-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  useEffect(() => {
    if (latestOrder) {
      localStorage.setItem(
        "emart-latest-order",
        JSON.stringify(latestOrder)
      );
    }
  }, [latestOrder]);

  useEffect(() => {
    localStorage.setItem("emart-orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, action) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) => {
          if (item.id === productId) {
            const newQuantity =
              action === "increase"
                ? item.quantity + 1
                : item.quantity - 1;

            return { ...item, quantity: newQuantity };
          }

          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleWishlist = (product) => {
    setWishlistItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return previousItems.filter(
          (item) => item.id !== product.id
        );
      }

      return [...previousItems, product];
    });
  };

  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };

  const placeOrder = (customerDetails) => {
    if (cartItems.length === 0) {
      return null;
    }

    const totalPrice = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = {
      orderId: `EMART-${Date.now()}`,
      customer: customerDetails,
      items: [...cartItems],
      totalPrice,
      paymentMethod: "Cash on Delivery",
      orderDate: new Date().toLocaleString("en-IN"),
      status: "Order Placed",
    };

    setLatestOrder(order);

    // Add new order without deleting previous orders
    setOrders((previousOrders) => [
      order,
      ...previousOrders,
    ]);

    setCartItems([]);

    return order;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlistItems,
        latestOrder,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        isWishlisted,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
