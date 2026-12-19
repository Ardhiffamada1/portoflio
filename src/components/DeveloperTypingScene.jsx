import { motion } from "framer-motion";

export default function DeveloperTypingScene() {
  return (
    <div className="relative max-w-[340px] sm:max-w-[395px] mx-auto lg:max-w-none">
      {/* Crisp Untouched 3D Developer + Independent Calm Floating 3D UI Elements */}
      <div className="relative w-full aspect-square select-none drop-shadow-[0_22px_28px_rgba(24,27,26,0.12)] dark:drop-shadow-[0_26px_36px_rgba(0,0,0,0.65)]">
        {/* Untouched grounded developer, hands, laptop, desk & plant (zero cut seams) */}
        <img
          src="/illustrations/dev-rig/body-clean.png"
          alt="Ilustrasi 3D Full-Stack Developer bekerja di depan laptop"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Floating 3D Browser & Frosted Glass Code Card */}
        <motion.img
          src="/illustrations/dev-rig/floating-ui.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
        />

        {/* Floating 3D Database Cylinder */}
        <motion.img
          src="/illustrations/dev-rig/floating-db.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -9, 0] }}
          transition={{
            duration: 3.9,
            delay: 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20"
        />
      </div>
    </div>
  );
}
