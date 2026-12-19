import { useState, useRef, useEffect } from "react";
import { Download, Copy, Check, Shuffle } from "lucide-react";

const MESH_PRESETS = [
  {
    id: "sage",
    name: "Editorial Sage",
    base: "#F5F8F6",
    orbs: [
      { x: 0.22, y: 0.28, r: 0.56, color: "#A7D7C5" },
      { x: 0.78, y: 0.24, r: 0.54, color: "#D9EFE6" },
      { x: 0.72, y: 0.78, r: 0.58, color: "#2F6657" },
      { x: 0.26, y: 0.76, r: 0.5, color: "#CBD5E1" },
    ],
  },
  {
    id: "obsidian",
    name: "Midnight Cobalt",
    base: "#090A0F",
    orbs: [
      { x: 0.24, y: 0.26, r: 0.58, color: "#1D4ED8" },
      { x: 0.78, y: 0.3, r: 0.52, color: "#6366F1" },
      { x: 0.65, y: 0.8, r: 0.55, color: "#0EA5E9" },
      { x: 0.2, y: 0.78, r: 0.5, color: "#1E1B4B" },
    ],
  },
  {
    id: "ivory",
    name: "Warm Sand",
    base: "#FAF7F2",
    orbs: [
      { x: 0.25, y: 0.3, r: 0.58, color: "#E9D5C3" },
      { x: 0.78, y: 0.26, r: 0.54, color: "#F4C4A8" },
      { x: 0.68, y: 0.76, r: 0.55, color: "#C6D7CF" },
      { x: 0.22, y: 0.78, r: 0.52, color: "#E6E2D8" },
    ],
  },
  {
    id: "forest",
    name: "Deep Aurora",
    base: "#081412",
    orbs: [
      { x: 0.2, y: 0.28, r: 0.56, color: "#0F766E" },
      { x: 0.76, y: 0.26, r: 0.54, color: "#34D399" },
      { x: 0.7, y: 0.78, r: 0.52, color: "#2563EB" },
      { x: 0.24, y: 0.78, r: 0.5, color: "#134E4A" },
    ],
  },
];

const EXPORT_SIZES = {
  desktop: { label: "Desktop (1920×1080)", w: 1920, h: 1080 },
  mobile: { label: "Mobile (1080×1920)", w: 1080, h: 1920 },
};

function renderMeshToCanvas(canvas, base, orbs, grain) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const maxDim = Math.max(w, h);

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  orbs.forEach((orb) => {
    const cx = orb.x * w;
    const cy = orb.y * h;
    const rad = orb.r * maxDim;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0, orb.color);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });
  ctx.globalAlpha = 1;

  if (grain > 0) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const strength = grain * 0.55;
    for (let i = 0; i < data.length; i += 4) {
      const n = (Math.random() - 0.5) * strength;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
    ctx.putImageData(imgData, 0, 0);
  }
}

