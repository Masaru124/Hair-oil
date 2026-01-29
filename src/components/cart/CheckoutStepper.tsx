import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export type CheckoutStep = "cart" | "shipping" | "payment" | "confirmation";

interface CheckoutStepperProps {
  currentStep: CheckoutStep;
  onStepClick?: (step: CheckoutStep) => void;
  className?: string;
}

/**
 * CheckoutStepper - Creates a calm, ritual-like checkout progress indicator
 * Features:
 * - Gentle step transitions
 * - Gold accent highlights
 * - Animated completion checkmarks
 * - Soft shadows and glow effects
 */
export function CheckoutStepper({
  currentStep,
  onStepClick,
  className = "",
}: CheckoutStepperProps) {
  const reducedMotion = useReducedMotion();

  const steps: { key: CheckoutStep; label: string; icon: React.ReactNode }[] = [
    {
      key: "cart",
      label: "Your Ritual",
      icon: <ShoppingBagIcon size={20} />,
    },
    {
      key: "shipping",
      label: "Where to Send",
      icon: <MapPinIcon size={20} />,
    },
    {
      key: "payment",
      label: "Complete",
      icon: <LockIcon size={20} />,
    },
    {
      key: "confirmation",
      label: "Blessing",
      icon: <SparkleIcon size={20} />,
    },
  ];

  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className={cn("w-full", className)}>
      {/* Progress bar background */}
      <div className="relative mb-8">
        {/* Track */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 bg-forest-200 dark:bg-charcoal-400 rounded-full" />

        {/* Progress fill */}
        <motion.div
          className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-gradient-to-r from-gold-500 to-gold-300 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.5,
            ease: "easeInOut",
          }}
        />

        {/* Step indicators */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div key={step.key} className="flex flex-col items-center">
                {/* Circle indicator */}
                <motion.button
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                    isCompleted || isCurrent
                      ? "bg-gradient-gold text-charcoal shadow-gold-glow dark:shadow-gold-glow-dark"
                      : "bg-forest-100 dark:bg-charcoal-300 text-forest-400 dark:text-sage-400",
                  )}
                  onClick={() => onStepClick?.(step.key)}
                  whileHover={reducedMotion ? {} : { scale: 1.1 }}
                  whileTap={reducedMotion ? {} : { scale: 0.95 }}
                  disabled={!onStepClick}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: reducedMotion ? 0 : 200,
                        damping: reducedMotion ? 0 : 15,
                      }}
                    >
                      <Check size={20} />
                    </motion.div>
                  ) : (
                    <span className="font-heading font-semibold">
                      {index + 1}
                    </span>
                  )}
                </motion.button>

                {/* Label */}
                <motion.p
                  className={cn(
                    "mt-3 text-sm font-medium transition-colors duration-300",
                    isCurrent
                      ? "text-forest-900 dark:text-ivory"
                      : isCompleted
                        ? "text-gold-600 dark:text-gold-400"
                        : "text-forest-400 dark:text-sage-400",
                  )}
                  animate={isCurrent && !reducedMotion ? { y: [0, -2, 0] } : {}}
                  transition={{
                    duration: reducedMotion ? 0 : 2,
                    repeat: Infinity,
                  }}
                >
                  {step.label}
                </motion.p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gentle guidance text */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <p className="text-forest-600 dark:text-sage-200 text-sm">
          {currentStep === "cart" &&
            "Review your curated selection of botanical treasures"}
          {currentStep === "shipping" &&
            "Tell us where to send your hair ritual"}
          {currentStep === "payment" && "Securely complete your blessing"}
          {currentStep === "confirmation" &&
            "Your ritual is complete. Thank you for choosing us."}
        </p>
      </motion.div>
    </div>
  );
}

/**
 * MicroSuccessAnimation - Subtle success feedback for cart actions
 */
export function MicroSuccessAnimation({
  onComplete,
  children,
}: {
  onComplete?: () => void;
  children?: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{ scale: 1 }}
      whileHover={reducedMotion ? {} : { scale: 1.02 }}
      className="relative"
    >
      {/* Success ring */}
      <motion.div
        className="absolute -inset-2 rounded-full border-2 border-gold-500 opacity-0"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
        onAnimationComplete={onComplete}
      />

      {/* Success check */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: reducedMotion ? 0 : 200,
          damping: reducedMotion ? 0 : 15,
        }}
      >
        <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
          <Check size={16} className="text-charcoal" />
        </div>
      </motion.div>

      {children}
    </motion.div>
  );
}

/**
 * RitualProgressBar - Shows progress during async operations
 */
export function RitualProgressBar({
  progress,
  message,
  className = "",
}: {
  progress: number;
  message?: string;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("w-full", className)}>
      {/* Progress bar */}
      <div className="h-1 bg-forest-200 dark:bg-charcoal-400 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-gold-500 to-gold-300 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        />
      </div>

      {/* Message */}
      {message && (
        <motion.p
          className="mt-2 text-sm text-forest-500 dark:text-sage-300 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {message}
        </motion.p>
      )}
    </div>
  );
}

// Icons
function ShoppingBagIcon({ size }: { size: number }) {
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
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function MapPinIcon({ size }: { size: number }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function LockIcon({ size }: { size: number }) {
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
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function SparkleIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
    >
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
  );
}

export default {
  CheckoutStepper,
  MicroSuccessAnimation,
  RitualProgressBar,
};
