import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Header from "@/components/layout/Header";
import { howItWorksSteps } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { RitualTimeline } from "@/components/magic/RitualTimeline";
import {
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
  HerbsAnimation,
} from "@/components/shared/MagicalEffects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * HowItWorks page with ritual timeline
 * Features:
 * - Scroll-triggered timeline animations
 * - Magical background effects
 * - Pro tips section
 * - Calm, ceremonial feel
 */
export function HowItWorks() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />

      <main className="pt-28">
        {/* Hero Section */}
        <section className="py-20 bg-forest-900 dark:bg-gradient-night-ritual relative overflow-hidden transition-colors duration-700">
          {/* Magical Background Effects */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <SparkleParticles count={20} />
            <GlowingOrb
              size={400}
              color="bg-gold-500/10"
              className="top-0 left-0"
            />
            <GlowingOrb
              size={300}
              color="bg-forest-500/10"
              className="bottom-0 right-0"
              delay={1}
            />

            {/* Floating herbs */}
            <motion.div
              className="absolute left-[5%] top-[30%] opacity-20 hidden lg:block"
              animate={
                reducedMotion ? {} : { y: [0, -20, 0], rotate: [0, 5, -5, 0] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <HerbsAnimation className="w-32 h-32" />
            </motion.div>

            <motion.div
              className="absolute right-[10%] bottom-[20%] opacity-15 hidden lg:block"
              animate={
                reducedMotion ? {} : { y: [0, 15, 0], rotate: [0, -3, 3, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <HerbsAnimation className="w-24 h-24" />
            </motion.div>

            <FloatingSparkle
              size={24}
              className="top-[25%] right-[25%] hidden lg:block"
            />
            <FloatingSparkle
              size={20}
              color="text-gold-300"
              className="bottom-[35%] left-[20%] hidden lg:block"
            />
          </div>

          <div className="container-premium mx-auto text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              Your Hair Ritual
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 text-lg max-w-2xl mx-auto"
            >
              Transform your hair care into a luxurious wellness ritual with
              these simple, sacred steps.
            </motion.p>
          </div>
        </section>

        {/* Ritual Timeline Section */}
        <section className="py-20">
          <div className="container-premium mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <FloatingSparkle size={24} className="mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-heading font-semibold text-forest-900 dark:text-ivory mb-4">
                The Four Steps
              </h2>
              <p className="text-forest-600 dark:text-sage-200 max-w-xl mx-auto">
                Each step is designed to nourish not just your hair, but your
                spirit.
              </p>
            </motion.div>

            {/* Timeline with icons */}
            <RitualTimeline
              steps={howItWorksSteps.map((step) => ({
                id: step.id,
                title: step.title,
                description: step.description,
                duration: step.duration,
                icon: <span className="font-heading font-bold">{step.id}</span>,
              }))}
            />
          </div>
        </section>

        {/* Pro Tips Section */}
        <section className="section-premium bg-sand-100 dark:bg-charcoal-200 transition-colors duration-700">
          <div className="container-premium mx-auto">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <Sparkles className="mx-auto mb-4 text-gold-500" size={24} />
                <h2 className="text-3xl font-heading font-semibold text-forest-900 dark:text-ivory mb-4">
                  Wisdom from the Apothecary
                </h2>
                <p className="text-forest-600 dark:text-sage-200">
                  Pro tips for the most transformative results
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {[
                  {
                    tip: "Start with clean, towel-dried hair for best absorption",
                    icon: "💧",
                  },
                  {
                    tip: "Warm the oil between palms before applying",
                    icon: "✨",
                  },
                  {
                    tip: "Focus on mid-lengths and ends, not roots",
                    icon: "🌿",
                  },
                  {
                    tip: "Leave on for at least 30 minutes for deep treatment",
                    icon: "⏰",
                  },
                  {
                    tip: "Use 2-3 times per week for optimal results",
                    icon: "📅",
                  },
                  {
                    tip: "Store in a cool, dark place to preserve potency",
                    icon: "🏺",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-5 bg-sand-200 dark:bg-charcoal-300 rounded-xl"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-forest-700 dark:text-sage-100 pt-1">
                      {item.tip}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-premium bg-forest-900 dark:bg-gradient-night-ritual relative overflow-hidden transition-colors duration-700">
          {/* Magical Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <SparkleParticles count={15} />
            <GlowingOrb
              size={300}
              color="bg-gold-500/10"
              className="top-0 left-0"
            />
          </div>

          <div className="container-premium mx-auto text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              Ready to Begin Your Ritual?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 mb-8 max-w-xl mx-auto"
            >
              Start your hair wellness journey today with our premium collection
              of botanical oils.
            </motion.p>
            <Button variant="gold" size="lg">
              Shop the Collection
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HowItWorks;
