import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, Check } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

/**
 * Checkout page
 */
export function Checkout() {
  const { items, subtotal, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const shipping = subtotal() > 75 ? 0 : 9.95;
  const total = subtotal() + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setIsComplete(true);
    clearCart();
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
        <Header />
        <main className="pt-28 section-premium">
          <div className="container-premium mx-auto max-w-lg text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-100 dark:bg-charcoal-400 flex items-center justify-center"
            >
              <Check size={48} className="text-green-600 dark:text-green-400" />
            </motion.div>
            <h1 className="text-3xl font-heading font-semibold text-forest-900 dark:text-ivory mb-4">
              Order Confirmed!
            </h1>
            <p className="text-forest-600 dark:text-sage-200 mb-8">
              Thank you for your purchase. You will receive an email
              confirmation shortly with your order details.
            </p>
            <Link to="/">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />

      <main className="pt-28">
        <div className="container-premium mx-auto">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-forest-500 dark:text-sage-400 hover:text-forest-700 dark:hover:text-sage-100 mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h1 className="text-3xl font-heading font-semibold text-forest-900 dark:text-ivory mb-8">
                Checkout
              </h1>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Info */}
                <section>
                  <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory mb-4">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <Input label="Email" type="email" required />
                    <Input label="Phone" type="tel" />
                  </div>
                </section>

                {/* Shipping */}
                <section>
                  <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory mb-4">
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" required />
                    <Input label="Last Name" required />
                    <div className="col-span-2">
                      <Input label="Address" required />
                    </div>
                    <Input label="City" required />
                    <Input label="State" required />
                    <Input label="ZIP Code" required />
                    <Input label="Country" required />
                  </div>
                </section>

                {/* Payment */}
                <section>
                  <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory mb-4 flex items-center gap-2">
                    <CreditCard size={20} />
                    Payment
                  </h2>
                  <div className="bg-white dark:bg-charcoal-200 rounded-xl p-6 border border-sand-300 dark:border-charcoal-400">
                    <div className="mb-4">
                      <Input
                        label="Card Number"
                        required
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Expiry" required placeholder="MM/YY" />
                      <Input label="CVC" required placeholder="123" />
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-sm text-forest-500 dark:text-sage-400">
                      <Lock size={14} />
                      Your payment is secure and encrypted
                    </div>
                  </div>
                </section>

                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  loading={isProcessing}
                >
                  Place Order - {formatPrice(total)}
                </Button>
              </form>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white dark:bg-charcoal-200 rounded-2xl p-6 shadow-sm dark:shadow-soft-dark sticky top-28">
                <h2 className="text-lg font-semibold text-forest-900 dark:text-ivory mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-forest-50 dark:bg-charcoal-400 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-forest-900 dark:text-ivory text-sm">
                          {item.name}
                        </h4>
                        <p className="text-xs text-forest-500 dark:text-sage-300">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium text-forest-900 dark:text-ivory">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-forest-200 dark:border-charcoal-400 pt-4 space-y-2">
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
                  <div className="flex justify-between font-semibold text-forest-900 dark:text-ivory text-lg pt-2 border-t border-forest-200 dark:border-charcoal-400">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Checkout;
