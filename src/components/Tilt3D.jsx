import { motion } from "framer-motion";

// Calm autonomous floating motion for 3D renders (zero cursor dependency)
export default function Tilt3D({ children, className = "" }) {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 5.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
