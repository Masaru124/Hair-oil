import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";
import { products, Product } from "@/lib/data";
import { cn, formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { RatingBadge, SaleBadge, NewBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ShimmerEffect,
  SparkleBurst,
  FloatingSparkle,
} from "@/components/shared/MagicalEffects";

/**
 * ProductCard component with premium and magical botanical design
 * Features:
 * - Hover effects and animations
 * - Shimmer effect on product image
 * - Sparkle burst on add to cart
 * - Quick add to cart
 * - Badge variants (sale, new, rating)
 * - Responsive design
 * - Dark mode support
 */
interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [showSparkle, setShowSparkle] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: `cart-${product.id}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      size: product.size,
    });
    // Trigger sparkle burst
    setShowSparkle(true);
    setTimeout(() => setShowSparkle(false), 1000);
  };

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.id}`} className="block group">
        <div
          className={`
            rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-hover transition-shadow duration-300
            bg-sand-100/50 dark:bg-charcoal-200/40 dark:border dark:border-charcoal-300
          `}
        >
          {/* Image container */}
          <div
            className={`
              relative aspect-[4/5] overflow-hidden
              bg-sand-200 dark:bg-charcoal-300
            `}
          >
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Shimmer effect on hover */}
            <AnimatePresence>
              {isHovered && <ShimmerEffect className="z-10" />}
            </AnimatePresence>

            {/* Sparkle burst when adding to cart */}
            <AnimatePresence>{showSparkle && <SparkleBurst />}</AnimatePresence>

            {/* Floating sparkles on hover */}
            <AnimatePresence>
              {isHovered && (
                <>
                  <FloatingSparkle size={16} className="top-3 left-3" />
                  <FloatingSparkle
                    size={14}
                    color="text-forest-400 dark:text-sage-300"
                    className="top-5 right-3"
                  />
                  <FloatingSparkle size={12} className="bottom-3 left-3" />
                </>
              )}
            </AnimatePresence>

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {discount > 0 && <SaleBadge discount={discount} />}
              {product.isNew && !discount && <NewBadge />}
            </div>

            {/* Rating badge */}
            <div className="absolute top-3 right-3">
              <RatingBadge rating={product.rating} />
            </div>

            {/* Quick add button */}
            <motion.div
              className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ y: 20 }}
              whileHover={{ y: 0 }}
            >
              <Button
                size="sm"
                fullWidth
                leftIcon={<ShoppingBag size={16} />}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Category */}
            <p
              className={`
                text-xs uppercase tracking-wider font-medium mb-2
                text-forest-600 dark:text-sage-300
              `}
            >
              {product.category}
            </p>

            {/* Title */}
            <h3
              className={`
                font-heading text-lg font-semibold mb-2 transition-colors
                text-forest-900 dark:text-ivory
                group-hover:text-gold-muted dark:group-hover:text-gold-400
              `}
            >
              {product.name}
            </h3>

            {/* Tagline */}
            <p
              className={`
                text-sm mb-3
                text-forest-500 dark:text-sage-200
              `}
            >
              {product.tagline}
            </p>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span
                className={`
                  text-lg font-semibold
                  text-forest-900 dark:text-ivory
                `}
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span
                  className={`
                    text-sm line-through
                    text-forest-400 dark:text-sage-300
                  `}
                >
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Reviews */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={cn(
                      "fill-current",
                      i < Math.floor(product.rating)
                        ? "text-gold-500"
                        : "text-sand-400 dark:text-charcoal-400",
                    )}
                  />
                ))}
              </div>
              <span
                className={`
                  text-sm
                  text-forest-500 dark:text-sage-300
                `}
              >
                ({product.reviews})
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/**
 * ProductGrid component with grid layout
 */
export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductCard;
