/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      // ============================================
      // LUXURY BOTANICAL COLOR PALETTE
      // ============================================

      // Primary - Deep Forest Green
      colors: {
        forest: {
          900: "#0F2A1D", // primary brand anchor
          800: "#163B2B",
          700: "#1F4D3A",
          600: "#2A6B4F",
          500: "#358963",
          400: "#4BA87C",
          300: "#6BC49A",
          200: "#9DDDBF",
          100: "#C5EBD8",
          50: "#E8F5EE",
        },

        // Accent - Antique Gold ( Softer + warmer in dark mode )
        gold: {
          DEFAULT: "#C8A24D", // antique gold
          soft: "#E6C77B", // soft gold glow
          muted: "#A88C3A", // muted brass borders
          light: "#F0D68C",
          pale: "#F9EFC4",
          500: "#C8A24D",
          400: "#D4B05E",
          300: "#E6C77B",
          200: "#F0D68C",
          100: "#F9EFC4",
        },

        // Secondary - Earthy Neutrals
        sand: {
          DEFAULT: "#F5F1EB", // warm sand
          100: "#FBFAF7", // ivory cream
          200: "#E7DED3", // clay beige
          300: "#D4CEC4",
          400: "#BFB8AA",
          500: "#A9A08E",
          600: "#8E8676",
          700: "#726C5E",
          800: "#5A5548",
          900: "#454136",
        },

        // ============================================
        // NIGHT RITUAL DARK MODE PALETTE
        // ============================================

        // Dark Mode Foundations
        charcoal: {
          DEFAULT: "#0B1511", // primary background
          100: "#101E18", // deep moss - secondary background
          200: "#1A2B23", // smoked olive - elevated surface
          300: "#243D32",
          400: "#2E4F3F",
          500: "#3A614D",
        },

        // Dark Mode Botanical Greens (Text & Highlights)
        sage: {
          DEFAULT: "#C9D4CC", // calm sage - body text
          100: "#D8E3D5", // soft sage - headings
          200: "#AFC2B8", // muted moss - muted text
          300: "#9FB2A7",
          400: "#8DA396",
          500: "#7B9385",
        },

        // Dark Mode Ivory
        ivory: {
          DEFAULT: "#F2EFE9", // warm ivory - headings
          100: "#FBFAF7",
          200: "#F5F1EB",
        },
      },

      // ============================================
      // PREMIUM TYPOGRAPHY SYSTEM
      // ============================================

      fontFamily: {
        // Luxury Serif for Headings
        heading: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        // Clean Sans for Body
        body: ["Inter", "DM Sans", "system-ui", "sans-serif"],
        // Handwritten Accent (use sparingly)
        handwritten: ["Allura", "Marck Script", "cursive"],
      },

      fontSize: {
        // Extended typography scale for editorial feel
        display: ["5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        h1: ["3.75rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        h2: ["3rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        h3: ["2.25rem", { lineHeight: "1.3" }],
        h4: ["1.875rem", { lineHeight: "1.35" }],
        h5: ["1.5rem", { lineHeight: "1.4" }],
        h6: ["1.25rem", { lineHeight: "1.45" }],
        lead: ["1.25rem", { lineHeight: "1.7" }],
      },

      // ============================================
      // SHADOW & ELEVATION (Soft, Natural)
      // ============================================

      boxShadow: {
        soft: "0 10px 30px rgba(15, 42, 29, 0.08)",
        "soft-hover": "0 20px 45px rgba(15, 42, 29, 0.15)",
        "gold-glow": "0 0 30px rgba(200, 162, 77, 0.4)",
        "gold-glow-soft": "0 0 20px rgba(200, 162, 77, 0.25)",
        "inner-gold": "inset 0 2px 4px 0 rgba(200, 162, 77, 0.3)",
        premium: "0 25px 50px -12px rgba(15, 42, 29, 0.15)",
        // ============================================
        // NIGHT RITUAL DARK MODE SHADOWS
        // ============================================
        "soft-dark": "0 10px 30px rgba(0, 0, 0, 0.6)",
        "gold-glow-dark": "0 0 40px rgba(200, 162, 77, 0.15)",
        "gold-glow-hover": "0 0 40px rgba(200, 162, 77, 0.25)",
      },

      // ============================================
      // GRADIENT SYSTEM
      // ============================================

      backgroundImage: {
        // Signature Forest Gradient
        "gradient-forest":
          "linear-gradient(135deg, #0F2A1D 0%, #163B2B 50%, #1F4D3A 100%)",
        // Gold Glow Accent
        "gradient-gold-radial":
          "radial-gradient(circle at top, rgba(200,162,77,0.25), transparent 70%)",
        // Gold Gradient
        "gradient-gold":
          "linear-gradient(135deg, #C8A24D 0%, #E6C77B 50%, #C8A24D 100%)",
        "gradient-gold-soft":
          "linear-gradient(135deg, #E6C77B 0%, #F9EFC4 50%, #E6C77B 100%)",
        // Section Gradients
        "gradient-hero":
          "linear-gradient(180deg, #F5F1EB 0%, #FBFAF7 50%, #E7DED3 100%)",
        // ============================================
        // NIGHT RITUAL DARK MODE GRADIENTS
        // ============================================
        // Hero / Section Gradient (Subtle & Deep)
        "gradient-night-ritual":
          "linear-gradient(135deg, #0B1511 0%, #101E18 50%, #1A2B23 100%)",
        // Gold Ritual Glow (Behind CTA / Cards)
        "gradient-gold-ritual":
          "radial-gradient(circle at top, rgba(200,162,77,0.18), transparent 65%)",
      },

      // ============================================
      // ANIMATIONS (Slow, Magical, Natural)
      // ============================================

      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "oil-drop": "oilDrop 3s ease-in-out infinite",
        "herb-sway": "herbSway 4s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.6s ease-out",
        "fade-in": "fadeIn 0.8s ease-out",
        rise: "rise 0.8s ease-out forwards",
        "pulse-once": "pulseOnce 0.6s ease-out",
      },

      transitionDuration: {
        400: "400ms",
        500: "500ms",
        600: "600ms",
        700: "700ms",
        800: "800ms",
      },

      transitionTimingFunction: {
        "ease-out-slow": "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        oilDrop: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        herbSway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(200, 162, 77, 0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(200, 162, 77, 0.5)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200, 162, 77, 0.4)" },
          "50%": { boxShadow: "0 0 20px 5px rgba(200, 162, 77, 0.2)" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rise: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseOnce: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)" },
        },
      },

      // ============================================
      // UTILITIES
      // ============================================

      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
