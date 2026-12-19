import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Copy,
  Check,
  Code2,
  Eye,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Plus,
  X,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Info,
  AlertCircle,
  Bell,
  Settings,
  User,
  LogOut,
  CreditCard,
  Monitor,
  Smartphone,
} from "lucide-react";
import { COMPONENT_GROUPS, ALL_COMPONENTS } from "./componentLibraryData";

/* =========================================================
   12 Live Interactive Component Previews (shadcn / Geist craft)
   ========================================================= */

function ButtonPreview({ isID }) {
  const [loading, setLoading] = useState(false);

  const triggerLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1400);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        className="px-4 py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-2xs"
      >
        {isID ? "Aksi Utama" : "Primary"}
      </button>

      <button
        type="button"
        className="px-4 py-2.5 rounded-xl tone-mint text-[var(--brand-blue)] text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
      >
        Secondary
      </button>

      <button
        type="button"
        className="px-4 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] text-[var(--text-main)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
      >
        Outline
      </button>

      <button
        type="button"
        className="px-4 py-2.5 rounded-xl hover:bg-[var(--bg-elevated)] text-[var(--text-subtle)] hover:text-[var(--text-main)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
      >
        Ghost
      </button>

      <button
        type="button"
        onClick={triggerLoad}
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--text-main)] text-[var(--bg-main)] text-xs sm:text-sm font-bold disabled:opacity-70 transition-opacity cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            <span>{isID ? "Memproses..." : "Processing..."}</span>
          </>
        ) : (
          <>
            <span>{isID ? "Uji Loading" : "Test Loading"}</span>
            <ArrowRight size={14} />
          </>
        )}
      </button>
    </div>
  );
}

