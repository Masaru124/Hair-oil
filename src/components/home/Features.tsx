import { motion } from "framer-motion";
import { Leaf, Heart, Globe, Sparkles, Droplets, Sun } from "lucide-react";
import Card from "@/components/ui/Card";
import {
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
} from "@/components/shared/MagicalEffects";

/**
 * Features section showcasing product benefits with magical effects
 * Features:
 * - Staggered animations
 * - Icon animations
 * - Responsive grid
 * - Premium card design
 * - Sparkle effects
 */
const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    description:
      "Every ingredient is sourced from certified organic farms with no synthetic additives.",
  },
  {
    icon: Heart,
    title: "Cruelty-Free",
    description:
      "We never test on animals. Our products are certified by Leaping Bunny.",
  },
  {
    icon: Globe,
    title: "Sustainable",
    description:
      "Ethically harvested ingredients that support local communities and protect the planet.",
  },
  {
    icon: Sparkles,
    title: "Scientific",
    description:
      "Formulated by experts and tested for proven results and safety.",
  },
  {
    icon: Droplets,
    title: "Cold-Pressed",
    description:
      "Ingredients are extracted using traditional cold-press methods to preserve nutrients.",
  },
  {
    icon: Sun,
    title: "Solar Energy",
    description: "Our products are manufactured using renewable solar energy.",
  },
];

export function Features() {
  return (
    <section className="section-premium bg-sand dark:bg-charcoal-200 relative overflow-hidden transition-colors duration-700">
      {/* Magical Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <SparkleParticles count={20} />
        <GlowingOrb
          size={400}
          color="bg-forest-100/20"
          className="top-0 left-0 dark:bg-charcoal-400/20"
        />
        <GlowingOrb
          size={300}
          color="bg-gold-100/15"
          className="bottom-0 right-0"
          delay={1}
        />
      </div>

      <div className="container-premium mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <FloatingSparkle size={24} className="mx-auto mb-4" />
          <h2 className="text-4xl lg:text-5xl font-heading font-semibold text-forest-900 dark:text-ivory mb-4">
            Nature's Best, Perfected
          </h2>
          <p className="text-forest-600 dark:text-sage-200 text-lg">
            Our commitment to quality means every bottle contains the purest
            ingredients, responsibly sourced and expertly crafted.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="h-full text-center group relative">
                {/* Floating sparkle on hover */}
                <FloatingSparkle
                  size={16}
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center group-hover:bg-gold-100 dark:group-hover:bg-charcoal-300 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <feature.icon
                    size={32}
                    className="text-forest-600 dark:text-sage-100 group-hover:text-gold-600 dark:group-hover:text-gold-300 transition-colors"
                  />
                </motion.div>
                <h3 className="text-xl font-heading font-semibold text-forest-900 dark:text-ivory mb-3">
                  {feature.title}
                </h3>
                <p className="text-forest-600 dark:text-sage-200">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
