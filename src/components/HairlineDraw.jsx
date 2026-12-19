import { motion } from "framer-motion";

export default function HairlineDraw({ className = "", delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`h-[1px] w-full bg-[var(--border-main)] origin-left ${className}`}
    />
  );
}
