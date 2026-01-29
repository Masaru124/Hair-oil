import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  Star,
  Truck,
  Shield,
  Leaf,
} from "lucide-react";
import { products } from "@/lib/data";
import { cn, formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { Badge, Tag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import {
  OilDropAnimation,
  HerbsAnimation,
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
  ShimmerEffect,
} from "@/components/shared/MagicalEffects";

/**
 * ProductDetail component with detailed product information and magical effects
 * Features:
 * - Image gallery with shimmer effects
 * - Quantity selector
 * - Add to cart with sparkle burst
 * - Ingredients list
 * - Reviews section
 * - Lottie animations
 */
export function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<
    "description" | "ingredients" | "howToUse"
  >("description");
  const [isAnimating, setIsAnimating] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sand dark:bg-charcoal">
        <p className="text-forest-500 dark:text-sage-400">Product not found</p>
      </div>
    );
  }

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = () => {
    addItem({
      id: `cart-${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      size: product.size,
    });
    setIsAnimating(true);
    openCart();
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <section className="section-premium bg-white dark:bg-charcoal pt-28 relative overflow-hidden transition-colors duration-700">
      {/* Magical Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Oil drop animation */}
        <div className="absolute left-[5%] top-[30%] opacity-10 hidden lg:block">
          <OilDropAnimation className="w-48 h-48" />
        </div>

        {/* Floating herbs */}
        <motion.div
          className="absolute right-[10%] top-[20%] opacity-30 hidden lg:block"
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <HerbsAnimation className="w-32 h-32" />
        </motion.div>

        <motion.div
          className="absolute left-[15%] bottom-[20%] opacity-20 hidden lg:block"
          animate={{ y: [0, 15, 0], rotate: [0, -3, 3, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <HerbsAnimation className="w-24 h-24" />
        </motion.div>

        {/* Glowing orbs */}
        <GlowingOrb
          size={300}
          color="bg-primary-100/30 dark:bg-gold-500/10"
          className="top-0 right-[20%]"
        />
        <GlowingOrb
          size={200}
          color="bg-gold-200/20 dark:bg-sage-500/10"
          className="top-[40%] left-0"
          delay={1}
        />

        {/* Sparkle particles */}
        <SparkleParticles count={15} />
      </div>

      <div className="container-premium mx-auto relative z-10">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-forest-500 dark:text-sage-400">
            <li>
              <a
                href="/"
                className="hover:text-forest-700 dark:hover:text-ivory"
              >
                Home
              </a>
            </li>
            <li>/</li>
            <li>
              <a
                href="/products"
                className="hover:text-forest-700 dark:hover:text-ivory"
              >
                Products
              </a>
            </li>
            <li>/</li>
            <li className="text-forest-900 dark:text-ivory font-medium">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Product main section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-forest-50 dark:bg-charcoal-400 relative">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full object-cover"
              />

              {/* Shimmer effect */}
              <ShimmerEffect />

              {/* Floating sparkles */}
              <FloatingSparkle size={24} className="top-[10%] right-[10%]" />
              <FloatingSparkle
                size={18}
                color="text-primary-400"
                className="bottom-[15%] left-[10%]"
              />

              {discount > 0 && (
                <div className="absolute top-4 left-4">
                  <Badge variant="gold" size="md">
                    -{discount}% OFF
                  </Badge>
                </div>
              )}

              {/* Sparkle burst animation when added */}
              <AnimatePresence>
                {isAnimating && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-white/50"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ scale: 1.5, rotate: 180 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Star size={48} className="text-gold-500 fill-gold-500" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors",
                    selectedImage === index
                      ? "border-gold-500"
                      : "border-transparent dark:border-charcoal-400",
                  )}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div>
            {/* Category & badges */}
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="primary">{product.category}</Badge>
              {product.isBestSeller && (
                <Badge variant="gold">Best Seller</Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl font-heading font-semibold text-forest-900 dark:text-ivory mb-3">
              {product.name}
            </h1>

            {/* Tagline */}
            <p className="text-xl text-forest-500 dark:text-sage-300 mb-4">
              {product.tagline}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={cn(
                      "fill-current",
                      i < Math.floor(product.rating)
                        ? "text-gold-500"
                        : "text-gray-300 dark:text-charcoal-400",
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-forest-500 dark:text-sage-300">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-forest-900 dark:text-ivory">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-forest-400 dark:text-sage-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <Badge variant="warning">Save {discount}%</Badge>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-forest-600 dark:text-sage-200 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-medium text-forest-800 dark:text-sage-100">
                Quantity:
              </span>
              <div className="flex items-center border border-forest-200 dark:border-charcoal-400 rounded-full bg-white dark:bg-charcoal-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-forest-100 dark:hover:bg-charcoal-400 transition-colors text-forest-600 dark:text-sage-200"
                >
                  <Minus size={18} />
                </button>
                <span className="px-6 font-medium text-forest-800 dark:text-sage-100">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-forest-100 dark:hover:bg-charcoal-400 transition-colors text-forest-600 dark:text-sage-200"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 mb-8">
              <Button
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                leftIcon={<ShoppingBag size={20} />}
              >
                Add to Cart
              </Button>
              <Button variant="secondary" size="lg">
                <Heart size={20} />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm text-forest-600 dark:text-sage-200">
                <Truck
                  size={18}
                  className="text-forest-600 dark:text-gold-400"
                />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-forest-600 dark:text-sage-200">
                <Shield
                  size={18}
                  className="text-forest-600 dark:text-gold-400"
                />
                <span>Secure Pay</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-forest-600 dark:text-sage-200">
                <Leaf
                  size={18}
                  className="text-forest-600 dark:text-gold-400"
                />
                <span>100% Natural</span>
              </div>
            </div>

            {/* Size */}
            <div className="flex items-center gap-2 text-sm text-forest-500 dark:text-sage-300">
              <span>Size:</span>
              <span className="font-medium text-forest-800 dark:text-sage-100">
                {product.size}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div className="max-w-4xl mx-auto">
          {/* Tab buttons */}
          <div className="flex border-b border-forest-200 dark:border-charcoal-400 mb-8">
            {[
              { id: "description", label: "Description" },
              { id: "ingredients", label: "Ingredients" },
              { id: "howToUse", label: "How to Use" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  "px-6 py-4 font-medium transition-colors relative",
                  activeTab === tab.id
                    ? "text-forest-800 dark:text-ivory"
                    : "text-forest-500 dark:text-sage-400 hover:text-forest-700 dark:hover:text-sage-100",
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[200px]"
          >
            {activeTab === "description" && (
              <div className="prose prose-lg text-forest-600 dark:text-sage-200">
                <p>{product.description}</p>
                <ul className="mt-4 space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gold-500">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "ingredients" && (
              <div>
                <p className="text-forest-600 dark:text-sage-200 mb-4">
                  Our oils are crafted from the finest organic ingredients, each
                  selected for their unique benefits.
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ingredient, index) => (
                    <Tag key={index}>{ingredient}</Tag>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "howToUse" && (
              <div className="text-forest-600 dark:text-sage-200">
                <p className="mb-4">{product.usage}</p>
                <Card variant="glass" className="mt-6">
                  <h4 className="font-heading font-semibold text-forest-900 dark:text-ivory mb-3">
                    Pro Tips
                  </h4>
                  <ul className="space-y-2 text-sm text-forest-600 dark:text-sage-200">
                    <li>• For best results, apply to towel-dried hair</li>
                    <li>• Warm the oil between palms before applying</li>
                    <li>
                      • Leave on for 30 minutes or overnight for deep treatment
                    </li>
                    <li>• Use 2-3 times per week for optimal results</li>
                  </ul>
                </Card>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
