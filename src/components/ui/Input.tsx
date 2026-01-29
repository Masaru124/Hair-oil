import { forwardRef, InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/**
 * Input component with floating label and premium styling
 * Features:
 * - Floating label animation
 * - Password toggle
 * - Error states
 * - Icon support
 */
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

/**
 * Premium Input component with floating label
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, icon, iconPosition = "left", className, id, ...props },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const inputId = id || label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="relative">
        {/* Floating label */}
        {label && (
          <motion.label
            htmlFor={inputId}
            className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2",
              "text-forest-500 dark:text-sage-400 font-body pointer-events-none",
              "transition-all duration-300 ease-out",
              // Focus and value states
              isFocused || hasValue || props.placeholder
                ? "-top-2 text-xs px-1 bg-white dark:bg-charcoal-300 text-forest-600 dark:text-ivory"
                : "text-base dark:text-sage-200",
            )}
            animate={{
              scale: isFocused || hasValue ? 0.875 : 1,
              y: isFocused || hasValue ? -40 : -50,
            }}
            style={{ originX: 0, originY: 0.5 }}
          >
            {label}
          </motion.label>
        )}

        {/* Input container */}
        <div className="relative">
          {/* Left icon */}
          {icon && iconPosition === "left" && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400 dark:text-sage-300">
              {icon}
            </div>
          )}

          {/* Input field */}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              // Base styles
              "w-full px-4 py-4",
              "bg-white dark:bg-charcoal-300 border border-sand-300 dark:border-charcoal-400 rounded-xl",
              "font-body text-forest-900 dark:text-ivory",
              "placeholder:text-forest-300 dark:placeholder:text-sage-400",
              // Focus styles
              "focus:outline-none focus:ring-2 focus:ring-forest-500/20 dark:focus:ring-gold-500/30",
              "focus:border-forest-500 dark:focus:border-gold-500",
              // Error styles
              error &&
                "border-red-500 focus:ring-red-500/20 focus:border-red-500",
              // Icon padding
              icon && iconPosition === "left" && "pl-12",
              icon && iconPosition === "right" && "pr-12",
              // Password toggle padding
              props.type === "password" && "pr-12",
              // Disabled styles
              props.disabled &&
                "bg-sand-100 dark:bg-charcoal-400 cursor-not-allowed",
              // Custom classes
              className,
            )}
            onFocus={() => {
              setIsFocused(true);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              setHasValue(e.target.value !== "");
              props.onBlur?.(e);
            }}
            onChange={(e) => {
              setHasValue(e.target.value !== "");
              props.onChange?.(e);
            }}
            {...(props.type === "password" && !showPassword
              ? { type: "password" }
              : props.type === "password" && showPassword
                ? { type: "text" }
                : {})}
            {...props}
          />

          {/* Right icon */}
          {icon && iconPosition === "right" && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-400 dark:text-sage-300">
              {icon}
            </div>
          )}

          {/* Password toggle */}
          {props.type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-400 dark:text-sage-300 hover:text-forest-600 dark:hover:text-gold-400 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
        </div>

        {/* Error message */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

/**
 * Textarea component with floating label
 */
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const inputId = id || label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="relative">
        {/* Floating label */}
        {label && (
          <motion.label
            htmlFor={inputId}
            className={cn(
              "absolute left-4 top-4",
              "text-forest-500 dark:text-sage-400 font-body pointer-events-none",
              "transition-all duration-300 ease-out",
              isFocused || hasValue || props.placeholder
                ? "-top-2 text-xs px-1 bg-white dark:bg-charcoal-300 text-forest-600 dark:text-ivory"
                : "text-base dark:text-sage-200",
            )}
            animate={{
              scale: isFocused || hasValue ? 0.875 : 1,
              y: isFocused || hasValue ? -12 : 0,
            }}
            style={{ originX: 0, originY: 0 }}
          >
            {label}
          </motion.label>
        )}

        {/* Textarea field */}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-4 min-h-[120px]",
            "bg-white dark:bg-charcoal-300 border border-sand-300 dark:border-charcoal-400 rounded-xl",
            "font-body text-forest-900 dark:text-ivory resize-none",
            "placeholder:text-forest-300 dark:placeholder:text-sage-400",
            "focus:outline-none focus:ring-2 focus:ring-forest-500/20 dark:focus:ring-gold-500/30",
            "focus:border-forest-500 dark:focus:border-gold-500",
            error &&
              "border-red-500 focus:ring-red-500/20 focus:border-red-500",
            props.disabled &&
              "bg-sand-100 dark:bg-charcoal-400 cursor-not-allowed",
            className,
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value !== "");
          }}
          onChange={(e) => setHasValue(e.target.value !== "")}
          {...props}
        />

        {/* Error message */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Input;
