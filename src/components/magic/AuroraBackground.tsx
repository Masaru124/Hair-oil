import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * AuroraBackground - Creates a beautiful aurora-like gradient effect
 * Mimics Aceternity's AuroraBackground component
 */
export function AuroraBackground({
  children,
  className = "",
  showRadialGradient = true,
}: {
  children?: React.ReactNode;
  className?: string;
  showRadialGradient?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  // Simplified animations for reduced motion
  const animationConfig = reducedMotion
    ? { duration: 0 }
    : { duration: 20, repeat: Infinity, ease: "linear" };

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden ${className}`}
    >
      {/* Aurora gradients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary aurora blob */}
        <motion.div
          className="absolute -top-[50%] -left-[50%] h-[200%] w-[200%] opacity-40 blur-3xl"
          style={{
            background: `linear-gradient(
              to right,
              rgb(200, 162, 77) 0%,
              rgb(230, 199, 123) 20%,
              rgb(15, 42, 29) 40%,
              rgb(22, 59, 43) 60%,
              rgb(200, 162, 77) 80%,
              rgb(15, 42, 29) 100%
            )`,
          }}
          animate={reducedMotion ? {} : { rotate: [0, 360] }}
          transition={animationConfig}
        />

        {/* Secondary aurora blob */}
        <motion.div
          className="absolute -bottom-[50%] -right-[50%] h-[200%] w-[200%] opacity-30 blur-3xl"
          style={{
            background: `linear-gradient(
              to left,
              rgb(107, 196, 154) 0%,
              rgb(45, 79, 63) 30%,
              rgb(200, 162, 77) 60%,
              rgb(15, 42, 29) 100%
            )`,
          }}
          animate={reducedMotion ? {} : { rotate: [0, -360] }}
          transition={{ ...animationConfig, direction: -1 }}
        />

        {/* Tertiary aurora blob */}
        <motion.div
          className="absolute inset-0 opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(
              circle at 50% 50%,
              rgb(200, 162, 77) 0%,
              rgb(15, 42, 29) 50%,
              transparent 100%
            )`,
          }}
          animate={
            reducedMotion
              ? {}
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Radial gradient overlay */}
      {showRadialGradient && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(
              circle at 50% 50%,
              transparent 0%,
              transparent 40%,
              rgb(245, 241, 235) 80%,
              rgb(245, 241, 235) 100%
            )`,
          }}
        />
      )}

      {/* Dark mode radial gradient */}
      <div
        className="absolute inset-0 dark:block hidden"
        style={{
          background: `radial-gradient(
            circle at 50% 50%,
            transparent 0%,
            transparent 40%,
            rgb(11, 21, 17) 80%,
            rgb(11, 21, 17) 100%
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default AuroraBackground;
