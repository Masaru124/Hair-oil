import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  OilDropAnimation,
  HerbsAnimation,
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
  ShimmerEffect,
  MagicalGlow,
} from "@/components/shared/MagicalEffects";
import { useDarkMode } from "@/hooks/useDarkMode";

/**
 * Hero section with premium and magical botanical design
 * Features:
 * - Animated background with oil drop and herbs
 * - Floating decorative elements
 * - Staggered text animations
 * - Premium CTA buttons
 * - Dark mode support with Night Ritual theme
 */
export function Hero() {
  const { isDark } = useDarkMode();

  return (
    <section
      className={`
        relative min-h-screen flex items-center justify-center overflow-hidden
        bg-gradient-to-b from-sand to-sand-100
        dark:from-charcoal dark:to-charcoal-100
        transition-colors duration-700
      `}
    >
      {/* Magical Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gold glow radial gradient */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? "bg-gradient-gold-ritual" : "bg-gradient-gold-radial"
          }`}
        />

        {/* Animated oil drop in background */}
        <div className="absolute right-[10%] top-[20%] opacity-15 hidden lg:block">
          <OilDropAnimation className="w-64 h-64" />
        </div>

        {/* Floating herbs decorations */}
        <motion.div
          className="absolute left-4 top-1/4 hidden lg:block"
          animate={{ y: [0, -25, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <HerbsAnimation className="w-28 h-28 opacity-50" />
        </motion.div>

        <motion.div
          className="absolute right-8 top-1/3 hidden lg:block"
          animate={{ y: [0, 20, 0], rotate: [0, -5, 5, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <HerbsAnimation className="w-24 h-24 opacity-40" />
        </motion.div>

        <motion.div
          className="absolute left-20 bottom-1/4 hidden lg:block"
          animate={{ y: [0, -15, 0], rotate: [0, 3, -3, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <HerbsAnimation className="w-20 h-20 opacity-30" />
        </motion.div>

        {/* Floating circles with shimmer */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold-200/20 dark:bg-gold-500/10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <GlowingOrb
        size={400}
        color="bg-forest-100/30 dark:bg-charcoal-300/20"
        className="top-[-10%] left-[20%]"
      />
      <GlowingOrb
        size={300}
        color="bg-gold-200/20 dark:bg-gold-500/10"
        className="top-[30%] right-[-5%]"
        delay={1}
      />
      <GlowingOrb
        size={350}
        color="bg-forest-200/20 dark:bg-charcoal-400/20"
        className="bottom-[-10%] left-[30%]"
        delay={2}
      />

      {/* Sparkle particles */}
      <SparkleParticles count={25} />

      {/* Floating sparkles decoration */}
      <FloatingSparkle
        size={24}
        className="left-[15%] top-[25%] hidden lg:block"
      />
      <FloatingSparkle
        size={20}
        color="text-forest-400 dark:text-sage-300"
        className="right-[20%] top-[40%] hidden lg:block"
      />
      <FloatingSparkle
        size={16}
        className="left-[30%] bottom-[30%] hidden lg:block"
      />

      {/* Main content */}
      <div className="container-premium mx-auto relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge with sparkle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className={`
              inline-flex items-center gap-2 px-4 py-2 backdrop-blur rounded-full text-sm mb-8 shadow-soft
              bg-sand-100/80 text-forest-700
              dark:bg-charcoal-200/50 dark:text-sage-100
            `}
          >
            <Sparkles size={16} className="text-gold-500" />
            <span>100% Organic & Natural</span>
          </motion.div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`
            text-5xl lg:text-7xl font-heading font-semibold mb-6 leading-tight
            text-forest-900 dark:text-ivory
          `}
        >
          Transform Your Hair
          <br />
          <span className="text-gold-muted dark:text-gold-400">
            Into Luxury
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`
            text-xl max-w-2xl mx-auto mb-10 font-body
            text-forest-600 dark:text-sage-200
          `}
        >
          Discover our collection of premium organic hair oils, crafted with
          nature's finest ingredients to nourish, strengthen, and transform your
          hair.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/products">
            <Button
              size="lg"
              rightIcon={<ArrowRight size={20} />}
              className="shadow-gold-glow dark:shadow-gold-glow-dark"
            >
              Shop Collection
            </Button>
          </Link>
          <Link to="/ingredients">
            <Button variant="secondary" size="lg">
              Explore Ingredients
            </Button>
          </Link>
        </motion.div>

        {/* Product Image with Magical Effects */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 relative mx-auto max-w-lg"
        >
          {/* Magical glow behind product */}
          <MagicalGlow className="scale-110" />

          {/* Product image */}
          <motion.div
            className="relative"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="/images/hero-product.png"
              alt="Premium Hair Oil Collection"
              className="w-full h-auto object-contain relative z-10 drop-shadow-2xl"
            />

            {/* Shimmer effect over image */}
            <ShimmerEffect className="z-20" />
          </motion.div>

          {/* Floating sparkles around product */}
          <FloatingSparkle size={28} className="top-[10%] left-[5%]" />
          <FloatingSparkle
            size={20}
            color="text-forest-400 dark:text-sage-300"
            className="top-[20%] right-[10%]"
          />
          <FloatingSparkle size={24} className="bottom-[20%] left-[10%]" />
          <FloatingSparkle
            size={18}
            color="text-gold-500"
            className="bottom-[10%] right-[5%]"
          />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "15+", label: "Premium Oils" },
            { value: "4.9", label: "Average Rating" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div
                className={`
                  text-3xl lg:text-4xl font-heading font-semibold
                  text-forest-800 dark:text-ivory
                `}
              >
                {stat.value}
              </div>
              <div
                className={`
                  text-sm
                  text-forest-500 dark:text-sage-300
                `}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div
          className={`
            w-6 h-10 border-2 rounded-full flex justify-center pt-2
            border-forest-300 dark:border-charcoal-300
          `}
        >
          <motion.div
            className={`
              w-1.5 h-1.5 rounded-full
              bg-forest-500 dark:bg-gold-500
            `}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
