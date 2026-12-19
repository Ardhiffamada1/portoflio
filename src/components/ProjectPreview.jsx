import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

const REAL_SCREENSHOTS = {
  "jualinaja-pos": {
    src: "/projects/jualinaja-pos-preview.jpg",
    title: "JualinAja POS",
    urlLabel: "jualinajapos.web.id",
    alt: "Preview asli aplikasi kasir cloud JualinAja POS",
  },
  nusava: {
    src: "/projects/nusava-preview.jpg",
    title: "Nusava",
    urlLabel: "nusava-jet.vercel.app",
    alt: "Preview asli aplikasi web Nusava Marketplace",
  },
};

function RealScreenshotPreview({ config }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  return (
    <>
      <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-black/[0.06] dark:border-white/[0.08] shadow-xs overflow-hidden select-none">
        {/* Clean Minimal Browser Topbar */}
        <div className="px-3 py-2 border-b border-[var(--border-main)] flex items-center justify-between gap-2 bg-[var(--bg-elevated)]/80">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
            </span>
            <span className="text-[10.5px] font-medium text-[var(--text-subtle)] truncate">
              {config.urlLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`Perbesar preview ${config.title}`}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shrink-0"
          >
            <Maximize2 size={11} />
            <span className="hidden sm:inline">Perbesar</span>
          </button>
        </div>

        {/* Crisp Real Screenshot */}
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="group relative block w-full aspect-[16/10] bg-white overflow-hidden cursor-zoom-in text-left"
          aria-label={`Lihat tampilan penuh ${config.title}`}
        >
          <img
            src={config.src}
            alt={config.alt}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300 block"
          />
        </button>
      </div>

      {/* Fullscreen Lightbox Preview */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setZoomed(false)}
                className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center cursor-zoom-out"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-white/15 shadow-2xl cursor-default"
                >
                  <div className="px-4 py-2.5 border-b border-[var(--border-main)] bg-[var(--bg-elevated)] flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[var(--text-main)]">
                      {config.urlLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomed(false)}
                      aria-label="Tutup preview"
                      className="p-1.5 rounded-lg text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="max-h-[82vh] overflow-auto bg-white">
                    <img
                      src={config.src}
                      alt={config.alt}
                      className="w-full h-auto block"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

function PosPreview() {
  const [tab, setTab] = useState("kasir");
  const tabs = [
    { id: "kasir", label: "Kasir" },
    { id: "kds", label: "Dapur KDS" },
    { id: "ai", label: "AI Insight" },
  ];

  return (
    <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-black/[0.06] dark:border-white/[0.08] shadow-xs overflow-hidden text-[11px] select-none">
      <div className="px-3.5 py-2.5 border-b border-[var(--border-main)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-elevated)]/70">
        <span className="font-bold text-[var(--text-main)]">JualinAja POS</span>
        <div className="flex items-center gap-1 bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-main)]">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B]"
                    : "text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 min-h-[146px] flex items-center">
        <AnimatePresence mode="wait">
          {tab === "kasir" && (
            <motion.div
              key="kasir"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="w-full grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-7 space-y-2">
                <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-[var(--bg-elevated)]">
                  <span className="font-medium text-[var(--text-main)]">
                    Kopi Susu Aren ×2
                  </span>
                  <span className="font-mono text-[var(--text-subtle)]">
                    44k
                  </span>
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-[var(--bg-elevated)]">
                  <span className="font-medium text-[var(--text-main)]">
                    Croissant Butter ×1
                  </span>
                  <span className="font-mono text-[var(--text-subtle)]">
                    28k
                  </span>
                </div>
                <div className="flex items-center justify-between px-2 text-[10px] text-[var(--text-muted)]">
                  <span>QR Meja 04 · ESC/POS</span>
                  <span className="font-semibold text-[var(--brand-sage)]">
                    WebSocket Sync
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 rounded-xl tone-mint p-3 flex flex-col justify-between gap-2">
                <div>
                  <span className="block text-[10px] text-[var(--text-muted)]">
                    Omzet Cabang #01
                  </span>
                  <span className="block text-sm font-extrabold text-[var(--text-main)] mt-0.5">
                    Rp 4,82 jt
                  </span>
                </div>
                <div className="pt-2 flex items-end gap-1.5 h-10">
                  <span className="flex-1 rounded-t bg-[var(--brand-sage)]/30 h-4" />
                  <span className="flex-1 rounded-t bg-[var(--brand-sage)]/45 h-6" />
                  <span className="flex-1 rounded-t bg-[var(--brand-sage)]/65 h-5" />
                  <span className="flex-1 rounded-t bg-[var(--brand-sage)] h-9" />
                </div>
              </div>
            </motion.div>
          )}

          {tab === "kds" && (
            <motion.div
              key="kds"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="w-full space-y-2"
            >
              {[
                {
                  order: "#108 · Meja 04",
                  items: "2x Kopi Susu Aren, 1x Croissant",
                  status: "Diproses · 2m",
                  done: false,
                },
                {
                  order: "#107 · QR Takeaway",
                  items: "1x Matcha Latte, 1x Rice Bowl",
                  status: "Siap Antar",
                  done: true,
                },
                {
                  order: "#109 · Meja 02",
                  items: "3x Espresso Tonic",
                  status: "Antre · Baru",
                  done: false,
                },
              ].map((ticket) => (
                <div
                  key={ticket.order}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--bg-elevated)]"
                >
                  <div className="min-w-0">
                    <span className="block font-bold text-[var(--text-main)]">
                      {ticket.order}
                    </span>
                    <span className="block text-[10px] text-[var(--text-subtle)] truncate">
                      {ticket.items}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                      ticket.done
                        ? "tone-mint text-[var(--brand-sage)]"
                        : "tone-apricot text-[var(--brand-apricot)]"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {tab === "ai" && (
            <motion.div
              key="ai"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="w-full space-y-2.5"
            >
              <div className="rounded-xl tone-mint p-3 space-y-1">
                <span className="text-[10px] font-bold text-[var(--brand-sage)]">
                  Ringkasan NVIDIA NIM AI
                </span>
                <p className="text-[11px] text-[var(--text-main)] leading-snug">
                  Margin tertinggi minggu ini: <strong>Kopi Susu Aren</strong>{" "}
                  (HPP WAC Rp 8.400 · Laba bersih +18%).
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="px-3 py-2 rounded-xl bg-[var(--bg-elevated)]">
                  <span className="block text-[9.5px] text-[var(--text-muted)]">
                    Stok Bahan (BOM)
                  </span>
                  <span className="font-bold text-[var(--brand-apricot)]">
                    Susu Oat menipis (4L)
                  </span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-[var(--bg-elevated)]">
                  <span className="block text-[9.5px] text-[var(--text-muted)]">
                    Estimasi Laba Hari Ini
                  </span>
                  <span className="font-bold text-[var(--text-main)]">
                    Rp 1,94 jt
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function NusavaPreview() {
  const [cat, setCat] = useState("kuliner");
  const catalog = {
    kuliner: [
      { name: "Bakpia Pathok", city: "Yogyakarta", price: "Rp 45rb" },
      { name: "Lumpia Vakum", city: "Semarang", price: "Rp 62rb" },
      { name: "Bika Ambon", city: "Medan", price: "Rp 75rb" },
    ],
    kerajinan: [
      { name: "Tenun Ikat", city: "NTT", price: "Rp 185rb" },
      { name: "Batik Tulis", city: "Pekalongan", price: "Rp 240rb" },
      { name: "Anyaman Rotan", city: "Bali", price: "Rp 110rb" },
    ],
  };

  return (
    <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-black/[0.06] dark:border-white/[0.08] shadow-xs overflow-hidden text-[11px] select-none">
      <div className="px-3.5 py-2.5 border-b border-[var(--border-main)] flex items-center justify-between gap-2 bg-[var(--bg-elevated)]/70">
        <span className="font-bold text-[var(--text-main)]">Nusava</span>
        <div className="flex items-center gap-1 bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-main)]">
          {[
            { id: "kuliner", label: "Kuliner" },
            { id: "kerajinan", label: "Kerajinan" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCat(item.id)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                cat === item.id
                  ? "bg-[var(--brand-coral)] text-white dark:text-[#0A0A0B]"
                  : "text-[var(--text-subtle)] hover:text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 min-h-[126px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2.5"
          >
            {catalog[cat].map((item, idx) => (
              <div
                key={item.name}
                className={`rounded-xl bg-[var(--bg-elevated)] p-2.5 space-y-2 ${
                  idx === 2 ? "hidden sm:block" : ""
                }`}
              >
                <div className="h-7 rounded-lg tone-apricot" />
                <div className="space-y-0.5">
                  <span className="block font-bold text-[var(--text-main)] truncate">
                    {item.name}
                  </span>
                  <span className="block text-[9.5px] text-[var(--text-muted)]">
                    {item.city}
                  </span>
                  <span className="block font-mono text-[10px] font-semibold text-[var(--brand-apricot)]">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function CariClipperPreview() {
  const [filter, setFilter] = useState("all");
  const clippers = [
    {
      initials: "RD",
      name: "Raka Editor",
      spec: "Podcast & Gaming Clips",
      type: "podcast",
      rate: "Rp 50rb/klip",
    },
    {
      initials: "AN",
      name: "Alya Motion",
      spec: "Reels, Shorts & Subtitle",
      type: "short",
      rate: "Rp 65rb/klip",
    },
  ];

  const visible =
    filter === "all" ? clippers : clippers.filter((c) => c.type === filter);

  return (
    <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-black/[0.06] dark:border-white/[0.08] shadow-xs overflow-hidden text-[11px] select-none">
      <div className="px-3.5 py-2.5 border-b border-[var(--border-main)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-elevated)]/70">
        <span className="font-bold text-[var(--text-main)]">CariClipper</span>
        <div className="flex items-center gap-1 bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-main)]">
          {[
            { id: "all", label: "Semua" },
            { id: "short", label: "Short-Form" },
            { id: "podcast", label: "Podcast" },
          ].map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`relative px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-white dark:text-[#0A0A0B]"
                    : "text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cariClipperTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[var(--brand-blue)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 min-h-[126px] flex flex-col justify-center space-y-2">
        {visible.map((clipper) => (
          <div
            key={clipper.name}
            className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[var(--bg-elevated)]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-full tone-mist flex items-center justify-center text-[10px] font-bold text-[var(--text-main)] shrink-0">
                {clipper.initials}
              </span>
              <div className="min-w-0">
                <span className="block font-bold text-[var(--text-main)] truncate">
                  {clipper.name}
                </span>
                <span className="block text-[10px] text-[var(--text-muted)] truncate">
                  {clipper.spec}
                </span>
              </div>
            </div>
            <span className="font-mono text-[10px] font-semibold text-[var(--brand-sage)] shrink-0">
              {clipper.rate}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WmsPreview() {
  const [filter, setFilter] = useState("all");
  const rows = [
    {
      sku: "SKU-104",
      item: "Kemasan Box M",
      qty: "1.240",
      delta: "+120",
      type: "in",
    },
    {
      sku: "SKU-219",
      item: "Label Thermal 80mm",
      qty: "340",
      delta: "-45",
      type: "out",
    },
    {
      sku: "SKU-308",
      item: "Pouch Aluminium",
      qty: "890",
      delta: "+200",
      type: "in",
    },
  ];

  const visible =
    filter === "all" ? rows : rows.filter((r) => r.type === filter);

  return (
    <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-black/[0.06] dark:border-white/[0.08] shadow-xs overflow-hidden text-[11px] select-none">
      <div className="px-3.5 py-2.5 border-b border-[var(--border-main)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-elevated)]/70">
        <span className="font-bold text-[var(--text-main)]">
          WMS · Log Stok Gudang
        </span>
        <div className="flex items-center gap-1 bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-main)]">
          {[
            { id: "all", label: "Semua" },
            { id: "in", label: "Masuk" },
            { id: "out", label: "Keluar" },
          ].map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`relative px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-white dark:text-[#0A0A0B]"
                    : "text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="wmsTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[var(--brand-blue)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 min-h-[138px] flex flex-col justify-center space-y-2">
        {visible.map((row) => (
          <div
            key={row.sku}
            className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-[var(--bg-elevated)]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                {row.sku}
              </span>
              <span className="font-semibold text-[var(--text-main)] truncate">
                {row.item}
              </span>
            </div>
            <div className="flex items-center gap-2.5 font-mono shrink-0">
              <span className="text-[var(--text-subtle)]">{row.qty}</span>
              <span
                className={`font-bold min-w-[34px] text-right ${
                  row.type === "in"
                    ? "text-[var(--brand-sage)]"
                    : "text-[var(--brand-apricot)]"
                }`}
              >
                {row.delta}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectPreview({ id }) {
  if (REAL_SCREENSHOTS[id]) {
    return <RealScreenshotPreview config={REAL_SCREENSHOTS[id]} />;
  }
  if (id === "jualinaja-pos") return <PosPreview />;
  if (id === "nusava") return <NusavaPreview />;
  if (id === "cariclipper") return <CariClipperPreview />;
  return <WmsPreview />;
}
