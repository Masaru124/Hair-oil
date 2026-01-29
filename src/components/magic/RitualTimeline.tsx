import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TimelineStep {
  id: number | string;
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
}

interface RitualTimelineProps {
  steps: TimelineStep[];
  className?: string;
}

/**
 * RitualTimeline - Creates an elegant vertical timeline with scroll-triggered animations
 * Features:
 * - Animated connecting line
 * - Scroll-triggered step animations
 * - Golden accent highlights
 * - Duration badges
 */
export function RitualTimeline({ steps, className = "" }: RitualTimelineProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      {/* Vertical connecting line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 hidden lg:block">
        {/* Background line */}
        <div className="absolute inset-0 bg-gradient-to-b from-gold-500/50 to-gold-500/20 rounded-full" />

        {/* Animated progress line */}
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-gold-500 to-gold-300 rounded-full"
          initial={{ height: "0%" }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: reducedMotion ? 0 : 1.5,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Steps */}
      <div className="space-y-12">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex gap-8 relative"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: reducedMotion ? 0.2 : 0.5,
              delay: reducedMotion ? 0 : index * 0.1,
            }}
          >
            {/* Step number/icon badge */}
            <div className="flex-shrink-0 relative z-10">
              <motion.div
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center",
                  "bg-gradient-gold text-charcoal font-heading font-bold text-xl",
                  "shadow-gold-glow dark:shadow-gold-glow-dark",
                )}
                whileHover={reducedMotion ? {} : { scale: 1.1 }}
                transition={{
                  type: "spring",
                  stiffness: reducedMotion ? 0 : 300,
                  damping: reducedMotion ? 0 : 20,
                }}
              >
                {step.icon || step.id}
              </motion.div>

              {/* Pulsing ring on active step */}
              {!reducedMotion && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-gold-500"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </div>

            {/* Content card */}
            <motion.div
              className={cn(
                "flex-1 bg-sand-100 dark:bg-charcoal-200 rounded-2xl p-6 lg:p-8",
                "shadow-soft dark:shadow-soft-dark",
                "border border-forest-200/50 dark:border-charcoal-300/50",
              )}
              whileHover={reducedMotion ? {} : { y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-heading text-2xl font-semibold text-forest-900 dark:text-ivory">
                  {step.title}
                </h3>
                {!reducedMotion && (
                  <motion.div
                    className="flex items-center gap-2 text-sm text-forest-500 dark:text-sage-300 bg-forest-100 dark:bg-charcoal-400 px-3 py-1 rounded-full"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ClockIcon size={14} />
                    {step.duration}
                  </motion.div>
                )}
                {reducedMotion && (
                  <div className="flex items-center gap-2 text-sm text-forest-500 dark:text-sage-300 bg-forest-100 dark:bg-charcoal-400 px-3 py-1 rounded-full">
                    <ClockIcon size={14} />
                    {step.duration}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-forest-600 dark:text-sage-200 leading-relaxed">
                {step.description}
              </p>

              {/* Decorative flourish */}
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px flex-1 bg-gradient-to-r from-gold-500/50 to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                <div className="h-px flex-1 bg-gradient-to-l from-gold-500/50 to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/**
 * Clock icon component
 */
function ClockIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  );
}

/**
 * Horizontal Timeline for mobile
 */
export function HorizontalTimeline({
  steps,
  className = "",
}: RitualTimelineProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      {/* Horizontal connecting line */}
      <div className="absolute left-0 right-0 top-8 h-0.5">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/50 via-gold-500/20 to-gold-500/50 rounded-full" />
      </div>

      {/* Steps */}
      <div className="flex overflow-x-auto pb-8 gap-8 no-scrollbar">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex-shrink-0 w-72 relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0.2 : 0.5,
              delay: reducedMotion ? 0 : index * 0.1,
            }}
          >
            {/* Step indicator */}
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center",
                  "bg-gradient-gold text-charcoal font-heading font-bold text-xl",
                  "shadow-gold-glow dark:shadow-gold-glow-dark z-10",
                )}
              >
                {step.icon || step.id}
              </motion.div>

              {/* Content */}
              <div className="mt-4 text-center bg-sand-100 dark:bg-charcoal-200 rounded-xl p-4 w-full">
                <h3 className="font-heading font-semibold text-forest-900 dark:text-ivory mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-forest-600 dark:text-sage-200 mb-2">
                  {step.description.substring(0, 80)}...
                </p>
                <span className="text-xs text-gold-500 font-medium">
                  {step.duration}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default {
  RitualTimeline,
  HorizontalTimeline,
};