function InputOtpPreview({ isID }) {
  const [query, setQuery] = useState("");
  const [otp, setOtp] = useState(["4", "8", "2", "", "", ""]);
  const inputsRef = useRef([]);

  const handleOtp = (idx, raw) => {
    const val = raw.replace(/\D/g, "").slice(-1);
    setOtp((prev) => prev.map((d, i) => (i === idx ? val : d)));
    if (val && idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  return (
    <div className="w-full max-w-md space-y-5">
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isID ? "Cari produk atau transaksi..." : "Search products or orders..."
          }
          className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] focus:border-[var(--brand-blue)] focus:outline-none text-sm text-[var(--text-main)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="space-y-2">
        <span className="block text-xs font-semibold text-[var(--text-muted)]">
          {isID ? "Kode Verifikasi (OTP 6 Digit)" : "6-Digit Verification OTP"}
        </span>
        <div className="flex items-center gap-2">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtp(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-10 h-11 sm:w-11 sm:h-12 text-center text-base font-extrabold rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] focus:border-[var(--brand-blue)] focus:outline-none text-[var(--text-main)]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SwitchSliderPreview({ isID }) {
  const [autoSync, setAutoSync] = useState(true);
  const [alerts, setAlerts] = useState(false);
  const [volume, setVolume] = useState(68);

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
        <div>
          <span className="block text-sm font-bold text-[var(--text-main)]">
            {isID ? "Sinkronisasi Otomatis" : "Auto Sync"}
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            {isID
              ? "Kirim pembaruan real-time ke semua cabang"
              : "Push live updates across branches"}
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={autoSync}
          onClick={() => setAutoSync(!autoSync)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
            autoSync ? "bg-[var(--brand-blue)]" : "bg-[var(--border-hover)]"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white dark:bg-[#0A0A0B] transition-transform ${
              autoSync ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      <label className="flex items-center gap-3 px-1 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={alerts}
          onChange={(e) => setAlerts(e.target.checked)}
          className="w-4 h-4 rounded accent-[var(--brand-blue)] cursor-pointer"
        />
        <span className="text-xs sm:text-sm font-medium text-[var(--text-main)]">
          {isID
            ? "Kirim ringkasan laporan harian ke email"
            : "Email daily summary report"}
        </span>
      </label>

      <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] space-y-2.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[var(--text-muted)]">
            {isID ? "Batas Cache Memori" : "Cache Memory Limit"}
          </span>
          <span className="font-bold text-[var(--brand-blue)]">{volume}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full accent-[var(--brand-blue)] cursor-pointer"
        />
      </div>
    </div>
  );
}

function DropdownPreview({ isID, onNotify }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const onOut = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onOut);
    return () => document.removeEventListener("mousedown", onOut);
  }, []);

  const pick = (label) => {
    setOpen(false);
    onNotify?.(`${isID ? "Dipilih" : "Selected"}: ${label}`);
  };

  return (
    <div ref={boxRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] text-sm font-bold text-[var(--text-main)] shadow-2xs cursor-pointer"
      >
        <span>{isID ? "Menu Akun" : "Account Menu"}</span>
        <ChevronDown
          size={15}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-xl p-1.5 z-30"
          >
            {[
              { icon: User, label: isID ? "Profil Saya" : "Profile", kbd: "⌘P" },
              { icon: CreditCard, label: "Billing", kbd: "⌘B" },
              {
                icon: Settings,
                label: isID ? "Pengaturan" : "Settings",
                kbd: "⌘,",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => pick(item.label)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon size={14} className="text-[var(--text-muted)]" />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[10.5px] font-medium text-[var(--text-muted)]">
                    {item.kbd}
                  </span>
                </button>
              );
            })}
            <div className="my-1 h-[1px] bg-[var(--border-main)]" />
            <button
              type="button"
              onClick={() => pick(isID ? "Keluar" : "Sign Out")}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-500/10 cursor-pointer"
            >
              <LogOut size={14} />
              <span>{isID ? "Keluar" : "Sign Out"}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AlertPreview({ isID }) {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-start gap-3 rounded-2xl tone-mint p-4">
        <CheckCircle2
          size={18}
          className="text-[var(--brand-blue)] shrink-0 mt-0.5"
        />
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-extrabold text-[var(--text-main)]">
            {isID ? "Deployment berhasil" : "Deployment succeeded"}
          </h4>
          <p className="text-xs text-[var(--text-subtle)]">
            {isID
              ? "Versi produksi terbaru sudah aktif tanpa downtime."
              : "Your latest production build is live with zero downtime."}
          </p>
        </div>
      </div>

      {showInfo ? (
        <div className="flex items-start justify-between gap-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-4">
          <div className="flex items-start gap-3">
            <Info
              size={18}
              className="text-[var(--brand-blue)] shrink-0 mt-0.5"
            />
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-[var(--text-main)]">
                {isID ? "Pembaruan tersedia" : "Update available"}
              </h4>
              <p className="text-xs text-[var(--text-subtle)]">
                {isID
                  ? "Klik tombol X untuk menutup notifikasi ini."
                  : "Click the close icon to dismiss this alert."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowInfo(false)}
            className="text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowInfo(true)}
          className="text-xs font-bold text-[var(--brand-blue)] hover:underline cursor-pointer"
        >
          {isID ? "Tampilkan lagi alert info" : "Restore info alert"}
        </button>
      )}

      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
        <AlertTriangle
          size={18}
          className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
        />
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-extrabold text-[var(--text-main)]">
            {isID ? "Stok hampir habis" : "Low stock warning"}
          </h4>
          <p className="text-xs text-[var(--text-subtle)]">
            {isID
              ? "3 SKU gudang tersisa di bawah batas minimum."
              : "3 warehouse SKUs dropped below minimum threshold."}
          </p>
        </div>
      </div>
    </div>
  );
}

function BadgePreview({ isID }) {
  const [tags, setTags] = useState([
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
  ]);

  const removeTag = (t) => setTags((prev) => prev.filter((x) => x !== t));
  const restore = () =>
    setTags(["Next.js", "TypeScript", "NestJS", "PostgreSQL"]);

  return (
    <div className="space-y-4 text-center">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full tone-mint text-[var(--brand-blue)] text-xs font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-blue)]" />
          Operational
        </span>
        <span className="px-3 py-1 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] text-xs font-bold">
          Production
        </span>
        <span className="px-3 py-1 rounded-full border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] text-xs font-semibold">
          v2.4.0
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs font-semibold text-[var(--text-main)]"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="p-0.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-pointer"
            >
              <X size={11} />
            </button>
          </span>
        ))}
        {tags.length < 4 && (
          <button
            type="button"
            onClick={restore}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold text-[var(--brand-blue)] hover:underline cursor-pointer"
          >
            <Plus size={12} />
            <span>{isID ? "Kembalikan" : "Restore"}</span>
          </button>
        )}
      </div>
    </div>
  );
}

