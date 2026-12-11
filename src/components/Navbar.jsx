import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Globe, Check } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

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

const SECTION_IDS = [
  "about",
  "projects",
  "experience",
  "skills",
  "education",
  "contact",
];

const LANG_OPTIONS = [
  { code: "ID", label: "Indonesia" },
  { code: "EN", label: "English" },
];

export default function Navbar({ lang, setLang, theme, setTheme, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const langMenuRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);

      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 170 && rect.bottom >= 170) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: "#about" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.experience, href: "#experience" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.education, href: "#education" },
  ];

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const currentLangLabel = lang === "ID" ? "Indonesia" : "English";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        scrolled || isOpen
          ? "bg-[var(--bg-main)]/94 backdrop-blur-md border-[var(--border-main)] py-3"
          : "bg-[var(--bg-main)]/85 backdrop-blur-xs border-transparent py-4"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--brand-blue)] origin-left z-50"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#"
          className="inline-flex items-center gap-2 sm:gap-2.5 text-[14px] sm:text-[15px] font-bold tracking-tight text-[var(--text-main)] hover:opacity-85 transition-opacity min-w-0"
        >
          <BrandMark />
          <span className="truncate">Ardhiffa Mada</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 text-[13.5px] transition-colors ${
                    isActive
                      ? "text-[var(--brand-blue)] font-semibold"
                      : "text-[var(--text-subtle)] hover:text-[var(--text-main)] font-medium"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[var(--brand-blue)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 pl-4 border-l border-[var(--border-main)]">
            {/* Language Picker: Globe | Indonesia */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
                aria-expanded={langMenuOpen}
                aria-label="Pilih bahasa"
              >
                <Globe size={14} className="text-[var(--brand-blue)] shrink-0" />
                <span className="h-3.5 w-[1px] bg-[var(--border-main)]" />
                <span>{currentLangLabel}</span>
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.14 }}
                    className="absolute right-0 mt-2 w-36 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-lg p-1.5 z-50"
                  >
                    {LANG_OPTIONS.map((opt) => {
                      const selected = lang === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setLang(opt.code);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            selected
                              ? "tone-mint text-[var(--brand-blue)]"
                              : "text-[var(--text-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && <Check size={13} />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              <motion.span
                key={theme}
                initial={{ rotate: -25, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              </motion.span>
            </button>

            <a
              href="#contact"
              className="ml-1 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-[13px] font-semibold tracking-tight transition-colors"
            >
              {t.nav.contact}
            </a>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)]"
            aria-label="Ganti bahasa"
          >
            <Globe size={13} className="text-[var(--brand-blue)] shrink-0" />
            <span className="h-3 w-[1px] bg-[var(--border-main)]" />
            <span className="sm:hidden">{lang}</span>
            <span className="hidden sm:inline">{currentLangLabel}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-main)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B]"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--bg-main)] border-b border-[var(--border-main)] px-5 py-4 space-y-1.5 overflow-hidden"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)] font-semibold"
                      : "text-[var(--text-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 block w-full text-center py-3 rounded-xl bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] text-sm font-semibold"
            >
              {t.nav.contact}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
