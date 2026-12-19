import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Globe,
  Sun,
  Moon,
  Workflow,
  Image as ImageIcon,
  Palette,
  Box,
  Sparkles,
  Type,
  LayoutGrid,
  Blocks,
  Wand2,
} from "lucide-react";
import ComponentLibrary from "./playground/ComponentLibrary";
import PhysicsStackBox from "./playground/PhysicsStackBox";
import ArchitectureCanvas from "./playground/ArchitectureCanvas";
import MeshWallpaperMaker from "./playground/MeshWallpaperMaker";
import TextMotionSandbox from "./playground/TextMotionSandbox";
import BentoGridBuilder from "./playground/BentoGridBuilder";
import OgBannerMaker from "./playground/OgBannerMaker";
import ThemeContrastStudio from "./playground/ThemeContrastStudio";
import Footer from "./Footer";
import { transitionTheme } from "../utils/themeTransition";

const INTERACTIVE_LABS = [
  {
    id: "physics",
    icon: Box,
    tag: "Physics",
    titleID: "Physics Stack Box",
    titleEN: "Physics Stack Box",
    descID: "Tangkap, lempar, tabrakkan kartu stack 2D atau aktifkan Zero Gravity.",
    descEN: "Grab, toss, collide stack cards in real-time physics or toggle Zero Gravity.",
  },
  {
    id: "text",
    icon: Type,
    tag: "Typography",
    titleID: "Text Motion Lab",
    titleEN: "Text Motion Lab",
    descID: "Uji 4 gaya animasi teks khas Awwwards & salin kode Framer Motion.",
    descEN: "Test 4 Awwwards-style kinetic text animations and copy Framer Motion code.",
  },
  {
    id: "canvas",
    icon: Workflow,
    tag: "Diagram",
    titleID: "Architecture Canvas",
    titleEN: "Architecture Canvas",
    descID: "Seret blok arsitektur & sambungkan aliran data, lalu unduh SVG.",
    descEN: "Drag system blocks, connect animated data flows, and export SVG.",
  },
  {
    id: "mesh",
    icon: Sparkles,
    tag: "Wallpaper",
    titleID: "Mesh Wallpaper",
    titleEN: "Mesh Wallpaper",
    descID: "Geser 4 titik warna lembut + film grain, unduh wallpaper Desktop/HP.",
    descEN: "Drag 4 fluid color orbs with film grain and download Desktop/Mobile PNG.",
  },
  {
    id: "bento",
    icon: LayoutGrid,
    tag: "Layout",
    titleID: "Bento Grid Builder",
    titleEN: "Bento Grid Builder",
    descID: "Susun layout Bento Grid secara visual & salin kode Tailwind CSS.",
    descEN: "Resize and arrange Bento Grid tiles visually, then copy Tailwind CSS.",
  },
  {
    id: "banner",
    icon: ImageIcon,
    tag: "Social Card",
    titleID: "OG & Banner Maker",
    titleEN: "OG & Banner Maker",
    descID: "Buat kartu Open Graph atau banner LinkedIn dan unduh PNG HD gratis.",
    descEN: "Design Open Graph cards or LinkedIn banners and download HD PNG.",
  },
  {
    id: "theme",
    icon: Palette,
    tag: "Color System",
    titleID: "Theme & Contrast",
    titleEN: "Theme & Contrast",
    descID: "Uji warna aksen di Light & Dark Mode beserta rasio kontras WCAG.",
    descEN: "Preview accent colors live in Light & Dark Mode with WCAG contrast ratios.",
  },
];

