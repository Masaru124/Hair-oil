import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Sparkles, Leaf, Droplets } from "lucide-react";

interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  benefits: string[];
  origin: string;
  aroma?: string;
}

interface FloatingIngredientCardProps {
  ingredient: Ingredient;
  className?: string;
}

/**
 * FloatingIngredientCard - Enhanced ingredient card with magical hover effects
 * Features:
 * - Floating animation on hover
 * - Golden glow effect
 * - Story reveal on hover
 * - Botanical border decoration
 */
export function FloatingIngredientCard({
  ingredient,
  className = "",
}: FloatingIngredientCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("relative", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={reducedMotion ? {} : { y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Golden glow effect */}
      <motion.div
        className={cn(
          "absolute -inset-1 rounded-2xl blur-xl opacity-0 transition-opacity duration-500",
          "bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500",
        )}
        animate={{ opacity: isHovered && !reducedMotion ? 0.4 : 0 }}
      />

      {/* Animated border */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, transparent 0%, rgba(200, 162, 77, 0.3) 25%, rgba(200, 162, 77, 0.6) 50%, rgba(200, 162, 77, 0.3) 75%, transparent 100%)`,
            backgroundSize: "200% 200%",
            padding: "1px",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
          }}
          animate={
            isHovered
              ? { backgroundPosition: ["0% 0%", "100% 100%"] }
              : { backgroundPosition: ["100% 0%", "0% 100%"] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Main card */}
      <div
        className={cn(
          "relative h-full bg-sand-100 dark:bg-charcoal-200 rounded-2xl p-8",
          "shadow-soft dark:shadow-soft-dark transition-all duration-500",
          "border border-forest-200/50 dark:border-charcoal-300/50",
        )}
      >
        {/* Floating animation effect */}
        {!reducedMotion && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            animate={{
              y: isHovered ? -2 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Background shimmer */}
            <div
              className={cn(
                "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500",
                "bg-gradient-to-br from-gold-500/10 to-transparent",
              )}
              style={{
                background: `radial-gradient(circle at ${isHovered ? "50% 0%" : "50% 50%"}, rgba(200, 162, 77, 0.15), transparent 60%)`,
              }}
            />
          </motion.div>
        )}

        {/* Header with icon */}
        <div className="relative z-10">
          <motion.div
            className="relative w-16 h-16 mx-auto mb-6"
            animate={reducedMotion ? {} : { y: isHovered ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Icon background */}
            <div
              className={cn(
                "absolute inset-0 rounded-2xl bg-gradient-to-br from-forest-100 to-forest-200",
                "dark:from-charcoal-400 dark:to-charcoal-300",
                "flex items-center justify-center",
              )}
            >
              <Leaf size={28} className="text-forest-600 dark:text-sage-100" />
            </div>

            {/* Sparkle accent */}
            <AnimatePresence>
              {isHovered && !reducedMotion && (
                <motion.div
                  className="absolute -top-1 -right-1"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 45 }}
                >
                  <Sparkles size={16} className="text-gold-500" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Name and scientific name */}
          <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory text-center mb-1">
            {ingredient.name}
          </h3>
          <p className="text-sm text-forest-500 dark:text-sage-300 italic text-center mb-4">
            {ingredient.scientificName}
          </p>

          {/* Origin badge */}
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gold-pale text-gold-muted dark:bg-charcoal-300 dark:text-gold-300">
              <Droplets size={12} />
              {ingredient.origin}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-forest-600 dark:text-sage-200 text-center mb-6 relative z-10">
          {ingredient.description}
        </p>

        {/* Aroma story reveal */}
        <AnimatePresence>
          {isHovered && ingredient.aroma && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div
                className={cn(
                  "p-4 rounded-xl mb-4 text-center",
                  "bg-gradient-to-br from-gold-100/50 to-transparent",
                  "dark:from-charcoal-400/50 dark:to-transparent",
                )}
              >
                <p className="text-sm text-forest-700 dark:text-sage-100">
                  <span className="font-medium text-gold-600 dark:text-gold-400">
                    Aroma:{" "}
                  </span>
                  {ingredient.aroma}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Benefits list */}
        <div className="space-y-2 relative z-10">
          <h4 className="text-sm font-medium text-forest-800 dark:text-sage-100 mb-3">
            Benefits:
          </h4>
          <ul className="space-y-2">
            {ingredient.benefits.map((benefit, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-2 text-sm text-forest-600 dark:text-sage-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 flex-shrink-0" />
                {benefit}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Decorative flourish */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <motion.div
            className="h-px w-8 bg-gradient-to-r from-transparent to-gold-500/50"
            animate={reducedMotion ? {} : { width: isHovered ? 32 : 16 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-gold-500"
            animate={reducedMotion ? {} : { scale: isHovered ? 1.5 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500/50"
            animate={reducedMotion ? {} : { width: isHovered ? 32 : 16 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * IngredientsGrid with stagger animation
 */
export function IngredientsGrid({
  ingredients,
  className = "",
}: {
  ingredients: Ingredient[];
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
        className,
      )}
    >
      {ingredients.map((ingredient, index) => (
        <motion.div
          key={ingredient.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.5,
            delay: reducedMotion ? 0 : index * 0.1,
          }}
        >
          <FloatingIngredientCard ingredient={ingredient} />
        </motion.div>
      ))}
    </div>
  );
}

export default {
  FloatingIngredientCard,
  IngredientsGrid,
};
