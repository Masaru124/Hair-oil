import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import Navigation from "./Navigation";
import { useDarkMode } from "@/hooks/useDarkMode";

/**
 * Premium Header component with scroll effect and transparent design
 * Features:
 * - Smooth scroll detection
 * - Transparent to solid transition
 * - Cart badge with animation
 * - Mobile-responsive menu
 * - Search functionality
 * - Dark mode toggle
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { openCart, totalItems } = useCartStore();
  const { isDark, toggleDarkMode } = useDarkMode();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-sand/90 dark:bg-charcoal/90 backdrop-blur-md shadow-soft dark:shadow-soft-dark"
          : "bg-transparent"
      }`}
    >
      {/* Top bar with announcements */}
      <div className="hidden lg:block bg-forest-900 dark:bg-charcoal-200 text-sand dark:text-ivory text-center py-2 text-sm">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-body"
        >
          ✨ Free shipping on orders over $75 | Use code LUXURY for 15% off
        </motion.span>
      </div>

      {/* Main header */}
      <div className="container-premium mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 10 }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-soft rounded-full flex items-center justify-center"
            >
              <span className="text-forest-900 font-heading font-bold text-xl">
                L
              </span>
            </motion.div>
            <span
              className={`font-heading text-2xl font-semibold ${
                isScrolled
                  ? "text-forest-900 dark:text-ivory"
                  : "text-forest-900 dark:text-ivory"
              }`}
            >
              Lumière
            </span>
          </Link>

          {/* Desktop Navigation */}
          <Navigation variant="desktop" />

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className={`
                p-2 rounded-full transition-all duration-500
                ${
                  isScrolled
                    ? "text-forest-700 dark:text-sage-100 hover:bg-forest-100 dark:hover:bg-charcoal-300"
                    : "text-forest-700 dark:text-sage-100 hover:bg-sand/20 dark:hover:bg-charcoal-300/30"
                }
              `}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Search button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`
                p-2 rounded-full transition-colors
                ${
                  isScrolled
                    ? "text-forest-700 dark:text-sage-100 hover:bg-forest-100 dark:hover:bg-charcoal-300"
                    : "text-forest-700 dark:text-sage-100 hover:bg-sand/20 dark:hover:bg-charcoal-300/30"
                }
              `}
            >
              <Search size={20} />
            </motion.button>

            {/* Cart button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={openCart}
              className={`
                relative p-2 rounded-full transition-colors
                ${
                  isScrolled
                    ? "text-forest-700 dark:text-sage-100 hover:bg-forest-100 dark:hover:bg-charcoal-300"
                    : "text-forest-700 dark:text-sage-100 hover:bg-sand/20 dark:hover:bg-charcoal-300/30"
                }
              `}
            >
              <ShoppingBag size={20} />
              {totalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {totalItems()}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`
                lg:hidden p-2 rounded-full transition-colors
                ${
                  isScrolled
                    ? "text-forest-700 dark:text-sage-100 hover:bg-forest-100 dark:hover:bg-charcoal-300"
                    : "text-forest-700 dark:text-sage-100 hover:bg-sand/20 dark:hover:bg-charcoal-300/30"
                }
              `}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-sand dark:bg-charcoal border-t border-forest-100 dark:border-charcoal-300 overflow-hidden"
          >
            <div className="container-premium mx-auto py-4">
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  placeholder="Search for products, ingredients, or articles..."
                  className="flex-1 px-4 py-3 bg-white dark:bg-charcoal-200 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-500 text-forest-900 dark:text-ivory placeholder:text-forest-400 dark:placeholder:text-sage-300"
                  autoFocus
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-forest-800 dark:bg-charcoal-200 text-sand dark:text-ivory rounded-full font-medium hover:bg-forest-700 dark:hover:bg-charcoal-300 transition-colors"
                >
                  Search
                </motion.button>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-forest-600 dark:text-sage-200 hover:text-forest-800 dark:hover:text-ivory"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-sand dark:bg-charcoal border-t border-forest-100 dark:border-charcoal-300 overflow-hidden"
          >
            <Navigation variant="mobile" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