export default function PlaygroundPage({
  lang,
  setLang,
  theme,
  setTheme,
  onBack,
  onNotify,
}) {
  const [section, setSection] = useState("components"); // "components" | "interactive"
  const [activeLab, setActiveLab] = useState("physics");
  const isID = lang === "ID";

  const labIdx = Math.max(
    0,
    INTERACTIVE_LABS.findIndex((x) => x.id === activeLab)
  );
  const currentLab = INTERACTIVE_LABS[labIdx] || INTERACTIVE_LABS[0];

  const stepLab = (delta) => {
    const next =
      INTERACTIVE_LABS[
        (labIdx + delta + INTERACTIVE_LABS.length) % INTERACTIVE_LABS.length
      ];
    setActiveLab(next.id);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      {/* Full-Width Static Studio Topbar (Vercel / Geist Docs Shell) */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)]/92 backdrop-blur-md border-b border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Breadcrumb */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-main)] hover:text-[var(--brand-blue)] cursor-pointer shrink-0"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Ardhiffa Mada</span>
              <span className="sm:hidden">{isID ? "Beranda" : "Home"}</span>
            </button>
            <span className="text-[var(--border-hover)] select-none">/</span>
            <span className="text-sm font-semibold text-[var(--text-muted)] truncate">
              Playground
            </span>
          </div>

          {/* Center Desktop Mode Tabs (Clean Hairline Underline) */}
          <nav className="hidden md:flex items-center gap-6 h-full">
            {[
              {
                id: "components",
                icon: Blocks,
                label: "Component Library",
                count: "12",
              },
              {
                id: "interactive",
                icon: Wand2,
                label: isID ? "Animasi & Interaktif" : "Interactive Labs",
                count: "7",
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSection(tab.id)}
                  className={`relative h-full inline-flex items-center gap-2 text-[13.5px] cursor-pointer ${
                    active
                      ? "text-[var(--text-main)] font-bold"
                      : "text-[var(--text-subtle)] hover:text-[var(--text-main)] font-medium"
                  }`}
                >
                  <Icon
                    size={15}
                    className={
                      active ? "text-[var(--brand-blue)]" : "opacity-65"
                    }
                  />
                  <span>{tab.label}</span>
                  <span className="px-1.5 py-0.5 rounded-md bg-[var(--bg-elevated)] text-[11px] font-semibold text-[var(--text-muted)]">
                    {tab.count}
                  </span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--brand-blue)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(isID ? "EN" : "ID")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--border-hover)] cursor-pointer"
              aria-label="Pilih bahasa"
            >
              <Globe size={13} className="text-[var(--brand-blue)] shrink-0" />
              <span className="h-3 w-[1px] bg-[var(--border-main)]" />
              <span className="sm:hidden">{lang}</span>
              <span className="hidden sm:inline">
                {isID ? "Indonesia" : "English"}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) =>
                transitionTheme(
                  theme === "dark" ? "light" : "dark",
                  setTheme,
                  e
                )
              }
              className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        {/* Mobile Mode Switcher Strip */}
        <div className="md:hidden border-t border-[var(--border-main)] px-5 flex items-center gap-5">
          {[
            { id: "components", icon: Blocks, label: "Component Library (12)" },
            {
              id: "interactive",
              icon: Wand2,
              label: isID ? "Animasi & Interaktif (7)" : "Interactive Labs (7)",
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`relative py-3 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                  active
                    ? "text-[var(--brand-blue)]"
                    : "text-[var(--text-subtle)]"
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--brand-blue)]" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Expansive Studio Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Clean Editorial Studio Header */}
        <div className="pb-7 border-b border-[var(--border-main)] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-[42px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[var(--text-main)]">
              {section === "components" ? (
                <>
                  <span>Component </span>
                  <span className="font-editorial italic font-normal text-[var(--brand-blue)]">
                    Library
                  </span>
                </>
              ) : (
                <>
                  <span>Interactive </span>
                  <span className="font-editorial italic font-normal text-[var(--brand-blue)]">
                    Labs
                  </span>
                </>
              )}
            </h1>
            <p className="text-sm sm:text-[15px] text-[var(--text-subtle)] leading-relaxed">
              {section === "components"
                ? isID
                  ? "Koleksi 12 komponen UI React & Tailwind siap pakai — uji responsivitas desktop/mobile, ganti latar, dan salin JSX dalam satu klik."
                  : "12 ready-to-use React & Tailwind UI components — inspect desktop/mobile views, switch canvas surfaces, and copy JSX in one click."
                : isID
                  ? "7 eksperimen visual & animasi interaktif yang langsung jalan di browser — seret, lempar, susun, dan unduh aset gratis."
                  : "7 visual and motion experiments running live in your browser — drag, toss, compose, and export assets for free."}
            </p>
          </div>

          <span className="text-xs font-semibold text-[var(--text-muted)] shrink-0">
            {section === "components"
              ? "React · Tailwind CSS · Light & Dark"
              : isID
                ? "100% Client-Side · Gratis Tanpa Login"
                : "100% Client-Side · Free & Open"}
          </span>
        </div>

        {/* Workspace Content */}
        <AnimatePresence mode="wait">
          {section === "components" ? (
            <motion.div
              key="mode-components"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ComponentLibrary isID={isID} onNotify={onNotify} />
            </motion.div>
          ) : (
            <motion.div
              key="mode-interactive"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Lab Index Rail (Desktop Sticky, Mobile Horizontal Scroll) */}
              <aside className="lg:col-span-3 lg:sticky lg:top-24">
                <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x">
                  {INTERACTIVE_LABS.map((lab) => {
                    const Icon = lab.icon;
                    const active = activeLab === lab.id;
                    return (
                      <button
                        key={lab.id}
                        type="button"
                        onClick={() => setActiveLab(lab.id)}
                        className={`snap-start shrink-0 lg:shrink text-left rounded-2xl p-3 sm:p-3.5 border transition-colors cursor-pointer flex items-center gap-3 min-w-[200px] lg:min-w-0 ${
                          active
                            ? "tone-mint border-[var(--brand-blue)] shadow-2xs"
                            : "bg-[var(--bg-surface)] border-[var(--border-main)] hover:border-[var(--border-hover)]"
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            active
                              ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B]"
                              : "bg-[var(--bg-elevated)] text-[var(--brand-blue)]"
                          }`}
                        >
                          <Icon size={16} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[13px] font-extrabold text-[var(--text-main)] truncate">
                            {isID ? lab.titleID : lab.titleEN}
                          </span>
                          <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                            {lab.tag}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Right Wide Interactive Exhibit Stage */}
              <div className="lg:col-span-9 rounded-3xl border border-[var(--border-main)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
                {/* Sleek Lab Stage Toolbar */}
                <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-main)] bg-[var(--bg-elevated)]/55 flex items-center justify-between gap-4">
                  <div className="min-w-0 space-y-0.5">
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-main)] truncate">
                      {isID ? currentLab.titleID : currentLab.titleEN}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[var(--text-subtle)] truncate">
                      {isID ? currentLab.descID : currentLab.descEN}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => stepLab(-1)}
                      aria-label={isID ? "Lab sebelumnya" : "Previous lab"}
                      className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--brand-blue)] cursor-pointer"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLab(1)}
                      aria-label={isID ? "Lab berikutnya" : "Next lab"}
                      className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--brand-blue)] cursor-pointer"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>

                {/* Inner Studio Canvas */}
                <div className="p-5 sm:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeLab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {activeLab === "physics" && (
                        <PhysicsStackBox isID={isID} />
                      )}
                      {activeLab === "text" && (
                        <TextMotionSandbox isID={isID} onNotify={onNotify} />
                      )}
                      {activeLab === "canvas" && (
                        <ArchitectureCanvas isID={isID} onNotify={onNotify} />
                      )}
                      {activeLab === "mesh" && (
                        <MeshWallpaperMaker isID={isID} onNotify={onNotify} />
                      )}
                      {activeLab === "bento" && (
                        <BentoGridBuilder isID={isID} onNotify={onNotify} />
                      )}
                      {activeLab === "banner" && (
                        <OgBannerMaker isID={isID} onNotify={onNotify} />
                      )}
                      {activeLab === "theme" && (
                        <ThemeContrastStudio isID={isID} onNotify={onNotify} />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer lang={lang} showNavLinks={false} />
    </div>
  );
}
