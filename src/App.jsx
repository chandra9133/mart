import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import FeaturedProducts from "./components/FeaturedProducts";
import PromoBanner from "./components/PromoBanner";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import Checkout from "./pages/checkout";
import OrderSuccess from "./pages/OrderSuccess";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";
import SearchResults from "./pages/SearchResults";
import Wishlist from "./pages/Wishlist";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import OrderHistory from "./pages/OrderHistory";
import OrderDetails from "./pages/OrderDetails";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <CategorySection />
              <FeaturedProducts />
              <PromoBanner />
            </>
          }
        />

        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/order-success" element={<OrderSuccess/>} />
        <Route path="/category/:categoryName"element={<CategoryPage/>}/>
        <Route path="/product/:slug"element={<ProductDetails />}/>
        <Route path="/search"element={<SearchResults />}/>
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/order-details/:orderId"element={<OrderDetails />}/>
      </Routes>

      <Footer />
    </>
  );
} 

export default App;