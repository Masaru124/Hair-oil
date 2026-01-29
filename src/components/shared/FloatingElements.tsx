import { motion } from "framer-motion";

/**
 * FloatingElements component with decorative floating elements
 * Features:
 * - Multiple floating orbs
 * - Random animations
 * - Decorative purpose only
 */
export function FloatingElements() {
  const elements = [
    { size: 40, x: "10%", y: "20%", delay: 0 },
    { size: 60, x: "80%", y: "15%", delay: 1 },
    { size: 30, x: "25%", y: "70%", delay: 2 },
    { size: 50, x: "75%", y: "75%", delay: 0.5 },
    { size: 35, x: "50%", y: "85%", delay: 1.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full bg-gradient-to-br from-primary-200/20 to-gold-200/20 blur-xl"
          style={{
            width: element.size,
            height: element.size,
            left: element.x,
            top: element.y,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: element.delay,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingElements;
