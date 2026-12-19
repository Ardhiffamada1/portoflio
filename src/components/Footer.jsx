import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import HairlineDraw from "./HairlineDraw";

export default function Footer({
  lang = "ID",
  t = null,
  showNavLinks = true,
  onOpenPlayground = null,
}) {
  const currentYear = new Date().getFullYear();
  const isID = lang === "ID";

  const navItems = t?.nav
    ? [
        { label: t.nav.about, href: "#about" },
        { label: t.nav.projects, href: "#projects" },
        { label: t.nav.experience, href: "#experience" },
        { label: t.nav.skills, href: "#skills" },
        { label: t.nav.education, href: "#education" },
        { label: t.nav.contact, href: "#contact" },
      ]
    : [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-4 pb-10 sm:pb-12 text-xs text-[var(--text-muted)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-10 sm:space-y-12">
        <HairlineDraw />

        {/* Upper Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left: Bio & Location (No Clock) */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-sm font-semibold text-[var(--text-main)] leading-relaxed max-w-sm">
              {isID
                ? "Full-Stack Developer & Software Engineer yang fokus membangun aplikasi web bisnis dan platform digital."
                : "Full-Stack Developer & Software Engineer focused on building operational web apps and digital platforms."}
            </p>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              Jakarta, Indonesia
            </p>
          </div>

          {/* Middle: Quick Section Links */}
          {showNavLinks && navItems.length > 0 ? (
            <div className="md:col-span-4 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {isID ? "Navigasi" : "Navigation"}
              </p>
              <nav className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--text-subtle)]">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="hover:text-[var(--brand-blue)] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                {onOpenPlayground && (
                  <button
                    type="button"
                    onClick={onOpenPlayground}
                    className="text-left hover:text-[var(--brand-blue)] transition-colors cursor-pointer"
                  >
                    Playground
                  </button>
                )}
              </nav>
            </div>
          ) : (
            <div className="hidden md:block md:col-span-4" />
          )}

          {/* Right: Socials */}
          <div className="md:col-span-3 space-y-3 md:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {isID ? "Tautan" : "Connect"}
            </p>
            <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-2 text-[13px] font-medium text-[var(--text-subtle)]">
              <a
                href="https://github.com/Ardhiffamada1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
              <a
                href="https://linkedin.com/in/ardhiffa-mada-perdana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
              <a
                href="https://logicraft-id.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
              >
                <span>logicraft-id.com</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Statement Wordmark */}
        <div className="pt-6 border-t border-[var(--border-main)]/75 space-y-5">
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "85%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,9.2vw,6.4rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text-main)]/90 select-none"
            >
              <span className="font-extrabold">Ardhiffa </span>
              <span className="font-editorial italic font-normal text-[var(--brand-blue)]">
                Mada
              </span>
            </motion.p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <span>© {currentYear} Ardhiffa Mada Perdana</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 font-semibold text-[var(--text-subtle)] hover:text-[var(--brand-blue)] transition-colors cursor-pointer"
            >
              <span>{isID ? "Kembali ke atas" : "Back to top"}</span>
              <ArrowUp
                size={13}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