export default function MeshWallpaperMaker({ isID, onNotify }) {
  const [presetId, setPresetId] = useState("sage");
  const [base, setBase] = useState(MESH_PRESETS[0].base);
  const [orbs, setOrbs] = useState(MESH_PRESETS[0].orbs);
  const [grain, setGrain] = useState(24);
  const [exportSize, setExportSize] = useState("desktop");
  const [copied, setCopied] = useState(false);

  const previewRef = useRef(null);
  const stageRef = useRef(null);
  const draggingIdx = useRef(null);

  useEffect(() => {
    const canvas = previewRef.current;
    if (!canvas) return;
    canvas.width = 760;
    canvas.height = 428;
    renderMeshToCanvas(canvas, base, orbs, grain);
  }, [base, orbs, grain]);

  const applyPreset = (preset) => {
    setPresetId(preset.id);
    setBase(preset.base);
    setOrbs(preset.orbs.map((o) => ({ ...o })));
  };

  const handleShuffle = () => {
    const nextIdx =
      (MESH_PRESETS.findIndex((p) => p.id === presetId) + 1) %
      MESH_PRESETS.length;
    const next = MESH_PRESETS[nextIdx];
    setPresetId(next.id);
    setBase(next.base);
    setOrbs(
      next.orbs.map((o) => ({
        ...o,
        x: Math.max(0.12, Math.min(0.88, o.x + (Math.random() - 0.5) * 0.25)),
        y: Math.max(0.12, Math.min(0.88, o.y + (Math.random() - 0.5) * 0.25)),
      }))
    );
  };

  const handleOrbPointerDown = (e, idx) => {
    e.stopPropagation();
    draggingIdx.current = idx;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleStagePointerMove = (e) => {
    const idx = draggingIdx.current;
    const stage = stageRef.current;
    if (idx === null || !stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
    setOrbs((prev) =>
      prev.map((o, i) => (i === idx ? { ...o, x: nx, y: ny } : o))
    );
  };

  const handleStagePointerUp = () => {
    draggingIdx.current = null;
  };

  const handleDownload = () => {
    const dims = EXPORT_SIZES[exportSize];
    const offscreen = document.createElement("canvas");
    offscreen.width = dims.w;
    offscreen.height = dims.h;
    renderMeshToCanvas(offscreen, base, orbs, grain);
    const a = document.createElement("a");
    a.href = offscreen.toDataURL("image/png");
    a.download = `mesh-wallpaper-${presetId}-${exportSize}.png`;
    a.click();
    onNotify?.(
      isID
        ? `Wallpaper ${dims.w}×${dims.h} berhasil diunduh`
        : `${dims.w}×${dims.h} wallpaper downloaded`
    );
  };

  const handleCopyCss = () => {
    const layers = orbs
      .map(
        (o) =>
          `radial-gradient(circle at ${Math.round(o.x * 100)}% ${Math.round(o.y * 100)}%, ${o.color}, transparent 60%)`
      )
      .join(",\n    ");
    const css = `background-color: ${base};\nbackground-image:\n    ${layers};`;
    navigator.clipboard.writeText(css);
    setCopied(true);
    onNotify?.(isID ? "CSS Mesh Gradient disalin" : "CSS Mesh Gradient copied");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {MESH_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                presetId === preset.id
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)]"
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] text-xs font-semibold text-[var(--text-main)] cursor-pointer"
          >
            <Shuffle size={13} />
            <span>{isID ? "Acak Nuansa" : "Shuffle"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCss}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] text-xs font-semibold text-[var(--text-main)] cursor-pointer"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>CSS</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
          >
            <Download size={13} />
            <span>{isID ? "Unduh PNG" : "Download PNG"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Draggable Orb Stage */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerLeave={handleStagePointerUp}
        className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-[var(--border-main)] select-none touch-none shadow-sm"
      >
        <canvas ref={previewRef} className="w-full h-full block" />

        {orbs.map((orb, idx) => (
          <button
            key={idx}
            type="button"
            onPointerDown={(e) => handleOrbPointerDown(e, idx)}
            style={{
              left: `${orb.x * 100}%`,
              top: `${orb.y * 100}%`,
              backgroundColor: orb.color,
            }}
            aria-label={`Geser titik warna ${idx + 1}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-white shadow-md cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
          />
        ))}

        <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-white">
          {isID ? "Seret 4 titik warna di kanvas" : "Drag the 4 color orbs directly"}
        </div>
      </div>

      {/* Bottom Controls: Color Swatches, Grain, Export Resolution */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)]">
        <div className="md:col-span-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[var(--text-muted)] mr-1">
            {isID ? "Warna:" : "Colors:"}
          </span>
          {orbs.map((orb, idx) => (
            <label
              key={idx}
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-main)] cursor-pointer"
            >
              <input
                type="color"
                value={orb.color}
                onChange={(e) =>
                  setOrbs((prev) =>
                    prev.map((o, i) =>
                      i === idx ? { ...o, color: e.target.value } : o
                    )
                  )
                }
                className="w-5 h-5 border-0 bg-transparent cursor-pointer"
              />
            </label>
          ))}
        </div>

        <div className="md:col-span-3 flex items-center gap-2.5">
          <span className="text-xs font-semibold text-[var(--text-muted)] shrink-0">
            Grain
          </span>
          <input
            type="range"
            min="0"
            max="65"
            value={grain}
            onChange={(e) => setGrain(Number(e.target.value))}
            className="w-full accent-[var(--brand-blue)] cursor-pointer"
          />
        </div>

        <div className="md:col-span-4 flex items-center justify-end gap-2">
          {Object.entries(EXPORT_SIZES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setExportSize(key)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer ${
                exportSize === key
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
