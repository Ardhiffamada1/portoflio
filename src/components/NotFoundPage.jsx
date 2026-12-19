import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Globe, Sun, Moon, Compass } from "lucide-react";
import Footer from "./Footer";
import { transitionTheme } from "../utils/themeTransition";

const BrandMark = () => (
  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] shadow-2xs shrink-0 transition-colors">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="M5.5 18L10.3 6H13.1L17.9 18H15.2L14.1 15.1H9.3L8.2 18H5.5ZM10.1 12.9H13.3L11.7 8.6L10.1 12.9Z"
        fill="currentColor"
      />
      <circle cx="19" cy="7.5" r="2.3" fill="var(--brand-coral)" />
    </svg>
  </span>
);

export default function NotFoundPage({
  lang,
  setLang,
  theme,
  setTheme,
  onGoHome,
  onGoProjects,
}) {
  const isID = lang === "ID";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-250">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)]/92 backdrop-blur-md border-b border-[var(--border-main)] py-3.5">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2.5 text-[14px] sm:text-[15px] font-bold tracking-tight text-[var(--text-main)] hover:opacity-85 transition-opacity cursor-pointer"
          >
            <BrandMark />
            <span>Ardhiffa Mada</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isID ? "EN" : "ID")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
              aria-label="Ganti bahasa"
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
                transitionTheme(theme === "dark" ? "light" : "dark", setTheme, e)
              }
              className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main 404 Content */}
      <main className="flex-1 flex items-center justify-center px-5 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl rounded-[32px] tone-mint p-7 sm:p-10 text-center space-y-6"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--brand-blue)] shadow-2xs">
            <Compass size={26} />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--brand-blue)]">
              {isID ? "Ups, sepertinya salah alamat" : "Oops, wrong turn"}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[var(--text-main)]">
              {isID ? "Halaman tidak ditemukan" : "Page not found"}
            </h1>
            <p className="text-sm sm:text-[15px] text-[var(--text-subtle)] leading-relaxed max-w-md mx-auto">
              {isID
                ? "Mungkin link yang Anda buka kurang tepat atau halamannya sudah dipindahkan. Silakan kembali ke beranda atau langsung lihat daftar proyek."
                : "The link might be misspelled or the page has moved. Feel free to head back home or browse the featured projects."}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-sm font-bold transition-colors shadow-xs cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>{isID ? "Kembali ke Beranda" : "Back to Home"}</span>
            </button>

            <button
              type="button"
              onClick={onGoProjects}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--border-hover)] text-[var(--text-main)] text-sm font-bold transition-colors cursor-pointer"
            >
              <span>{isID ? "Lihat Proyek" : "View Projects"}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>
      </main>

      <Footer lang={lang} showNavLinks={false} />
    </div>
  );
}
