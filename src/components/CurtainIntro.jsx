import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INTRO_KEY = "amp_curtain_intro_seen_v1";

export default function CurtainIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    try {
      return !sessionStorage.getItem(INTRO_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // Ignore storage errors in private mode
      }
    }, 780);

    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] bg-[var(--bg-main)] flex flex-col items-center justify-center px-6 pointer-events-none"
        >
          <div className="overflow-hidden py-1">
            <motion.div
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-40%", opacity: 0 }}
              transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] shadow-xs shrink-0">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5.5 18L10.3 6H13.1L17.9 18H15.2L14.1 15.1H9.3L8.2 18H5.5ZM10.1 12.9H13.3L11.7 8.6L10.1 12.9Z"
                    fill="currentColor"
                  />
                  <circle cx="19" cy="7.5" r="2.3" fill="var(--brand-coral)" />
                </svg>
              </span>

              <span className="text-2xl sm:text-3xl tracking-[-0.03em] text-[var(--text-main)]">
                <span className="font-extrabold">Ardhiffa </span>
                <span className="font-editorial italic font-normal text-[var(--brand-blue)]">
                  Mada
                </span>
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.52, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 h-[1.5px] w-28 bg-[var(--brand-blue)]/45 origin-left rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
