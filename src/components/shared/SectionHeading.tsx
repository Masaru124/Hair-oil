import { motion } from "framer-motion";

/**
 * SectionHeading component with elegant design
 * Features:
 * - Animated underline
 * - Multiple variants
 * - Subtitle support
 */
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  variant?: "default" | "gold";
}

export function SectionHeading({
  title,
  subtitle,
  alignment = "center",
  variant = "default",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 ${alignment === "center" ? "text-center" : alignment === "left" ? "text-left" : "text-right"}`}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`font-heading text-4xl lg:text-5xl font-semibold ${
          variant === "gold" ? "text-gold-600" : "text-primary-900"
        } mb-4`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      {/* Animated underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className={`h-1 w-24 bg-gold-500 rounded-full mx-auto mt-6 ${
          alignment === "left"
            ? "mx-0"
            : alignment === "right"
              ? "ml-auto"
              : "mx-auto"
        }`}
      />
    </div>
  );
}

export default SectionHeading;
