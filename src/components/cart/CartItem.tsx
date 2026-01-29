import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/**
 * CartItem component for displaying individual cart items
 * Features:
 * - Quantity controls
 * - Remove functionality
 * - Smooth animations
 */
export function CartItem() {
  const { items, updateQuantity, removeItem } = useCartStore();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex gap-4 p-4 bg-white dark:bg-charcoal-200 rounded-xl shadow-sm dark:shadow-soft-dark"
          >
            {/* Image */}
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-forest-50 dark:bg-charcoal-400 flex-shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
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

            {/* Quantity controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-charcoal-400 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-charcoal-500 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center font-medium text-forest-800 dark:text-sage-100">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-charcoal-400 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-charcoal-500 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Remove button */}
            <button
              onClick={() => removeItem(item.id)}
              className="p-2 text-gray-400 dark:text-sage-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * CartSummary component for displaying order summary
 */
export function CartSummary() {
  const { items, subtotal, clearCart } = useCartStore();
  const shipping = subtotal() > 75 ? 0 : 9.95;
  const total = subtotal() + shipping;

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-charcoal-200 rounded-2xl p-6 shadow-sm dark:shadow-soft-dark">
      <h3 className="font-heading text-lg font-semibold text-forest-900 dark:text-ivory mb-6">
        Order Summary
      </h3>

      {/* Summary items */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-forest-600 dark:text-sage-200">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal())}</span>
        </div>
        <div className="flex justify-between text-forest-600 dark:text-sage-200">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="border-t border-forest-200 dark:border-charcoal-400 pt-3 flex justify-between font-semibold text-forest-900 dark:text-ivory">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {/* Free shipping notice */}
      {subtotal() < 75 && (
        <div className="bg-forest-50 dark:bg-charcoal-400 rounded-lg p-3 mb-6 text-sm text-forest-700 dark:text-sage-100">
          Add {formatPrice(75 - subtotal())} more for free shipping!
        </div>
      )}

      {/* Checkout button */}
      <Button fullWidth size="lg">
        Proceed to Checkout
      </Button>

      {/* Clear cart */}
      <button
        onClick={clearCart}
        className="w-full mt-4 text-sm text-forest-500 dark:text-sage-400 hover:text-forest-700 dark:hover:text-sage-100 transition-colors"
      >
        Clear Cart
      </button>
    </div>
  );
}

/**
 * EmptyCart component
 */
export function EmptyCart() {
  return (
    <div className="text-center py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-24 h-24 mx-auto mb-6 rounded-full bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center"
      >
        <ShoppingBag size={40} className="text-forest-400 dark:text-sage-200" />
      </motion.div>
      <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-2">
        Your cart is empty
      </h3>
      <p className="text-forest-500 dark:text-sage-300 mb-6">
        Discover our collection of luxury hair oils
      </p>
      <Button variant="secondary">Shop Now</Button>
    </div>
  );
}

export default CartItem;