function DialogPreview({ isID, onNotify }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-5 py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-sm font-bold cursor-pointer shadow-xs"
      >
        {isID ? "Buka Modal Dialog" : "Open Modal Dialog"}
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs p-4 flex items-center justify-center"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-6 shadow-2xl space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-[var(--text-main)]">
                      {isID ? "Publikasikan pembaruan?" : "Publish changes?"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-sm text-[var(--text-subtle)] leading-relaxed">
                    {isID
                      ? "Tindakan ini akan merilis versi terbaru ke server produksi. Anda bisa menekan Esc atau klik di luar untuk menutup."
                      : "This will immediately deploy your updated bundle to production. Press Esc or click outside to close."}
                  </p>
                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs font-bold text-[var(--text-main)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      {isID ? "Batal" : "Cancel"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onNotify?.(
                          isID
                            ? "Perubahan dikonfirmasi!"
                            : "Changes confirmed!"
                        );
                      }}
                      className="px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
                    >
                      {isID ? "Konfirmasi" : "Confirm"}
                    </button>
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

function ToastTooltipPreview({ isID, onNotify }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <button
        type="button"
        onClick={() =>
          onNotify?.(
            isID
              ? "Berhasil disimpan ke cloud!"
              : "Saved successfully to cloud!"
          )
        }
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
      >
        <Bell size={14} />
        <span>{isID ? "Picu Toast Sukses" : "Trigger Success Toast"}</span>
      </button>

      <div className="relative group inline-block">
        <button
          type="button"
          className="px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          {isID ? "Arahkan untuk Tooltip" : "Hover for Tooltip"}
        </button>
        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-[var(--text-main)] text-[var(--bg-main)] text-[11px] font-semibold opacity-0 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-all whitespace-nowrap shadow-md">
          {isID ? "Tooltip instan tanpa delay" : "Instant tooltip feedback"}
        </span>
      </div>
    </div>
  );
}

function TabsPreview({ isID }) {
  const [tab, setTab] = useState("overview");
  const tabs = [
    {
      id: "overview",
      label: isID ? "Ringkasan" : "Overview",
      body: isID
        ? "Statistik kunjungan, performa API, dan status uptime real-time."
        : "Traffic metrics, API latency, and real-time uptime health.",
    },
    {
      id: "analytics",
      label: isID ? "Analitik" : "Analytics",
      body: isID
        ? "Konversi halaman meningkat +18% dibanding minggu sebelumnya."
        : "Page conversion grew +18% compared to last week.",
    },
    {
      id: "settings",
      label: isID ? "Pengaturan" : "Settings",
      body: isID
        ? "Kelola webhook, domain custom, dan variabel environment."
        : "Manage webhooks, custom domains, and environment variables.",
    },
  ];
  const current = tabs.find((x) => x.id === tab) || tabs[0];

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="inline-flex p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              tab === item.id
                ? "text-[var(--text-main)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {tab === item.id && (
              <motion.span
                layoutId="libSegmentedTab"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-xl tone-mint"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-4 text-xs sm:text-sm text-[var(--text-subtle)] leading-relaxed">
        {current.body}
      </div>
    </div>
  );
}

