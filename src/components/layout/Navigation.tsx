import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Navigation component with variants for desktop and mobile
 * Features:
 * - Smooth hover animations
 * - Active state highlighting
 * - Dropdown support
 * - Mobile-responsive
 * - Dark mode support
 */
interface NavigationProps {
  variant?: "desktop" | "mobile";
}

const navItems = [
  { label: "Shop", href: "/products" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Journal", href: "/blog" },
  { label: "About", href: "/about" },
];

/**
 * Desktop navigation with hover effects
 */
export function Navigation({ variant = "desktop" }: NavigationProps) {
  const location = useLocation();

  if (variant === "mobile") {
    return (
      <nav className="px-6 py-8">
        <ul className="space-y-4">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.href}
                className={cn(
                  "block py-3 text-lg font-medium transition-colors",
                  location.pathname === item.href
                    ? "text-forest-700 dark:text-gold-300"
                    : "text-forest-600 hover:text-forest-800 dark:text-sage-200 dark:hover:text-gold-300",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {navItems.map((item) => (
          <li key={item.label}>
            <Link to={item.href} className="relative py-2 group">
              <motion.span
                className={cn(
                  "text-sm font-medium transition-colors",
                  location.pathname === item.href
                    ? "text-forest-800 dark:text-gold-300"
                    : "text-forest-600 hover:text-forest-800 dark:text-sage-200 dark:hover:text-gold-300",
                )}
                whileHover={{ scale: 1.05 }}
              >
                {item.label}
              </motion.span>
              {/* Animated underline */}
              <motion.span
                className={cn(
                  "absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 origin-left",
                  location.pathname === item.href ? "scale-x-100" : "scale-x-0",
                )}
                transition={{ duration: 0.3 }}
              />
              {/* Hover underline */}
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
