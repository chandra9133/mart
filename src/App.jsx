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
      </Routes>

      <Footer />
    </>
  );
} 

export default App;