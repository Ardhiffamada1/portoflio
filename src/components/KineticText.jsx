import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function CipherInline({ text, trigger }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!trigger) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(14, Math.min(28, Math.round(text.length * 0.9)));
    let timer = 0;

    const step = () => {
      frame += 1;
      const resolved = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "·" || ch === ",") return ch;
          if (idx < resolved) return ch;
          return CIPHER_CHARS[(frame + idx * 5) % CIPHER_CHARS.length];
        })
        .join("");
      setDisplay(next);
      if (frame < totalFrames) {
        timer = setTimeout(step, 26);
      } else {
        setDisplay(text);
      }
    };

    step();
    return () => clearTimeout(timer);
  }, [text, trigger]);

  return <span>{display}</span>;
}

export default function KineticText({
  text,
  as = "h2",
  mode = "clip",
  delay = 0,
  stagger = 0.05,
  className = "",
  immediate = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const shouldPlay = immediate || inView;
  const words = (text || "").split(" ");
  const Tag = as;

  if (mode === "cipher") {
    return (
      <Tag ref={ref} className={className}>
        <CipherInline text={text || ""} trigger={shouldPlay} />
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => {
        if (mode === "blur") {
          return (
            <motion.span
              key={`${word}-${idx}`}
              initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
              animate={
                shouldPlay
                  ? { opacity: 1, filter: "blur(0px)", y: 0 }
                  : { opacity: 0, filter: "blur(8px)", y: 8 }
              }
              transition={{
                duration: 0.48,
                delay: delay + idx * (stagger * 0.65),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block mr-[0.26em]"
            >
              {word}
            </motion.span>
          );
        }

        if (mode === "wave") {
          return (
            <motion.span
              key={`${word}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={
                shouldPlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
                delay: delay + idx * stagger,
              }}
              className="inline-block mr-[0.26em]"
            >
              {word}
            </motion.span>
          );
        }

        // Default: "clip" (Awwwards masked per-word rise)
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
          >
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={
                shouldPlay ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }
              }
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
