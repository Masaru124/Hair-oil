import { forwardRef, HTMLAttributes } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Card component with premium botanical styling
 * Features:
 * - Glassmorphism effect with backdrop blur
 * - Hover lift animation
 * - Multiple layout options
 * - Accessible and responsive
 * - Dark mode support with floating effect
 */
interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "glass" | "premium";
  hover?: boolean;
  children: React.ReactNode;
}

/**
 * Card variants for different visual styles
 */
const variants = {
  default:
    "bg-sand-100 border border-sand-200 dark:bg-charcoal-200/40 dark:border-charcoal-300",
  glass:
    "bg-white/70 backdrop-blur-md border border-white/50 dark:bg-charcoal-600/40 dark:border-charcoal-300/30",
  premium:
    "bg-gradient-to-br from-sand-100 to-sand-200 border border-sand-300 dark:from-charcoal-200/50 dark:to-charcoal-300/40 dark:border-charcoal-300",
};

/**
 * Premium Card component with elegant styling
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = "default", hover = false, children, className, ...props },
    ref,
  ) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          // Base styles
          "rounded-2xl p-6 lg:p-8",
          // Variant styles
          variants[variant],
          // Hover effect - floating in dark mode
          hover &&
            `
            transition-all duration-500 ease-out 
            hover:shadow-soft-hover hover:-translate-y-1
            dark:hover:shadow-gold-glow-dark dark:hover:-translate-y-1
          `,
          // Custom classes
          className,
        )}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

Card.displayName = "Card";

/**
 * Card Header component
 */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mb-4 lg:mb-6", className)} {...props}>
        {children}
      </div>
    );
  },
);

CardHeader.displayName = "CardHeader";

/**
 * Card Title component
 */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          "text-xl lg:text-2xl font-heading font-semibold",
          "text-forest-900 dark:text-ivory",
          className,
        )}
        {...props}
      >
        {children}
      </h3>
    );
  },
);

CardTitle.displayName = "CardTitle";

/**
 * Card Description component
 */
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ children, className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(
        "mt-2 font-body",
        "text-forest-600 dark:text-sage-200",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
});

CardDescription.displayName = "CardDescription";

/**
 * Card Content component
 */
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("", className)} {...props}>
        {children}
      </div>
    );
  },
);

CardContent.displayName = "CardContent";

/**
 * Card Footer component
 */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mt-6 pt-4 border-t",
          "border-sand-300 dark:border-charcoal-400",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

CardFooter.displayName = "CardFooter";

export default Card;
