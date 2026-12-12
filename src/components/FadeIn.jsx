import { motion } from "framer-motion";

const VARIANTS = {
  rise: {
    initial: { opacity: 0, y: 26, scale: 0.985 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
  },
  clip: {
    initial: { opacity: 0, y: 20, clipPath: "inset(0 0 100% 0)" },
    animate: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" },
    transition: { duration: 0.58, ease: [0.16, 1, 0.3, 1] },
  },
  slideRight: {
    initial: { opacity: 0, x: -24, scale: 0.985 },
    animate: { opacity: 1, x: 0, scale: 1 },
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
  },
  slideLeft: {
    initial: { opacity: 0, x: 24, scale: 0.985 },
    animate: { opacity: 1, x: 0, scale: 1 },
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
  },
  pop: {
    initial: { opacity: 0, y: 22, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      type: "spring",
      stiffness: 240,
      damping: 24,
      mass: 0.8,
    },
  },
};

export default function FadeIn({
  children,
  delay = 0,
  variant = "rise",
  className = "",
}) {
  const preset = VARIANTS[variant] || VARIANTS.rise;

  return (
    <motion.div
      initial={preset.initial}
      whileInView={preset.animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        ...preset.transition,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
