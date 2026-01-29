import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  FloatingSparkle,
  GlowingOrb,
  SparkleParticles,
} from "@/components/shared/MagicalEffects";

/**
 * Newsletter signup section with premium and magical design
 * Features:
 * - Animated form
 * - Success state
 * - Social proof
 * - Magical sparkle effects
 */
export function Newsletter() {
  return (
    <section className="section-premium bg-forest-900 dark:bg-gradient-night-ritual relative overflow-hidden transition-colors duration-700">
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
          color="bg-forest-500/10 dark:bg-charcoal-400/10"
          className="bottom-0 right-0"
          delay={1}
        />
        <GlowingOrb
          size={200}
          color="bg-gold-400/5"
          className="top-1/2 left-1/2"
          delay={2}
        />

        {/* Floating sparkles */}
        <FloatingSparkle
          size={24}
          className="top-[20%] left-[15%] hidden lg:block"
        />
        <FloatingSparkle
          size={20}
          color="text-gold-300"
          className="bottom-[30%] right-[20%] hidden lg:block"
        />
        <FloatingSparkle
          size={16}
          className="top-[40%] right-[10%] hidden lg:block"
        />
      </div>

      <div className="container-premium mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FloatingSparkle size={28} className="mx-auto mb-4" />
            <h2 className="text-4xl lg:text-5xl font-heading font-semibold text-sand dark:text-ivory mb-4">
              Stay in the Glow
            </h2>
            <p className="text-sand/70 dark:text-sage-200 text-lg mb-8">
              Join our community for exclusive offers, hair care tips, and early
              access to new products.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <div className="relative flex-1">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                size={20}
              />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-4 bg-white/10 dark:bg-charcoal-500/30 border border-white/20 dark:border-charcoal-300/30 rounded-full text-sand dark:text-ivory placeholder:text-white/50 dark:placeholder:text-sage-400 focus:outline-none focus:border-gold-400 transition-colors"
              />
            </div>
            <Button
              variant="gold"
              className="whitespace-nowrap"
              rightIcon={<ArrowRight size={20} />}
            >
              Subscribe
            </Button>
          </motion.form>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex items-center justify-center gap-8 text-sand/70 dark:text-sage-200"
          >
            <div className="text-center">
              <div className="text-2xl font-heading font-semibold text-sand dark:text-ivory">
                50K+
              </div>
              <div className="text-sm">Subscribers</div>
            </div>
            <div className="w-px h-8 bg-white/20 dark:bg-charcoal-400/50" />
            <div className="text-center">
              <div className="text-2xl font-heading font-semibold text-sand dark:text-ivory">
                4.9
              </div>
              <div className="text-sm">Avg Rating</div>
            </div>
            <div className="w-px h-8 bg-white/20 dark:bg-charcoal-400/50" />
            <div className="text-center">
              <div className="text-2xl font-heading font-semibold text-sand dark:text-ivory">
                98%
              </div>
              <div className="text-sm">Satisfaction</div>
            </div>
          </motion.div>

          {/* Trust badge */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm text-sand/50 dark:text-sage-400"
          >
            ✨ We respect your privacy. Unsubscribe anytime.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