function AccordionPreview({ isID }) {
  const [openId, setOpenId] = useState("a1");
  const rows = [
    {
      id: "a1",
      q: isID
        ? "Apakah komponen ini siap untuk Dark Mode?"
        : "Are these components Dark Mode ready?",
      a: isID
        ? "Ya, semuanya memakai CSS variables sehingga otomatis selaras di Light maupun Dark Mode."
        : "Yes, every component uses CSS variables and adapts seamlessly to Light and Dark Mode.",
    },
    {
      id: "a2",
      q: isID
        ? "Apakah bisa langsung disalin ke proyek Next.js / React?"
        : "Can I paste directly into Next.js or React?",
      a: isID
        ? "Langsung klik tab Code di kanan atas lalu salin JSX & Tailwind CSS-nya."
        : "Click the Code tab above and copy the Tailwind JSX right into your project.",
    },
    {
      id: "a3",
      q: isID ? "Apakah butuh dependensi berat?" : "Any heavy dependencies required?",
      a: isID
        ? "Tidak — cukup React, Tailwind CSS, dan Lucide icons."
        : "None — just React, Tailwind CSS, and Lucide icons.",
    },
  ];

  return (
    <div className="w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] divide-y divide-[var(--border-main)] overflow-hidden">
      {rows.map((row) => {
        const isOpen = openId === row.id;
        return (
          <div key={row.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : row.id)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-[var(--text-main)] hover:bg-[var(--bg-elevated)]/60 cursor-pointer"
            >
              <span>{row.q}</span>
              <ChevronDown
                size={15}
                className={`text-[var(--text-muted)] shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-xs sm:text-[13px] text-[var(--text-subtle)] leading-relaxed">
                    {row.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function TablePreview({ isID }) {
  const [filter, setFilter] = useState("all");
  const rows = [
    {
      id: "INV-204",
      client: "Kopi Nusantara",
      status: "paid",
      amount: "Rp 2.450.000",
    },
    {
      id: "INV-205",
      client: "Studio Karya",
      status: "pending",
      amount: "Rp 1.800.000",
    },
    {
      id: "INV-206",
      client: "Gudang Prima",
      status: "paid",
      amount: "Rp 4.100.000",
    },
  ];
  const visible =
    filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center gap-1.5">
        {[
          { id: "all", label: isID ? "Semua" : "All" },
          { id: "paid", label: isID ? "Lunas" : "Paid" },
          { id: "pending", label: "Pending" },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              filter === f.id
                ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
        <table className="w-full text-left text-xs">
          <thead className="bg-[var(--bg-elevated)] text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-2.5 font-semibold">ID</th>
              <th className="px-4 py-2.5 font-semibold">
                {isID ? "Klien" : "Client"}
              </th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="px-4 py-2.5 font-semibold text-right">
                {isID ? "Nominal" : "Amount"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-main)]">
            {visible.map((row) => (
              <tr key={row.id} className="hover:bg-[var(--bg-elevated)]/40">
                <td className="px-4 py-3 font-medium text-[var(--text-muted)]">
                  {row.id}
                </td>
                <td className="px-4 py-3 font-bold text-[var(--text-main)]">
                  {row.client}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                      row.status === "paid"
                        ? "tone-mint text-[var(--brand-blue)]"
                        : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {row.status === "paid"
                      ? isID
                        ? "Lunas"
                        : "Paid"
                      : "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-[var(--text-main)]">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SkeletonPreview({ isID }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setLoading((v) => !v)}
          className="px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-main)] hover:border-[var(--brand-blue)] cursor-pointer"
        >
          {loading
            ? isID
              ? "Tampilkan Data Asli"
              : "Show Loaded State"
            : isID
              ? "Uji Skeleton Loading"
              : "Test Skeleton State"}
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-5 flex items-center gap-4 animate-pulse">
          <div className="w-12 h-12 rounded-2xl bg-[var(--border-main)] shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="h-3.5 w-2/5 rounded-full bg-[var(--border-main)]" />
            <div className="h-3 w-4/5 rounded-full bg-[var(--bg-elevated)]" />
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-5 flex items-center gap-4">
          <span className="w-12 h-12 rounded-2xl tone-mint text-[var(--brand-blue)] flex items-center justify-center font-extrabold shrink-0">
            AM
          </span>
          <div>
            <h4 className="text-sm font-extrabold text-[var(--text-main)]">
              Ardhiffa Mada Perdana
            </h4>
            <p className="text-xs text-[var(--text-subtle)] mt-0.5">
              Full-Stack Developer · Next.js, NestJS &amp; PostgreSQL
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function renderComponentDemo(id, isID, onNotify) {
  switch (id) {
    case "button":
      return <ButtonPreview isID={isID} />;
    case "input-otp":
      return <InputOtpPreview isID={isID} />;
    case "switch-slider":
      return <SwitchSliderPreview isID={isID} />;
    case "dropdown":
      return <DropdownPreview isID={isID} onNotify={onNotify} />;
    case "alert":
      return <AlertPreview isID={isID} />;
    case "badge":
      return <BadgePreview isID={isID} />;
    case "dialog":
      return <DialogPreview isID={isID} onNotify={onNotify} />;
    case "toast-tooltip":
      return <ToastTooltipPreview isID={isID} onNotify={onNotify} />;
    case "tabs":
      return <TabsPreview isID={isID} />;
    case "accordion":
      return <AccordionPreview isID={isID} />;
    case "table":
      return <TablePreview isID={isID} />;
    case "skeleton":
      return <SkeletonPreview isID={isID} />;
    default:
      return (
        <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <AlertCircle size={14} />
          <span>Component preview</span>
        </div>
      );
  }
}

/* =========================================================
   Main Geist / shadcn-Inspired Documentation Studio Shell
   ========================================================= */
export default function ComponentLibrary({ isID, onNotify }) {
  const [selectedId, setSelectedId] = useState("button");
  const [viewMode, setViewMode] = useState("preview"); // "preview" | "code"
  const [viewport, setViewport] = useState("desktop"); // "desktop" | "mobile"
  const [surface, setSurface] = useState("dots"); // "dots" | "clean" | "tinted"
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const activeIdx = Math.max(
    0,
    ALL_COMPONENTS.findIndex((c) => c.id === selectedId)
  );
  const activeItem = ALL_COMPONENTS[activeIdx] || ALL_COMPONENTS[0];
  const prevItem =
    ALL_COMPONENTS[(activeIdx - 1 + ALL_COMPONENTS.length) % ALL_COMPONENTS.length];
  const nextItem = ALL_COMPONENTS[(activeIdx + 1) % ALL_COMPONENTS.length];

  const q = search.trim().toLowerCase();
  const filteredGroups = COMPONENT_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter(
      (item) =>
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.descID.toLowerCase().includes(q) ||
        item.descEN.toLowerCase().includes(q)
    ),
  })).filter((g) => g.items.length > 0);

  const handleSelect = (id) => {
    setSelectedId(id);
    setViewMode("preview");
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeItem.code);
    setCopied(true);
    onNotify?.(
      isID
        ? `Kode ${activeItem.name} berhasil disalin`
        : `${activeItem.name} JSX copied`
    );
    setTimeout(() => setCopied(false), 1800);
  };

  const codeLines = activeItem.code.split("\n");

  const canvasStyle =
    surface === "dots"
      ? {
          backgroundImage:
            "radial-gradient(var(--border-hover) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }
      : undefined;

  const canvasClass =
    surface === "tinted"
      ? "tone-mint"
      : surface === "dots"
        ? "bg-[var(--bg-elevated)]/65"
        : "bg-[var(--bg-main)]";

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
      {/* Mobile Horizontal Quick Picker */}
      <div className="w-full lg:hidden space-y-3">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isID ? "Cari 12 komponen..." : "Search 12 components..."}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 snap-x">
          {filteredGroups.flatMap((g) => g.items).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`snap-start px-3.5 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap cursor-pointer ${
                item.id === activeItem.id
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Borderless Sticky Left Rail (Exact shadcn / Geist Docs Feel) */}
      <aside className="hidden lg:block w-60 shrink-0 sticky top-24 space-y-6">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isID ? "Cari komponen..." : "Filter components..."}
            className="w-full pl-8 pr-7 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-main)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--brand-blue)]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              <X size={12} />
            </button>
          )}
        </div>

        <nav className="space-y-6">
          {filteredGroups.map((group) => (
            <div key={group.id} className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {isID ? group.labelID : group.labelEN}
              </p>
              <div className="border-l border-[var(--border-main)] space-y-0.5">
                {group.items.map((item) => {
                  const active = item.id === activeItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`block w-full text-left pl-3.5 py-1.5 -ml-[1px] text-[13px] transition-colors cursor-pointer border-l-2 ${
                        active
                          ? "border-[var(--brand-blue)] text-[var(--brand-blue)] font-bold"
                          : "border-transparent text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] font-medium"
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredGroups.length === 0 && (
            <p className="text-xs text-[var(--text-muted)] py-3">
              {isID ? "Tidak ada komponen cocok." : "No matching components."}
            </p>
          )}
        </nav>
      </aside>

      {/* Main Studio Exhibit Stage */}
      <div className="flex-1 min-w-0 w-full space-y-6">
        {/* Component Editorial Header */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[var(--brand-blue)]">
            {isID ? "Komponen UI · Siap Salin" : "UI Component · Copy & Paste"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-main)]">
            {activeItem.name}
          </h2>
          <p className="text-sm text-[var(--text-subtle)] leading-relaxed max-w-2xl">
            {isID ? activeItem.descID : activeItem.descEN}
          </p>
        </div>

        {/* Pro Studio Canvas Frame */}
        <div className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
          {/* Integrated Studio Toolbar */}
          <div className="px-4 py-2.5 border-b border-[var(--border-main)] bg-[var(--bg-elevated)]/65 flex flex-wrap items-center justify-between gap-3">
            {/* Left: Underline Preview / Code Tabs */}
            <div className="flex items-center gap-4">
              {[
                { id: "preview", label: "Preview", icon: Eye },
                { id: "code", label: "Code", icon: Code2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = viewMode === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setViewMode(t.id)}
                    className={`inline-flex items-center gap-1.5 py-1 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--brand-blue)] text-[var(--text-main)]"
                        : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Icon size={13} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Surface Switcher + Responsive Viewport Toggle + Copy */}
            <div className="flex flex-wrap items-center gap-2">
              {viewMode === "preview" && (
                <>
                  <div className="hidden sm:inline-flex items-center rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-semibold">
                    {[
                      { id: "dots", label: isID ? "Titik" : "Dots" },
                      { id: "clean", label: isID ? "Polos" : "Plain" },
                      { id: "tinted", label: isID ? "Lembut" : "Tinted" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSurface(s.id)}
                        className={`px-2 py-1 rounded-md cursor-pointer ${
                          surface === s.id
                            ? "bg-[var(--bg-elevated)] text-[var(--text-main)] font-bold"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="hidden md:inline-flex items-center rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewport("desktop")}
                      title="Desktop view"
                      className={`p-1.5 rounded-md cursor-pointer ${
                        viewport === "desktop"
                          ? "bg-[var(--bg-elevated)] text-[var(--brand-blue)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <Monitor size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport("mobile")}
                      title="Mobile 390px view"
                      className={`p-1.5 rounded-md cursor-pointer ${
                        viewport === "mobile"
                          ? "bg-[var(--bg-elevated)] text-[var(--brand-blue)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <Smartphone size={13} />
                    </button>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{isID ? "Salin JSX" : "Copy JSX"}</span>
              </button>
            </div>
          </div>

          {/* Stage Body */}
          {viewMode === "preview" ? (
            <div
              style={canvasStyle}
              className={`min-h-[340px] sm:min-h-[400px] p-6 sm:p-10 flex items-center justify-center transition-colors ${canvasClass}`}
            >
              <motion.div
                layout
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full flex items-center justify-center ${
                  viewport === "mobile"
                    ? "max-w-[390px] rounded-2xl border border-[var(--border-main)] bg-[var(--bg-main)] p-5 shadow-md"
                    : ""
                }`}
              >
                {renderComponentDemo(activeItem.id, isID, onNotify)}
              </motion.div>
            </div>
          ) : (
            <div className="bg-[#0D0F14] text-[#E4E6EE]">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px] text-white/55">
                <span className="font-code">{activeItem.name.replace(/\s+/g, "")}.tsx</span>
                <span>React · Tailwind CSS</span>
              </div>
              <div className="p-4 sm:p-5 overflow-x-auto">
                <pre className="text-xs font-code leading-6">
                  {codeLines.map((line, i) => (
                    <div key={i} className="table-row">
                      <span className="table-cell pr-5 text-right select-none text-white/25 w-8">
                        {i + 1}
                      </span>
                      <span className="table-cell whitespace-pre">{line}</span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Previous / Next Component Navigation Cards (Design-System Book Feel) */}
        <div className="grid grid-cols-2 gap-3.5 pt-2">
          <button
            type="button"
            onClick={() => handleSelect(prevItem.id)}
            className="group rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] p-4 text-left transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)]">
              <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" />
              <span>{isID ? "Sebelumnya" : "Previous"}</span>
            </span>
            <span className="block text-sm font-extrabold text-[var(--text-main)] mt-1 truncate">
              {prevItem.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect(nextItem.id)}
            className="group rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] p-4 text-right transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center justify-end gap-1 text-[11px] font-semibold text-[var(--text-muted)]">
              <span>{isID ? "Berikutnya" : "Next"}</span>
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="block text-sm font-extrabold text-[var(--text-main)] mt-1 truncate">
              {nextItem.name}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
