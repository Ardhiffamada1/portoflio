import { useState, useRef, useEffect } from "react";
import { Download, Shuffle } from "lucide-react";

const THEMES = [
  {
    id: "sage",
    name: "Editorial Sage",
    bg: "#FFFFFF",
    card: "#EDF5F0",
    border: "#D5E5DC",
    accent: "#2F6657",
    text: "#181B1A",
    muted: "#555C59",
    dot: "#C6DBD0",
  },
  {
    id: "obsidian",
    name: "Obsidian Blue",
    bg: "#0A0A0B",
    card: "#131419",
    border: "#252836",
    accent: "#60A5FA",
    text: "#F4F4F6",
    muted: "#A4A4B0",
    dot: "#252836",
  },
  {
    id: "ivory",
    name: "Warm Ivory",
    bg: "#FAF8F5",
    card: "#F0ECE4",
    border: "#E2DCD0",
    accent: "#3D405B",
    text: "#1D1E22",
    muted: "#64666E",
    dot: "#D5CEC0",
  },
  {
    id: "forest",
    name: "Deep Forest",
    bg: "#10211C",
    card: "#172E27",
    border: "#25453B",
    accent: "#6EE7B7",
    text: "#F3FAF7",
    muted: "#9BB5AC",
    dot: "#244238",
  },
  {
    id: "mono",
    name: "Studio Mono",
    bg: "#111113",
    card: "#1B1B1F",
    border: "#2C2C33",
    accent: "#E4E4E7",
    text: "#FAFAFA",
    muted: "#A1A1AA",
    dot: "#2B2B32",
  },
];

const FORMATS = {
  og: { label: "Open Graph (1200×630)", w: 1200, h: 630 },
  linkedin: { label: "LinkedIn Banner (1584×396)", w: 1584, h: 396 },
};

function wrapLines(ctx, text, maxWidth, maxLines = 2) {
  const words = (text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
      if (lines.length === maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

export default function OgBannerMaker({ isID, onNotify }) {
  const [format, setFormat] = useState("og");
  const [themeId, setThemeId] = useState("sage");
  const [pattern, setPattern] = useState("dots");
  const [badge, setBadge] = useState("Full-Stack Engineer");
  const [title, setTitle] = useState("Building fast, clean web products.");
  const [subtitle, setSubtitle] = useState(
    "Next.js · TypeScript · NestJS · PostgreSQL · Docker"
  );
  const [author, setAuthor] = useState("ardhiffa.dev");

  const canvasRef = useRef(null);
  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const dims = FORMATS[format];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { w, h } = dims;
    const isBanner = format === "linkedin";

    canvas.width = w;
    canvas.height = h;

    // 1. Background
    ctx.fillStyle = activeTheme.bg;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle geometric pattern
    if (pattern === "dots") {
      ctx.fillStyle = activeTheme.dot;
      const gap = 28;
      for (let x = 24; x < w; x += gap) {
        for (let y = 24; y < h; y += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === "grid") {
      ctx.strokeStyle = activeTheme.border;
      ctx.lineWidth = 1;
      const gap = 48;
      for (let x = 0; x <= w; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    // 3. Soft editorial inner panel
    const pad = isBanner ? 28 : 44;
    const radius = isBanner ? 24 : 32;
    ctx.fillStyle = activeTheme.card;
    ctx.strokeStyle = activeTheme.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, radius);
    ctx.fill();
    ctx.stroke();

    // 4. Right decorative accent bar
    const barW = isBanner ? 10 : 12;
    ctx.fillStyle = activeTheme.accent;
    ctx.beginPath();
    ctx.roundRect(pad + 44, pad + (isBanner ? 44 : 56), 54, barW, 6);
    ctx.fill();

    // 5. Eyebrow tag
    const leftX = pad + 44;
    const maxTextW = w - leftX * 2 - 20;
    ctx.fillStyle = activeTheme.accent;
    ctx.font = `700 ${isBanner ? 20 : 22}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(badge || "", leftX + 70, pad + (isBanner ? 56 : 69));

    // 6. Main headline
    const titleSize = isBanner ? 54 : 68;
    ctx.fillStyle = activeTheme.text;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const lines = wrapLines(ctx, title, maxTextW, 2);
    const startY = isBanner ? pad + 140 : pad + 188;
    const lineH = isBanner ? 66 : 82;
    lines.forEach((line, i) => {
      ctx.fillText(line, leftX, startY + i * lineH);
    });

    // 7. Subtitle
    const subY = startY + lines.length * lineH + (isBanner ? 12 : 24);
    ctx.fillStyle = activeTheme.muted;
    ctx.font = `500 ${isBanner ? 22 : 25}px "JetBrains Mono", monospace`;
    ctx.fillText(subtitle.slice(0, 68), leftX, subY);

    // 8. Footer signature
    const footY = h - pad - (isBanner ? 34 : 46);
    ctx.fillStyle = activeTheme.text;
    ctx.font = `700 ${isBanner ? 20 : 22}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(author || "", leftX, footY);

    // Accent dot beside signature
    const authorW = ctx.measureText(author || "").width;
    if (author) {
      ctx.fillStyle = activeTheme.accent;
      ctx.beginPath();
      ctx.arc(leftX + authorW + 16, footY - 7, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [dims, format, activeTheme, pattern, badge, title, subtitle, author]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${format}-card-${themeId}.png`;
    a.click();
    onNotify?.(isID ? "Gambar PNG HD berhasil diunduh" : "HD PNG downloaded");
  };

  const randomize = () => {
    const next = THEMES[(THEMES.findIndex((t) => t.id === themeId) + 1) % THEMES.length];
    setThemeId(next.id);
    setPattern((p) => (p === "dots" ? "grid" : p === "grid" ? "clean" : "dots"));
  };

  return (
    <div className="space-y-6">
      {/* Live Canvas Preview */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-main)] p-4 sm:p-6 flex flex-col items-center gap-4">
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(FORMATS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFormat(key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  format === key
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
              onClick={randomize}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--brand-blue)] transition-colors cursor-pointer"
            >
              <Shuffle size={13} />
              <span>{isID ? "Acak Gaya" : "Shuffle Style"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold transition-colors cursor-pointer"
            >
              <Download size={13} />
              <span>{isID ? "Unduh PNG HD" : "Download HD PNG"}</span>
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="w-full h-auto rounded-2xl border border-[var(--border-main)] shadow-sm block"
        />
      </div>

      {/* Editor Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <label className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Label Atas" : "Top Tag"}
            </span>
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Nama / Domain" : "Name / Domain"}
            </span>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
            />
          </label>

          <label className="sm:col-span-2 space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Judul Utama" : "Headline"}
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
            />
          </label>

          <label className="sm:col-span-2 space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Subjudul / Stack" : "Subtitle / Stack"}
            </span>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs font-mono text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
            />
          </label>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Preset Warna" : "Color Preset"}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setThemeId(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    themeId === item.id
                      ? "border-[var(--brand-blue)] bg-[var(--bg-elevated)] text-[var(--text-main)]"
                      : "border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${item.bg} 50%, ${item.accent} 50%)`,
                    }}
                  />
                  <span className="truncate">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[var(--text-muted)]">
              {isID ? "Tekstur Latar" : "Background Texture"}
            </span>
            <div className="flex items-center gap-2">
              {[
                { id: "dots", label: isID ? "Titik Halus" : "Subtle Dots" },
                { id: "grid", label: "Grid" },
                { id: "clean", label: isID ? "Polos" : "Clean" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPattern(opt.id)}
                  className={`flex-1 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    pattern === opt.id
                      ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                      : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
