import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";

/**
 * Cart page
 */
export function Cart() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } =
    useCartStore();

  const shipping = subtotal() > 75 ? 0 : 9.95;
  const total = subtotal() + shipping;

  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      {/* Header */}
      <header className="bg-forest-900 dark:bg-gradient-night-ritual py-12 transition-colors duration-700">
        <div className="container-premium mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-heading font-semibold text-sand dark:text-ivory mb-4"
          >
            Your Cart
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sand/70 dark:text-sage-200"
          >
            Review your items and proceed to checkout
          </motion.p>
        </div>
      </header>

      <main className="py-12">
        <div className="container-premium mx-auto">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="w-32 h-32 mx-auto mb-8 rounded-full bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center"
              >
                <ShoppingBag
                  size={56}
                  className="text-forest-400 dark:text-sage-200"
                />
              </motion.div>
              <h2 className="text-2xl font-heading font-semibold text-forest-900 dark:text-ivory mb-4">
                Your cart is empty
              </h2>
              <p className="text-forest-500 dark:text-sage-300 mb-8 max-w-md mx-auto">
                Discover our collection of premium organic hair oils and start
                your hair wellness journey.
              </p>
              <Link to="/products">
                <Button size="lg">Shop Now</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory">
                    {items.length} Items
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-sm text-forest-500 dark:text-sage-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>

                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-6 p-6 bg-sand-100 dark:bg-charcoal-200 rounded-2xl shadow-soft dark:shadow-soft-dark"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-white dark:bg-charcoal-400 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold text-forest-900 dark:text-ivory">
                        {item.name}
                      </h3>
                      <p className="text-sm text-forest-500 dark:text-sage-300">
                        {item.size}
                      </p>
                      <p className="text-gold-600 dark:text-gold-400 font-semibold mt-2">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-forest-400 dark:text-sage-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-10 h-10 rounded-full bg-white dark:bg-charcoal-400 flex items-center justify-center hover:bg-forest-200 dark:hover:bg-charcoal-500 transition-colors"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="w-10 text-center font-medium text-forest-800 dark:text-sage-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-10 h-10 rounded-full bg-white dark:bg-charcoal-400 flex items-center justify-center hover:bg-forest-200 dark:hover:bg-charcoal-500 transition-colors"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-sand-100 dark:bg-charcoal-200 rounded-2xl p-6 shadow-soft dark:shadow-soft-dark sticky top-28">
                  <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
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
                    <div className="flex justify-between font-semibold text-forest-900 dark:text-ivory text-lg pt-4 border-t border-forest-200 dark:border-charcoal-400">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  {subtotal() < 75 && (
                    <div className="bg-forest-100 dark:bg-charcoal-400 rounded-xl p-4 mb-6">
                      <p className="text-sm text-forest-700 dark:text-sage-100">
                        Add {formatPrice(75 - subtotal())} more for free
                        shipping!
                      </p>
                      <div className="mt-2 h-2 bg-forest-200 dark:bg-charcoal-500 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(subtotal() / 75) * 100}%` }}
                          transition={{ duration: 0.5 }}
                          className="h-full bg-gold-500"
                        />
                      </div>
                    </div>
                  )}

                  <Link to="/checkout">
                    <Button fullWidth size="lg">
                      Proceed to Checkout
                    </Button>
                  </Link>

                  <Link
                    to="/products"
                    className="block text-center mt-4 text-sm text-forest-500 dark:text-sage-400 hover:text-forest-700 dark:hover:text-sage-100 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Cart;
