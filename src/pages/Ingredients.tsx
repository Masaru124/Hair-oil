import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import { ingredients } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * Individual Ingredient Card
 */
function IngredientCard({
  ingredient,
}: {
  ingredient: (typeof ingredients)[0];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-sand-100 dark:bg-charcoal-200 rounded-2xl p-8 shadow-soft dark:shadow-soft-dark hover:shadow-soft-hover dark:hover:shadow-soft transition-all duration-500"
    >
      <div className="w-16 h-16 rounded-2xl bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center mb-6">
        <span className="text-3xl text-forest-700 dark:text-sage-100">
          {ingredient.name.charAt(0)}
        </span>
      </div>

      <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-1">
        {ingredient.name}
      </h3>
      <p className="text-sm text-forest-500 dark:text-sage-300 italic mb-4">
        {ingredient.scientificName}
      </p>

      <p className="text-forest-600 dark:text-sage-200 mb-6">
        {ingredient.description}
      </p>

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
 * Ingredients page
 */
export function Ingredients() {
  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />

      <main className="pt-28">
        <section className="py-20 bg-forest-900 dark:bg-gradient-night-ritual transition-colors duration-700">
          <div className="container-premium mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              Our Ingredients
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 text-lg max-w-2xl mx-auto"
            >
              Every ingredient is carefully selected for its proven benefits and
              sourced ethically from around the world.
            </motion.p>
          </div>
        </section>

        <section className="py-20">
          <div className="container-premium mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ingredients.map((ingredient) => (
                <IngredientCard key={ingredient.id} ingredient={ingredient} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-premium bg-sand-100 dark:bg-charcoal-200 transition-colors duration-700">
          <div className="container-premium mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeading
                title="Our Quality Promise"
                subtitle="We believe in complete transparency about what goes into our products."
                variant="gold"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                {[
                  {
                    title: "Certified Organic",
                    description:
                      "All ingredients are certified organic by USDA and EU standards.",
                  },
                  {
                    title: "No Fillers",
                    description:
                      "Pure, concentrated formulas with no synthetic additives or water.",
                  },
                  {
                    title: "Third-Party Tested",
                    description:
                      "Every batch is tested by independent labs for purity and potency.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 bg-sand-200 dark:bg-charcoal-300 rounded-2xl"
                  >
                    <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-3">
                      {item.title}
                    </h3>
                    <p className="text-forest-600 dark:text-sage-200">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Ingredients;
