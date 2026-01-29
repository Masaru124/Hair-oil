import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";

/**
 * CartDrawer component - slides in from the right
 */
export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } =
    useCartStore();

  const shipping = subtotal() > 75 ? 0 : 9.95;
  const total = subtotal() + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-sand dark:bg-charcoal-200 z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-forest-200 dark:border-charcoal-400">
              <h2 className="text-xl font-heading font-semibold text-forest-900 dark:text-ivory flex items-center gap-2">
                <ShoppingBag size={20} />
                Your Cart ({items.length})
              </h2>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-forest-100 dark:hover:bg-charcoal-400 rounded-full transition-colors text-forest-700 dark:text-sage-100"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center"
                  >
                    <ShoppingBag
                      size={40}
                      className="text-forest-400 dark:text-sage-200"
                    />
                  </motion.div>
                  <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-forest-500 dark:text-sage-300 mb-6">
                    Discover our collection of luxury hair oils
                  </p>
                  <Button variant="secondary" onClick={closeCart}>
                    Shop Now
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 p-4 bg-forest-100 dark:bg-charcoal-300 rounded-xl"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-white dark:bg-charcoal-400 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-forest-900 dark:text-ivory truncate">
                            {item.name}
                          </h4>
                          <p className="text-sm text-forest-500 dark:text-sage-300">
                            {item.size}
                          </p>
                          <p className="text-gold-600 dark:text-gold-400 font-semibold mt-1">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-forest-400 dark:text-sage-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="w-7 h-7 rounded-full bg-white dark:bg-charcoal-400 flex items-center justify-center hover:bg-forest-200 dark:hover:bg-charcoal-500 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-sm font-medium text-forest-800 dark:text-sage-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="w-7 h-7 rounded-full bg-white dark:bg-charcoal-400 flex items-center justify-center hover:bg-forest-200 dark:hover:bg-charcoal-500 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-forest-200 dark:border-charcoal-400 p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-forest-600 dark:text-sage-200">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal())}</span>
                  </div>
                  <div className="flex justify-between text-forest-600 dark:text-sage-200">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-forest-900 dark:text-ivory pt-2 border-t border-forest-200 dark:border-charcoal-400">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {subtotal() < 75 && (
                  <div className="bg-forest-100 dark:bg-charcoal-400 rounded-lg p-3 text-sm text-forest-700 dark:text-sage-100">
                    Add {formatPrice(75 - subtotal())} more for free shipping!
                  </div>
                )}

                <Link to="/checkout" onClick={closeCart}>
                  <Button
                    fullWidth
                    size="lg"
                    rightIcon={<ArrowRight size={18} />}
                  >
                    Checkout
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
