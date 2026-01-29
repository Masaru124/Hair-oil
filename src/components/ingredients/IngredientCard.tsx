import { Ingredient } from "@/lib/data";
import { motion } from "framer-motion";

/**
 * IngredientCard component for displaying ingredient information
 * Features:
 * - Hover animations
 * - Origin badge
 * - Benefit list
 */
interface IngredientCardProps {
  ingredient: Ingredient;
}

export function IngredientCard({ ingredient }: IngredientCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-charcoal-200 rounded-2xl p-8 shadow-sm dark:shadow-soft-dark hover:shadow-premium dark:hover:shadow-soft-hover transition-all duration-500"
    >
      {/* Icon/Image placeholder */}
      <div className="w-16 h-16 rounded-2xl bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center mb-6">
        <span className="text-3xl text-forest-700 dark:text-sage-100">
          {ingredient.name.charAt(0)}
        </span>
      </div>

      {/* Name and scientific name */}
      <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-1">
        {ingredient.name}
      </h3>
      <p className="text-sm text-forest-500 dark:text-sage-300 italic mb-4">
        {ingredient.scientificName}
      </p>

      {/* Description */}
      <p className="text-forest-600 dark:text-sage-200 mb-6">
        {ingredient.description}
      </p>

      {/* Benefits */}
      <div className="space-y-2 mb-6">
        <h4 className="text-sm font-medium text-forest-800 dark:text-sage-100">
          Benefits:
        </h4>
        <ul className="space-y-1">
          {ingredient.benefits.map((benefit, index) => (
            <li
              key={index}
              className="text-sm text-forest-600 dark:text-sage-200 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      {/* Origin */}
      <div className="flex items-center gap-2 pt-4 border-t border-forest-200 dark:border-charcoal-400">
        <span className="text-xs text-forest-500 dark:text-sage-400">
          Origin:
        </span>
        <span className="text-sm font-medium text-forest-700 dark:text-sage-100">
          {ingredient.origin}
        </span>
      </div>
    </motion.div>
  );
}

/**
 * IngredientsGrid component
 */
export function IngredientsGrid({
  ingredients,
}: {
  ingredients: typeof import("@/lib/data").ingredients;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {ingredients.map((ingredient) => (
        <IngredientCard key={ingredient.id} ingredient={ingredient} />
      ))}
    </div>
  );
}

export default IngredientCard;
