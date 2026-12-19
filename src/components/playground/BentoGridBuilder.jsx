import { useState } from "react";
import { Plus, Trash2, Copy, Check, Maximize2 } from "lucide-react";

const SPANS = [
  { id: "1x1", col: 1, row: 1, cls: "md:col-span-1 md:row-span-1" },
  { id: "2x1", col: 2, row: 1, cls: "md:col-span-2 md:row-span-1" },
  { id: "1x2", col: 1, row: 2, cls: "md:col-span-1 md:row-span-2" },
  { id: "2x2", col: 2, row: 2, cls: "md:col-span-2 md:row-span-2" },
];

const BENTO_PRESETS = {
  portfolio: [
    { id: "b1", title: "Featured Work", tag: "Spotlight", span: "2x2", tone: "tone-mint" },
    { id: "b2", title: "2+ Years", tag: "Experience", span: "1x1", tone: "tone-cream" },
    { id: "b3", title: "Jakarta, ID", tag: "Location", span: "1x1", tone: "tone-mist" },
    { id: "b4", title: "Next.js · NestJS · Postgres", tag: "Core Stack", span: "2x1", tone: "tone-apricot" },
  ],
  dashboard: [
    { id: "b1", title: "Revenue Live", tag: "+24%", span: "2x1", tone: "tone-mint" },
    { id: "b2", title: "Active Users", tag: "1,420", span: "1x1", tone: "tone-mist" },
    { id: "b3", title: "Uptime", tag: "99.98%", span: "1x1", tone: "tone-cream" },
    { id: "b4", title: "Orders Stream", tag: "Real-Time", span: "2x1", tone: "tone-apricot" },
    { id: "b5", title: "System Health", tag: "Optimal", span: "2x1", tone: "tone-mint" },
  ],
  editorial: [
    { id: "b1", title: "Editorial Story", tag: "Cover", span: "2x2", tone: "tone-cream" },
    { id: "b2", title: "Notes", tag: "Journal", span: "1x2", tone: "tone-mint" },
    { id: "b3", title: "Contact", tag: "Direct", span: "1x1", tone: "tone-mist" },
    { id: "b4", title: "Archive", tag: "2026", span: "1x1", tone: "tone-apricot" },
  ],
};

const TONES = ["tone-mint", "tone-cream", "tone-mist", "tone-apricot"];

export default function BentoGridBuilder({ isID, onNotify }) {
  const [preset, setPreset] = useState("portfolio");
  const [items, setItems] = useState(BENTO_PRESETS.portfolio);
  const [gap, setGap] = useState(4); // Tailwind gap-3 / gap-4 / gap-5 / gap-6
  const [radius, setRadius] = useState("rounded-3xl");
  const [copied, setCopied] = useState(false);

  const loadPreset = (key) => {
    setPreset(key);
    setItems(BENTO_PRESETS[key].map((x) => ({ ...x })));
  };

  const cycleSpan = (id) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const idx = SPANS.findIndex((s) => s.id === item.span);
        const next = SPANS[(idx + 1) % SPANS.length];
        return { ...item, span: next.id };
      })
    );
  };

  const addTile = () => {
    if (items.length >= 10) return;
    const n = items.length + 1;
    setItems((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        title: `Card ${n}`,
        tag: "Module",
        span: "1x1",
        tone: TONES[n % TONES.length],
      },
    ]);
  };

  const removeTile = (e, id) => {
    e.stopPropagation();
    if (items.length <= 2) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const copyTailwind = () => {
    const gapCls = `gap-${gap}`;
    const children = items
      .map((item) => {
        const spanObj = SPANS.find((s) => s.id === item.span) || SPANS[0];
        return `  <div className="${spanObj.cls} ${radius} border p-6">\n    <span>${item.tag}</span>\n    <h3>${item.title}</h3>\n  </div>`;
      })
      .join("\n");
    const code = `<div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[130px] ${gapCls}">\n${children}\n</div>`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    onNotify?.(isID ? "Kode Tailwind Bento Grid disalin" : "Tailwind Bento Grid copied");
    setTimeout(() => setCopied(false), 1800);
  };

  const gapStyle = `${gap * 4}px`;

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "portfolio", label: "Portfolio" },
            { id: "dashboard", label: "Dashboard" },
            { id: "editorial", label: "Editorial" },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadPreset(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                preset === p.id
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addTile}
            disabled={items.length >= 10}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] disabled:opacity-40 text-xs font-bold text-[var(--text-main)] cursor-pointer"
          >
            <Plus size={13} />
            <span>{isID ? "Tambah Kartu" : "Add Tile"}</span>
          </button>

          <button
            type="button"
            onClick={copyTailwind}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{isID ? "Salin Tailwind" : "Copy Tailwind"}</span>
          </button>
        </div>
      </div>

      {/* Live Interactive Bento Grid */}
      <div
        style={{ gap: gapStyle }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[120px] p-4 rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-main)]"
      >
        {items.map((item) => {
          const spanObj = SPANS.find((s) => s.id === item.span) || SPANS[0];
          return (
            <div
              key={item.id}
              onClick={() => cycleSpan(item.id)}
              className={`group relative ${spanObj.cls} ${item.tone} ${radius} p-4 sm:p-5 flex flex-col justify-between cursor-pointer select-none transition-all hover:border-[var(--brand-blue)]`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-[var(--brand-blue)]">
                  {item.span}
                </span>

                <div className="flex items-center gap-1">
                  <span
                    title={isID ? "Klik untuk ubah ukuran" : "Click to resize"}
                    className="p-1 rounded-lg bg-[var(--bg-surface)]/80 text-[var(--text-muted)] group-hover:text-[var(--brand-blue)]"
                  >
                    <Maximize2 size={11} />
                  </span>
                  {items.length > 2 && (
                    <button
                      type="button"
                      onClick={(e) => removeTile(e, item.id)}
                      aria-label="Hapus kartu"
                      className="p-1 rounded-lg bg-[var(--bg-surface)]/80 text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 size={11} />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                  {item.tag}
                </span>
                <span className="block text-sm sm:text-base font-extrabold text-[var(--text-main)] leading-tight mt-0.5 truncate">
                  {item.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Spacing & Radius Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs">
        <span className="text-[var(--text-subtle)]">
          {isID
            ? "Klik kartu mana saja untuk mengubah ukurannya (1×1 → 2×1 → 1×2 → 2×2)."
            : "Click any tile to cycle its size (1×1 → 2×1 → 1×2 → 2×2)."}
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 font-semibold text-[var(--text-muted)]">
            <span>Gap</span>
            <input
              type="range"
              min="2"
              max="6"
              value={gap}
              onChange={(e) => setGap(Number(e.target.value))}
              className="w-20 accent-[var(--brand-blue)] cursor-pointer"
            />
          </label>

          <div className="flex items-center gap-1.5">
            {[
              { id: "rounded-xl", label: "Sharp" },
              { id: "rounded-2xl", label: "Soft" },
              { id: "rounded-3xl", label: "Round" },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRadius(r.id)}
                className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                  radius === r.id
                    ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                    : "bg-[var(--bg-elevated)] text-[var(--text-subtle)] border-[var(--border-main)]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
