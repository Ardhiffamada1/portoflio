import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Copy, Check } from "lucide-react";

const MOTION_STYLES = [
  { id: "clip", label: "Clip Mask Rise" },
  { id: "wave", label: "Wave Stagger" },
  { id: "cipher", label: "Cipher Decode" },
  { id: "blur", label: "Optical Focus" },
];

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@&*";

function CipherText({ text, speed, playKey }) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.max(18, Math.round(text.length * (2.6 / speed)));
    let timer = 0;

    const step = () => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < resolvedCount) return ch;
          return CIPHER_CHARS[(frame + idx * 7) % CIPHER_CHARS.length];
        })
        .join("");
      setOutput(next);
      if (frame < totalFrames) {
        timer = setTimeout(step, 26);
      } else {
        setOutput(text);
      }
    };

    step();
    return () => clearTimeout(timer);
  }, [text, speed, playKey]);

  return <span className="font-mono">{output}</span>;
}

export default function TextMotionSandbox({ isID, onNotify }) {
  const [text, setText] = useState("Design meets engineering craft.");
  const [styleId, setStyleId] = useState("clip");
  const [speed, setSpeed] = useState(1);
  const [staggerMs, setStaggerMs] = useState(55);
  const [playKey, setPlayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const replay = () => setPlayKey((k) => k + 1);
  const duration = Number((0.58 / speed).toFixed(2));
  const stagger = Number((staggerMs / 1000).toFixed(3));
  const words = (text || " ").split(" ");

  const handleCopySnippet = () => {
    let code = "";
    if (styleId === "clip") {
      code = `{text.split(" ").map((word, i) => (\n  <span key={i} className="inline-block overflow-hidden mr-2">\n    <motion.span\n      initial={{ y: "110%", opacity: 0 }}\n      animate={{ y: 0, opacity: 1 }}\n      transition={{ duration: ${duration}, delay: i * ${stagger}, ease: [0.16, 1, 0.3, 1] }}\n      className="inline-block"\n    >\n      {word}\n    </motion.span>\n  </span>\n))}`;
    } else if (styleId === "wave") {
      code = `{text.split("").map((ch, i) => (\n  <motion.span\n    key={i}\n    initial={{ y: 24, opacity: 0 }}\n    animate={{ y: 0, opacity: 1 }}\n    transition={{ type: "spring", stiffness: 280, damping: 18, delay: i * ${(stagger * 0.45).toFixed(3)} }}\n    className="inline-block"\n  >\n    {ch === " " ? "\\u00A0" : ch}\n  </motion.span>\n))}`;
    } else if (styleId === "blur") {
      code = `{text.split(" ").map((word, i) => (\n  <motion.span\n    key={i}\n    initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}\n    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}\n    transition={{ duration: ${duration}, delay: i * ${stagger}, ease: [0.16, 1, 0.3, 1] }}\n    className="inline-block mr-2"\n  >\n    {word}\n  </motion.span>\n))}`;
    } else {
      code = `// Cipher Decode Kinetic Text\n// Speed: ${speed}x | Characters resolve sequentially from random glyphs`;
    }

    navigator.clipboard.writeText(code);
    setCopied(true);
    onNotify?.(isID ? "Snippet Framer Motion disalin" : "Framer Motion snippet copied");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Style Selector + Replay + Copy */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {MOTION_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setStyleId(item.id);
                setPlayKey((k) => k + 1);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                styleId === item.id
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] text-xs font-bold text-[var(--text-main)] cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>{isID ? "Putar Ulang" : "Replay"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopySnippet}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{isID ? "Salin Kode" : "Copy Code"}</span>
          </button>
        </div>
      </div>

      {/* Live Kinetic Typography Stage */}
      <div
        onClick={replay}
        title={isID ? "Klik untuk putar ulang" : "Click to replay"}
        className="min-h-[210px] sm:min-h-[240px] rounded-3xl tone-mint p-6 sm:p-10 flex items-center justify-center text-center cursor-pointer select-none overflow-hidden"
      >
        <div
          key={`${styleId}-${playKey}`}
          className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] text-[var(--text-main)] max-w-3xl"
        >
          {styleId === "clip" &&
            words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-1"
              >
                <motion.span
                  initial={{ y: "112%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration,
                    delay: idx * stagger,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}

          {styleId === "wave" &&
            (text || " ").split("").map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 290 * speed,
                  damping: 18,
                  delay: idx * stagger * 0.45,
                }}
                className="inline-block"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}

          {styleId === "blur" &&
            words.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration,
                  delay: idx * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.26em]"
              >
                {word}
              </motion.span>
            ))}

          {styleId === "cipher" && (
            <CipherText text={text} speed={speed} playKey={playKey} />
          )}
        </div>
      </div>

      {/* Text Input & Motion Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)]">
        <div className="md:col-span-6">
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setPlayKey((k) => k + 1);
            }}
            placeholder={isID ? "Tulis kalimat eksperimen..." : "Type a custom headline..."}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
          />
        </div>

        <div className="md:col-span-3 flex items-center gap-2.5">
          <span className="text-xs font-semibold text-[var(--text-muted)] shrink-0">
            {isID ? "Kecepatan" : "Speed"} {speed}x
          </span>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.25"
            value={speed}
            onChange={(e) => {
              setSpeed(Number(e.target.value));
              setPlayKey((k) => k + 1);
            }}
            className="w-full accent-[var(--brand-blue)] cursor-pointer"
          />
        </div>

        <div className="md:col-span-3 flex items-center gap-2.5">
          <span className="text-xs font-semibold text-[var(--text-muted)] shrink-0">
            Stagger {staggerMs}ms
          </span>
          <input
            type="range"
            min="20"
            max="120"
            step="5"
            value={staggerMs}
            onChange={(e) => {
              setStaggerMs(Number(e.target.value));
              setPlayKey((k) => k + 1);
            }}
            className="w-full accent-[var(--brand-blue)] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
