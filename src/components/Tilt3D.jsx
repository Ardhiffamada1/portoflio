import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

export default function Tilt3D({
  children,
  className = "",
  maxTilt = 5.5,
  float = false,
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothX = useSpring(rawX, { stiffness: 210, damping: 20, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 210, damping: 20, mass: 0.45 });
  const smoothGlareX = useSpring(glareX, { stiffness: 220, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 220, damping: 26 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 62%)`;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    glareX.set(nx * 100);
    glareY.set(ny * 100);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={float ? { y: [0, -6, 0] } : undefined}
        transition={
          float
            ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            : { type: "spring", stiffness: 260, damping: 24 }
        }
        className="relative"
      >
        {children}
        {/* Tactile cursor specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
        />
      </motion.div>
    </div>
  );
}
