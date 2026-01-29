import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Badge component for tags, highlights, and status indicators
 * Features:
 * - Multiple variants
 * - Animated entrance
 * - Icon support
 * - Dark mode support
 */
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "gold" | "success" | "warning";
  size?: "sm" | "md";
  children: React.ReactNode;
}

/**
 * Badge variants for different use cases
 */
const variants = {
  default:
    "bg-sand-200 text-forest-700 border-sand-300 dark:bg-charcoal-300 dark:text-sage-100 dark:border-charcoal-400",
  primary:
    "bg-forest-100 text-forest-800 border-forest-200 dark:bg-charcoal-300 dark:text-sage-100 dark:border-charcoal-400",
  gold: "bg-gold-pale text-gold-muted border-gold-200 dark:bg-charcoal-300/50 dark:text-gold-300 dark:border-gold-500/30",
  success:
    "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  warning:
    "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
};

const sizes = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

/**
 * Premium Badge component with elegant styling
 */
export function Badge({
  variant = "default",
  size = "md",
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        // Base styles
        "inline-flex items-center font-medium rounded-full border",
        // Variant and size
        variants[variant],
        sizes[size],
        // Custom classes
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/**
 * Tag component for ingredient labels and categories
 */
interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  onClick?: () => void;
}

export function Tag({ children, className, onClick, ...props }: TagProps) {
  return (
    <span
      className={cn(
        // Base styles
        "inline-flex items-center px-3 py-1.5 rounded-full",
        "text-sm font-medium",
        // Light mode
        "text-forest-700 bg-forest-50 border-forest-100",
        // Dark mode
        "dark:text-sage-100 dark:bg-charcoal-300 dark:border-charcoal-400",
        // Hover effect
        onClick &&
          "cursor-pointer transition-colors hover:bg-forest-100 dark:hover:bg-charcoal-300",
        // Custom classes
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </span>
  );
}

/**
 * Sale badge with pulse animation
 */
export function SaleBadge({ discount }: { discount: number }) {
  return (
    <div
      className={cn(
        "absolute top-3 left-3",
        "px-3 py-1 rounded-full",
        "bg-red-500 text-white text-sm font-bold",
        "shadow-soft dark:shadow-soft-dark",
      )}
    >
      -{discount}%
    </div>
  );
}

/**
 * New badge with shimmer effect
 */
export function NewBadge() {
  return (
    <div
      className={cn(
        "absolute top-3 right-3",
        "px-3 py-1 rounded-full",
        "bg-gradient-to-r from-gold-500 to-gold-soft text-forest-900 text-sm font-semibold",
        "shadow-gold-glow dark:shadow-gold-glow-dark",
      )}
    >
      NEW
    </div>
  );
}

/**
 * Rating badge component
 */
export function RatingBadge({ rating }: { rating: number }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 px-2 py-1 rounded-full",
        "bg-gold-pale text-gold-muted text-sm font-medium",
        "dark:bg-charcoal-300/50 dark:text-gold-300",
      )}
    >
      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
      </svg>
      {rating}
    </div>
  );
}

export default Badge;
