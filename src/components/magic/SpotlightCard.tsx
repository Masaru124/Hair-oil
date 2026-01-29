import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * SpotlightCard - Creates a spotlight glow effect on hover
 * Mimics Aceternity's Spotlight component
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(200, 162, 77, 0.3)",
  spotlightSize = 300,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
}) {
  const reducedMotion = useReducedMotion();
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl", className)}
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight effect */}
      {!reducedMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(${spotlightSize}px circle at ${mousePosition.x}px ${mousePosition.y}px, ${spotlightColor}, transparent 40%)`,
          }}
          animate={{ opacity: 1 }}
          whileHover={{ opacity: 1 }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

import React from "react";

/**
 * HoverGlowCard - Card with golden glow effect on hover
 */
export function HoverGlowCard({
  children,
  className = "",
  glowColor = "rgba(200, 162, 77, 0.4)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "relative rounded-2xl transition-all duration-500",
        className,
      )}
      whileHover={reducedMotion ? {} : { scale: 1.02 }}
    >
      {/* Glow effect */}
      {!reducedMotion && (
        <div
          className="absolute -inset-0.5 rounded-2xl opacity-0 transition-opacity duration-500 blur-xl"
          style={{
            background: `linear-gradient(135deg, ${glowColor}, transparent 50%, ${glowColor})`,
          }}
        />
      )}

      {/* Inner glow on hover */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${glowColor}, transparent 70%)`,
          }}
          whileHover={{ opacity: 1 }}
        />
      )}

      {/* Border glow */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl transition-all duration-500"
          style={{
            boxShadow: `inset 0 0 20px rgba(200, 162, 77, 0.1)`,
          }}
          whileHover={{
            boxShadow: `inset 0 0 30px rgba(200, 162, 77, 0.2)`,
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/**
 * GoldenBorderCard - Card with animated golden border gradient
 */
export function GoldenBorderCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative rounded-2xl p-[1px]", className)}>
      {/* Animated gradient border */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `linear-gradient(
              135deg,
              transparent 0%,
              rgba(200, 162, 77, 0.3) 25%,
              rgba(230, 199, 123, 0.6) 50%,
              rgba(200, 162, 77, 0.3) 75%,
              transparent 100%
            )`,
            backgroundSize: "200% 200%",
          }}
          animate={
            reducedMotion ? {} : { backgroundPosition: ["0% 0%", "100% 100%"] }
          }
          transition={
            reducedMotion
              ? {}
              : { duration: 3, repeat: Infinity, ease: "linear" }
          }
        />
      )}

      {/* Inner content background */}
      <div className="relative rounded-[15px] bg-sand-100 dark:bg-charcoal-200 h-full">
        {children}
      </div>
    </div>
  );
}

export default {
  SpotlightCard,
  HoverGlowCard,
  GoldenBorderCard,
};
