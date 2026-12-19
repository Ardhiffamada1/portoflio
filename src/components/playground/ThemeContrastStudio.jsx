import { useState } from "react";
import { Shuffle, Copy, Check, Sun, Moon } from "lucide-react";

const CURATED_ACCENTS = [
  { name: "Soft Sage", hex: "#2F6657" },
  { name: "Royal Cobalt", hex: "#2563EB" },
  { name: "Deep Indigo", hex: "#4F46E5" },
  { name: "Warm Terracotta", hex: "#B4533C" },
  { name: "Forest Pine", hex: "#1F5E4B" },
  { name: "Plum Ink", hex: "#6D28D9" },
  { name: "Ocean Teal", hex: "#0F766E" },
  { name: "Graphite", hex: "#27272A" },
];

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const [bright, dark] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (bright + 0.05) / (dark + 0.05);
}

function mixHex(hex, targetHex, weight) {
  const a = hexToRgb(hex);
  const b = hexToRgb(targetHex);
  const out = a.map((v, i) => Math.round(v * (1 - weight) + b[i] * weight));
  return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export default function ThemeContrastStudio({ isID, onNotify }) {
  const [accent, setAccent] = useState("#2F6657");
  const [copiedMode, setCopiedMode] = useState("");

  const lightSoft = mixHex(accent, "#FFFFFF", 0.9);
  const darkAccent = mixHex(accent, "#FFFFFF", 0.42);
  const darkSoft = mixHex(accent, "#0A0A0B", 0.82);

  const lightRatio = contrastRatio(accent, "#FFFFFF");
  const darkRatio = contrastRatio(darkAccent, "#0A0A0B");

  const getGrade = (ratio) => {
    if (ratio >= 7) return "AAA";
    if (ratio >= 4.5) return "AA";
    if (ratio >= 3) return "AA Large";
    return "Low";
  };

  const handleRandom = () => {
    const idx = Math.floor(Math.random() * CURATED_ACCENTS.length);
    const next = CURATED_ACCENTS[idx].hex;
    if (next.toLowerCase() === accent.toLowerCase()) {
      setAccent(CURATED_ACCENTS[(idx + 1) % CURATED_ACCENTS.length].hex);
    } else {
      setAccent(next);
    }
  };

  const copyTokens = (type) => {
    const cssText =
      type === "css"
        ? `:root {\n  --bg-main: #ffffff;\n  --text-main: #181b1a;\n  --accent: ${accent};\n  --accent-soft: ${lightSoft};\n}\n\nhtml.dark {\n  --bg-main: #0a0a0b;\n  --text-main: #f4f4f6;\n  --accent: ${darkAccent};\n  --accent-soft: ${darkSoft};\n}`
        : `@theme {\n  --color-accent-light: ${accent};\n  --color-accent-soft-light: ${lightSoft};\n  --color-accent-dark: ${darkAccent};\n  --color-accent-soft-dark: ${darkSoft};\n}`;

    navigator.clipboard.writeText(cssText);
    setCopiedMode(type);
    onNotify?.(
      isID
        ? `Token ${type.toUpperCase()} berhasil disalin`
        : `${type.toUpperCase()} tokens copied`
    );
    setTimeout(() => setCopiedMode(""), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Accent Picker & Curated Swatches */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)]">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] cursor-pointer">
            <input
              type="color"
              value={accent}
              onChange={(e) => setAccent(e.target.value)}
              className="w-6 h-6 rounded-md border-0 bg-transparent cursor-pointer"
              aria-label="Pilih warna aksen"
            />
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-main)]">
              {accent}
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-1.5">
            {CURATED_ACCENTS.map((item) => (
              <button
                key={item.hex}
                type="button"
                title={item.name}
                onClick={() => setAccent(item.hex)}
                style={{ backgroundColor: item.hex }}
                className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer hover:scale-110 ${
                  accent.toLowerCase() === item.hex.toLowerCase()
                    ? "border-[var(--text-main)] scale-110"
                    : "border-white/70 dark:border-black/40"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleRandom}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] text-xs font-bold text-[var(--text-main)] transition-colors cursor-pointer"
        >
          <Shuffle size={13} />
          <span>{isID ? "Acak Palet" : "Randomize"}</span>
        </button>
      </div>

      {/* Live Side-by-Side Light & Dark Mini UI Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Light Mode Preview */}
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#181B1A]">
              <Sun size={14} style={{ color: accent }} />
              <span>Light Mode</span>
            </span>
            <span
              style={{ backgroundColor: lightSoft, color: accent }}
              className="px-2.5 py-1 rounded-full font-mono text-[11px] font-bold"
            >
              {lightRatio.toFixed(2)}:1 · {getGrade(lightRatio)}
            </span>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xl font-extrabold tracking-tight text-[#181B1A]">
              {isID ? "Antarmuka bersih & nyaman" : "Clean, readable interface"}
            </h4>
            <p className="text-xs leading-relaxed text-[#555C59]">
              {isID
                ? "Cek keseimbangan kontras tombol utama, permukaan lembut, dan tipografi di kanvas putih."
                : "Inspect primary button contrast, soft tint surfaces, and typography on a crisp white canvas."}
            </p>
          </div>

          <div
            style={{ backgroundColor: lightSoft }}
            className="rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div>
              <span className="block text-[10.5px] font-medium text-[#555C59]">
                {isID ? "Warna Aksen" : "Accent Surface"}
              </span>
              <span
                style={{ color: accent }}
                className="font-mono text-xs font-bold uppercase"
              >
                {accent} / {lightSoft}
              </span>
            </div>
            <span
              style={{ backgroundColor: accent }}
              className="px-3.5 py-2 rounded-xl text-white text-xs font-bold shrink-0"
            >
              {isID ? "Tombol Aksi" : "Primary CTA"}
            </span>
          </div>
        </div>

        {/* Dark Mode Preview */}
        <div className="rounded-3xl bg-[#0A0A0B] border border-[#25252B] p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4F4F6]">
              <Moon size={14} style={{ color: darkAccent }} />
              <span>Dark Mode (Obsidian)</span>
            </span>
            <span
              style={{ backgroundColor: darkSoft, color: darkAccent }}
              className="px-2.5 py-1 rounded-full font-mono text-[11px] font-bold"
            >
              {darkRatio.toFixed(2)}:1 · {getGrade(darkRatio)}
            </span>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xl font-extrabold tracking-tight text-[#F4F4F6]">
              {isID ? "Gelap netral yang tajam" : "Crisp neutral dark theme"}
            </h4>
            <p className="text-xs leading-relaxed text-[#A4A4B0]">
              {isID
                ? "Aksen otomatis dinaikkan kecerahannya agar tetap terbaca tajam di atas latar obsidian."
                : "Accent luminosity lifts automatically to stay sharp and accessible on deep obsidian surfaces."}
            </p>
          </div>

          <div
            style={{ backgroundColor: darkSoft }}
            className="rounded-2xl p-4 border border-[#25252B] flex items-center justify-between gap-3"
          >
            <div>
              <span className="block text-[10.5px] font-medium text-[#A4A4B0]">
                {isID ? "Aksen Adaptif" : "Adaptive Accent"}
              </span>
              <span
                style={{ color: darkAccent }}
                className="font-mono text-xs font-bold uppercase"
              >
                {darkAccent} / {darkSoft}
              </span>
            </div>
            <span
              style={{ backgroundColor: darkAccent }}
              className="px-3.5 py-2 rounded-xl text-[#0A0A0B] text-xs font-bold shrink-0"
            >
              {isID ? "Tombol Aksi" : "Primary CTA"}
            </span>
          </div>
        </div>
      </div>

      {/* Export Token Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
        <p className="text-xs text-[var(--text-subtle)]">
          {isID
            ? "Siap dipakai langsung di proyek CSS atau Tailwind CSS v4 Anda:"
            : "Ready to paste directly into your CSS or Tailwind CSS v4 project:"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyTokens("css")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold transition-colors cursor-pointer"
          >
            {copiedMode === "css" ? <Check size={13} /> : <Copy size={13} />}
            <span>{isID ? "Salin CSS Variables" : "Copy CSS Variables"}</span>
          </button>

          <button
            type="button"
            onClick={() => copyTokens("tailwind")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-elevated)] hover:border-[var(--brand-blue)] text-xs font-bold text-[var(--text-main)] transition-colors cursor-pointer"
          >
            {copiedMode === "tailwind" ? <Check size={13} /> : <Copy size={13} />}
            <span>{isID ? "Salin Tailwind @theme" : "Copy Tailwind @theme"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
