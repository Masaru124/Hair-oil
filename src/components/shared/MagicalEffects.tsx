import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { Sparkles } from "lucide-react";

// We'll fetch the animation data dynamically at runtime
// This avoids the Vite issue with importing JSON from /public

/**
 * OilDropAnimation - Animated oil drop effect using Lottie
 */
export function OilDropAnimation({ className = "" }: { className?: string }) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/animations/oil-drop.json")
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch((error) =>
        console.error("Failed to load oil-drop animation:", error),
      );
  }, []);

  if (!animationData) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-24 h-24 rounded-full bg-primary-200/30 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={true}
        autoplay={true}
      />
    </div>
  );
}

/**
 * HerbsAnimation - Floating herbs decoration using Lottie
 */
export function HerbsAnimation({ className = "" }: { className?: string }) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/animations/herbs.json")
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch((error) =>
        console.error("Failed to load herbs animation:", error),
      );
  }, []);

  if (!animationData) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-16 h-16 rounded-full bg-primary-200/30 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={true}
        autoplay={true}
      />
    </div>
  );
}

/**
 * SparkleParticles - Magical sparkle particle system
 */
export function SparkleParticles({
  count = 20,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const [particles, setParticles] = useState<
    {
      id: number;
      x: number;
      y: number;
      size: number;
      delay: number;
      duration: number;
    }[]
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles size={particle.size} className="text-gold-400/60" />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * FloatingSparkle - Single floating sparkle
 */
export function FloatingSparkle({
  size = 20,
  color = "text-gold-400",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        y: [0, -15, 0],
        x: [0, 8, 0],
        rotate: [0, 10, -10, 0],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Sparkles size={size} className={color} />
    </motion.div>
  );
}

/**
 * ParallaxHerbs - Floating herbs with parallax scroll effect
 */
export function ParallaxHerbs({
  side = "left",
  className = "",
}: {
  side?: "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const x =
    side === "left"
      ? useTransform(scrollYProgress, [0, 1], [0, 30])
      : useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <motion.div ref={ref} style={{ x, y }} className={className}>
      <HerbsAnimation className="w-32 h-32 lg:w-48 lg:h-48" />
    </motion.div>
  );
}

/**
 * GlowingOrb - Magical glowing orb effect
 */
export function GlowingOrb({
  size = 100,
  color = "bg-gold-400",
  className = "",
  delay = 0,
}: {
  size?: number;
  color?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-2xl ${color} ${className}`}
      style={{ width: size, height: size }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

/**
 * MagicalGlow - Glow effect for images
 */
export function MagicalGlow({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`absolute inset-0 rounded-full bg-gradient-to-r from-gold-300/30 via-primary-300/30 to-gold-300/30 blur-xl ${className}`}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/**
 * SparkleBurst - Burst of sparkles effect
 */
export function SparkleBurst({ onComplete }: { onComplete?: () => void }) {
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    angle: (i / 12) * 360,
    delay: i * 0.05,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((sparkle, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2"
          initial={{ opacity: 1, scale: 0 }}
          animate={{
            opacity: 0,
            scale: 0,
            x: Math.cos((sparkle.angle * Math.PI) / 2) * 80,
            y: Math.sin((sparkle.angle * Math.PI) / 2) * 80,
          }}
          transition={{
            duration: 0.6,
            delay: sparkle.delay,
            ease: "easeOut",
            onComplete: i === 0 ? onComplete : undefined,
          }}
        >
          <Sparkles size={8} className="text-gold-500" />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * ShimmerEffect - Shimmer overlay for images
 */
export function ShimmerEffect({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 ${className}`}
      animate={{
        x: ["-100%", "100%"],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

/**
 * MagicalBackground - Full page magical background with all effects
 */
export function MagicalBackground({
  showHerbs = true,
}: {
  showHerbs?: boolean;
}) {
  return (
    <>
      {/* Floating herbs decorations */}
      {showHerbs && (
        <>
          <motion.div
            className="fixed left-4 top-1/4 hidden lg:block opacity-40"
            animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <HerbsAnimation className="w-24 h-24" />
          </motion.div>
          <motion.div
            className="fixed right-4 top-1/3 hidden lg:block opacity-40"
            animate={{ y: [0, 20, 0], rotate: [0, -5, 5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <HerbsAnimation className="w-32 h-32" />
          </motion.div>
          <motion.div
            className="fixed left-10 bottom-1/4 hidden lg:block opacity-30"
            animate={{ y: [0, -15, 0], rotate: [0, 3, -3, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          >
            <HerbsAnimation className="w-20 h-20" />
          </motion.div>
        </>
      )}

      {/* Glowing orbs */}
      <GlowingOrb
        size={300}
        color="bg-primary-200/20"
        className="top-20 left-20"
      />
      <GlowingOrb
        size={200}
        color="bg-gold-200/20"
        className="top-40 right-40"
        delay={1}
      />
      <GlowingOrb
        size={250}
        color="bg-primary-100/20"
        className="bottom-40 left-1/3"
        delay={2}
      />

      {/* Sparkle particles */}
      <SparkleParticles count={15} />
    </>
  );
}

export default {
  OilDropAnimation,
  HerbsAnimation,
  SparkleParticles,
  FloatingSparkle,
  ParallaxHerbs,
  GlowingOrb,
  MagicalGlow,
  SparkleBurst,
  ShimmerEffect,
  MagicalBackground,
};
