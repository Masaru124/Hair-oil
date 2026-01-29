import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Ingredients from "./pages/Ingredients";
import HowItWorks from "./pages/HowItWorks";
import Blog from "./pages/Blog";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

// Magical Effects
import { MagicalBackground } from "@/components/shared/MagicalEffects";
import { GrainOverlay } from "@/components/shared/GrainOverlay";

// Dark Mode Hook
import { useDarkMode } from "@/hooks/useDarkMode";

/**
 * App component with routing and magical effects
 * Features:
 * - Page transitions
 * - Cart drawer
 * - Smooth scrolling
 * - Global magical background effects
 * - Grain overlay texture
 * - Dark mode toggle with Night Ritual theme
 */
function App() {
  const location = useLocation();
  // Call useDarkMode for side effects (applies dark class to document)
  // The actual dark mode state is managed by the hook
  useDarkMode();

  return (
    <div
      className={`
        min-h-screen relative
        bg-sand text-forest-900
        dark:bg-charcoal dark:text-sage
        transition-colors duration-700
      `}
    >
      {/* Grain Overlay - adds subtle texture for luxury feel */}
      <GrainOverlay intensity="medium" />

      {/* Global Magical Background - only show on main content pages */}
      {location.pathname !== "/cart" && location.pathname !== "/checkout" && (
        <MagicalBackground showHerbs={true} />
      )}

      <Header />
      <CartDrawer />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </AnimatePresence>

      {/* Hide Footer on cart and checkout pages */}
      {location.pathname !== "/cart" && location.pathname !== "/checkout" && (
        <Footer />
      )}
    </div>
  );
}

export default App;
