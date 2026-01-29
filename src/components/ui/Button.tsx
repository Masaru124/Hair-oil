import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-white transition-all duration-700 ease-out-slow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-forest-900 text-sand hover:bg-forest-800 shadow-soft-hover dark:bg-charcoal-200 dark:text-gold-300 dark:border dark:border-gold/30 dark:hover:bg-charcoal-300 dark:hover:text-gold-200 dark:shadow-gold-glow-dark",
        destructive:
          "bg-red-500 text-sand hover:bg-red-500/90 shadow-soft dark:bg-red-900/50 dark:text-sand",
        outline:
          "border border-forest-200 bg-sand hover:bg-forest-100 hover:text-forest-900 dark:border-charcoal-300 dark:bg-charcoal-200 dark:text-sage-100 dark:hover:bg-charcoal-300 dark:hover:text-ivory",
        secondary:
          "bg-forest-100 text-forest-800 hover:bg-forest-100/80 dark:bg-charcoal-300 dark:text-sage-100 dark:hover:bg-charcoal-300/80",
        ghost:
          "hover:bg-forest-100 hover:text-forest-900 dark:hover:bg-charcoal-300 dark:hover:text-ivory",
        link: "text-forest-900 underline-offset-4 hover:underline dark:text-sage-100",
        gold: "bg-gradient-to-r from-gold-500 to-gold-soft text-forest-900 hover:from-gold-400 hover:to-gold-light shadow-gold-glow hover:shadow-gold-glow-soft dark:from-gold-500 dark:to-gold-soft dark:text-charcoal dark:shadow-gold-glow-dark dark:hover:shadow-gold-glow-hover",
        glass:
          "bg-white/20 backdrop-blur-md border border-white/30 text-sand hover:bg-white/30 dark:bg-charcoal-500/30 dark:border-charcoal-300/30 dark:text-sage-100",
        shimmer:
          "bg-gradient-to-r from-forest-700 to-forest-600 text-white shadow-soft relative overflow-hidden dark:from-charcoal-300 dark:to-charcoal-200 dark:text-ivory",
        magical:
          "bg-gradient-to-r from-forest-700 via-forest-600 to-gold-500 text-white shadow-soft hover:shadow-gold-glow dark:from-charcoal-200 dark:via-charcoal-300 dark:to-gold-500 dark:text-charcoal",
        primary:
          "bg-forest-900 text-sand hover:bg-forest-800 shadow-soft-hover dark:bg-charcoal-200 dark:text-gold-300 dark:border dark:border-gold/30 dark:hover:bg-charcoal-300 dark:shadow-gold-glow-dark",
        night:
          "bg-charcoal-200 text-gold-300 border border-gold/30 hover:bg-charcoal-300 hover:text-gold-200 hover:shadow-gold-glow-dark dark:bg-charcoal-200 dark:text-gold-300 dark:border dark:border-gold/30 dark:hover:bg-charcoal-300 dark:hover:text-gold-200",
      },
      size: {
        default: "h-12 px-6 py-2",
        sm: "h-10 rounded-full px-4 text-xs",
        lg: "h-14 rounded-full px-8 text-base",
        xl: "h-16 rounded-full px-10 text-lg",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    if (variant === "shimmer") {
      return (
        <motion.button
          whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
          whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
          disabled={disabled || loading}
          className={cn(
            buttonVariants({ variant, size, className }),
            "relative overflow-hidden",
            fullWidth && "w-full",
          )}
          ref={ref}
          {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <motion.div
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            ) : (
              <>
                {leftIcon}
                {children}
                {rightIcon}
              </>
            )}
          </span>
        </motion.button>
      );
    }

    return (
      <motion.button
        className={cn(
          buttonVariants({ variant, size, className }),
          fullWidth && "w-full",
        )}
        ref={ref}
        disabled={disabled || loading}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {loading ? (
          <motion.div
            className="w-5 h-5 border-2 border-current border-opacity-30 border-t-current rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        ) : (
          <>
            {leftIcon}
            {children}
            {rightIcon}
          </>
        )}
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
