import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { testimonials } from "@/lib/data";
import {
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
} from "@/components/shared/MagicalEffects";

/**
 * Testimonials carousel with premium and magical design
 * Features:
 * - Auto-rotation
 * - Navigation arrows
 * - Smooth transitions
 * - Rating display
 * - Sparkle effects
 */
export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="section-premium bg-sand dark:bg-charcoal-200 relative overflow-hidden transition-colors duration-700">
      {/* Magical Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <SparkleParticles count={15} />
        <GlowingOrb
          size={300}
          color="bg-gold-100/20"
          className="top-[20%] left-[10%]"
        />
        <GlowingOrb
          size={200}
          color="bg-forest-100/20 dark:bg-charcoal-400/20"
          className="bottom-[20%] right-[10%]"
          delay={1}
        />
        <FloatingSparkle
          size={20}
          className="top-[30%] right-[20%] hidden lg:block"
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
            Loved by Thousands
          </h2>
          <p className="text-forest-600 dark:text-sage-200 text-lg">
            Discover what our customers have to say about their hair
            transformation journey.
          </p>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main testimonial card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-sand-100 dark:bg-charcoal-200 rounded-3xl p-8 lg:p-12 shadow-soft dark:shadow-soft-dark relative">
                    {/* Quote icon */}
                    <Quote className="absolute top-8 left-8 w-12 h-12 text-gold-200" />

                    {/* Sparkle decoration */}
                    <FloatingSparkle
                      size={16}
                      className="absolute top-6 right-6"
                    />

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={cn(
                            "fill-current",
                            i < current.rating
                              ? "text-gold-500"
                              : "text-gray-300 dark:text-charcoal-500",
                          )}
                        />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-xl lg:text-2xl text-forest-700 dark:text-sage-100 leading-relaxed mb-8 relative z-10">
                      "{current.content}"
                    </p>

                    {/* Author info */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-forest-100 dark:bg-charcoal-400 flex items-center justify-center">
                        <span className="text-forest-700 dark:text-sage-100 font-heading font-semibold text-xl">
                          {current.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-forest-900 dark:text-ivory">
                          {current.name}
                        </h4>
                        <p className="text-sm text-forest-500 dark:text-sage-300">
                          {current.role}
                        </p>
                      </div>
                    </div>

                    {/* Product used */}
                    {current.productUsed && (
                      <div className="mt-6 pt-6 border-t border-forest-200 dark:border-charcoal-400">
                        <p className="text-sm text-forest-500 dark:text-sage-300">
                          Using{" "}
                          <span className="text-forest-700 dark:text-sage-100 font-medium">
                            {current.productUsed}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation arrows */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToPrevious}
                className="w-12 h-12 rounded-full bg-sand-200 dark:bg-charcoal-300 border border-forest-200 dark:border-charcoal-400 flex items-center justify-center text-forest-700 dark:text-sage-100 hover:border-primary-300 dark:hover:border-gold-500 transition-colors"
              >
                <ChevronLeft size={24} />
              </motion.button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1);
                      setCurrentIndex(index);
                    }}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      index === currentIndex
                        ? "bg-forest-700 dark:bg-gold-500 w-8"
                        : "bg-forest-300 dark:bg-charcoal-500 hover:bg-forest-400 dark:hover:bg-charcoal-400",
                    )}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToNext}
                className="w-12 h-12 rounded-full bg-sand-200 dark:bg-charcoal-300 border border-forest-200 dark:border-charcoal-400 flex items-center justify-center text-forest-700 dark:text-sage-100 hover:border-primary-300 dark:hover:border-gold-500 transition-colors"
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
