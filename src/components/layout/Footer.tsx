import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useDarkMode } from "@/hooks/useDarkMode";

/**
 * Premium Footer component with rich content
 * Features:
 * - Multiple column layout
 * - Newsletter signup
 * - Social media links
 * - Legal links
 * - Responsive design
 * - Dark mode support
 */
export function Footer() {
  const { isDark } = useDarkMode();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { label: "All Products", href: "/products" },
      { label: "Hair Oils", href: "/products?category=hair-oils" },
      { label: "Serums", href: "/products?category=serums" },
      { label: "Gift Sets", href: "/products?category=gifts" },
      { label: "New Arrivals", href: "/products?category=new" },
    ],
    learn: [
      { label: "Ingredients", href: "/ingredients" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Blog", href: "/blog" },
      { label: "Our Story", href: "/about" },
      { label: "Reviews", href: "/reviews" },
    ],
    support: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Track Order", href: "/track" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer
      className={`
        transition-colors duration-700
        bg-forest-900 text-sand
        dark:bg-gradient-night-ritual dark:text-sage
      `}
    >
      {/* Newsletter section */}
      <div
        className={`
          py-16 relative overflow-hidden
          bg-gradient-forest
          dark:bg-gradient-night-ritual
        `}
      >
        {/* Gold glow effect */}
        <div
          className={`
            absolute inset-0 pointer-events-none
            ${isDark ? "bg-gradient-gold-ritual opacity-40" : "bg-gradient-gold-radial opacity-30"}
          `}
        />

        <div className="container-premium mx-auto relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`
                text-3xl lg:text-4xl font-heading font-semibold mb-4
                text-sand dark:text-ivory
              `}
            >
              Join the Ritual
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`
                mb-8
                text-sand/80 dark:text-sage-200
              `}
            >
              Subscribe for exclusive offers, wellness tips, and early access to
              new products.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className={`
                  flex-1 px-6 py-4 rounded-full
                  bg-white text-forest-900 placeholder:text-forest-400
                  focus:outline-none focus:ring-2 focus:ring-gold-500
                  dark:bg-charcoal-200 dark:text-ivory dark:placeholder:text-sage-300
                `}
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  px-8 py-4 rounded-full font-medium
                  bg-gold-500 text-forest-900
                  hover:bg-gold-400 transition-colors
                  shadow-gold-glow
                  dark:bg-gold-500 dark:text-charcoal dark:shadow-gold-glow-dark
                `}
              >
                Subscribe
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container-premium mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  bg-gradient-to-br from-gold-500 to-gold-soft
                `}
              >
                <span
                  className={`
                    text-forest-900 font-heading font-bold text-xl
                    dark:text-charcoal
                  `}
                >
                  L
                </span>
              </div>
              <span
                className={`
                  font-heading text-2xl font-semibold
                  text-sand dark:text-ivory
                `}
              >
                Lumière
              </span>
            </Link>
            <p
              className={`
                mb-6
                text-sand/70 dark:text-sage-200/80
              `}
            >
              Luxury organic hair oils crafted with nature's finest ingredients
              for your hair wellness ritual.
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    transition-colors
                    bg-forest-800 text-sand/70
                    hover:bg-gold-500 hover:text-forest-900
                    dark:bg-charcoal-300 dark:text-sage-100 dark:hover:bg-gold-500 dark:hover:text-charcoal
                  `}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h3
              className={`
                font-heading text-lg font-semibold mb-6
                text-sand dark:text-ivory
              `}
            >
              Shop
            </h3>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`
                      transition-colors
                      text-sand/70 hover:text-gold-300
                      dark:text-sage-200 dark:hover:text-gold-300
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn column */}
          <div>
            <h3
              className={`
                font-heading text-lg font-semibold mb-6
                text-sand dark:text-ivory
              `}
            >
              Learn
            </h3>
            <ul className="space-y-4">
              {footerLinks.learn.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`
                      transition-colors
                      text-sand/70 hover:text-gold-300
                      dark:text-sage-200 dark:hover:text-gold-300
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support column */}
          <div>
            <h3
              className={`
                font-heading text-lg font-semibold mb-6
                text-sand dark:text-ivory
              `}
            >
              Support
            </h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`
                      transition-colors
                      text-sand/70 hover:text-gold-300
                      dark:text-sage-200 dark:hover:text-gold-300
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3
              className={`
                font-heading text-lg font-semibold mb-6
                text-sand dark:text-ivory
              `}
            >
              Contact
            </h3>
            <ul className="space-y-4">
              <li
                className={`
                  flex items-center gap-3
                  text-sand/70 dark:text-sage-200
                `}
              >
                <MapPin size={18} className="text-gold-400" />
                <span>123 Botanical Way, San Francisco, CA</span>
              </li>
              <li
                className={`
                  flex items-center gap-3
                  text-sand/70 dark:text-sage-200
                `}
              >
                <Phone size={18} className="text-gold-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li
                className={`
                  flex items-center gap-3
                  text-sand/70 dark:text-sage-200
                `}
              >
                <Mail size={18} className="text-gold-400" />
                <span>hello@lumierebotanique.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className={`
            border-t my-12
            border-forest-800 dark:border-charcoal-400
          `}
        />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p
            className={`
              text-sm
              text-sand/50 dark:text-sage-300/50
            `}
          >
            © {currentYear} Lumière Botanique. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              to="/privacy"
              className={`
                transition-colors
                text-sand/50 hover:text-sand
                dark:text-sage-300/50 dark:hover:text-sage-200
              `}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className={`
                transition-colors
                text-sand/50 hover:text-sand
                dark:text-sage-300/50 dark:hover:text-sage-200
              `}
            >
              Terms of Service
            </Link>
            <Link
              to="/accessibility"
              className={`
                transition-colors
                text-sand/50 hover:text-sand
                dark:text-sage-300/50 dark:hover:text-sage-200
              `}
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
