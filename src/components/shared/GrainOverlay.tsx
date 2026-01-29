import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * GrainOverlay - Adds a subtle film grain texture to the entire page
 * Creates an instant luxury feel
 */
export function GrainOverlay({
  className = "",
  intensity = "medium",
}: {
  className?: string;
  intensity?: "light" | "medium" | "strong";
}) {
  const reducedMotion = useReducedMotion();

  // Don't render if reduced motion is preferred
  if (reducedMotion) return null;

  const intensityClasses = {
    light: "opacity-025",
    medium: "opacity-035",
    strong: "opacity-05",
  };

  return (
    <div
      className={cn(
        "grain-overlay pointer-events-none fixed inset-0 z-[9999]",
        intensityClasses[intensity],
        className,
      )}
      aria-hidden="true"
    />
  );
}

/**
 * SpotLightEffect - Creates a spotlight that follows cursor
 * Only active on hero section
 */
export function SpotLightEffect({
  className = "",
  color = "rgba(200, 162, 77, 0.08)",
}: {
  className?: string;
  color?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-[9998]",
        "bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),var(--spotlight-color),transparent_40%)]",
        className,
      )}
      style={
        {
          "--spotlight-color": color,
        } as React.CSSProperties
      }
    />
  );
}

/**
 * SmoothScrollWrapper - Wraps content with smooth scrolling
 * Uses Lenis-like smooth scroll behavior
 */
export function SmoothScrollWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("smooth-scroll", className)}>{children}</div>;
}

export default {
  GrainOverlay,
  SpotLightEffect,
  SmoothScrollWrapper,
};
