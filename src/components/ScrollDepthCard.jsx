import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ScrollDepthCard({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const y = useTransform(smooth, [0, 1], [28, 0]);
  const opacity = useTransform(smooth, [0, 0.35, 1], [0.55, 0.92, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
