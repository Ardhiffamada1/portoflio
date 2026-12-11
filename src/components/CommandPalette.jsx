import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  FolderGit2,
  Briefcase,
  Cpu,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Globe,
  Copy,
  Check,
  ExternalLink,
  Search,
} from "lucide-react";

export default function CommandPalette({
  isOpen,
  setIsOpen,
  lang,
  setLang,
  theme,
  setTheme,
  t,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const email = t.contact.email || "ardhiffaperdana@gmail.com";

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const navigateTo = (hash) => {
    setIsOpen(false);
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Exact same top-to-bottom section order as Navbar and App.jsx
  const actions = [
    {
      id: "nav-about",
      group: t.commandPalette.secNavigation,
      label: t.nav.about,
      icon: User,
      onSelect: () => navigateTo("#about"),
    },
    {
      id: "nav-projects",
      group: t.commandPalette.secNavigation,
      label: t.nav.projects,
      icon: FolderGit2,
      onSelect: () => navigateTo("#projects"),
    },
    {
      id: "nav-experience",
      group: t.commandPalette.secNavigation,
      label: t.nav.experience,
      icon: Briefcase,
      onSelect: () => navigateTo("#experience"),
    },
    {
      id: "nav-skills",
      group: t.commandPalette.secNavigation,
      label: t.nav.skills,
      icon: Cpu,
      onSelect: () => navigateTo("#skills"),
    },
    {
      id: "nav-education",
      group: t.commandPalette.secNavigation,
      label: t.nav.education,
      icon: GraduationCap,
      onSelect: () => navigateTo("#education"),
    },
    {
      id: "nav-contact",
      group: t.commandPalette.secNavigation,
      label: t.nav.contact,
      icon: Mail,
      onSelect: () => navigateTo("#contact"),
    },
    {
      id: "act-theme",
      group: t.commandPalette.secActions,
      label: t.commandPalette.toggleTheme,
      icon: theme === "dark" ? Sun : Moon,
      onSelect: () => {
        setTheme(theme === "dark" ? "light" : "dark");
        setIsOpen(false);
      },
    },
    {
      id: "act-lang",
      group: t.commandPalette.secActions,
      label: t.commandPalette.switchLang,
      icon: Globe,
      onSelect: () => {
        setLang(lang === "ID" ? "EN" : "ID");
        setIsOpen(false);
      },
    },
    {
      id: "act-copy-email",
      group: t.commandPalette.secActions,
      label: copied
        ? t.commandPalette.copiedEmail
        : `${t.commandPalette.copyEmail} (${email})`,
      icon: copied ? Check : Copy,
      onSelect: () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          setIsOpen(false);
        }, 800);
      },
    },
    {
      id: "ext-github",
      group: t.commandPalette.secLinks,
      label: "GitHub",
      icon: ExternalLink,
      onSelect: () => {
        window.open(t.contact.githubUrl, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
    },
    {
      id: "ext-linkedin",
      group: t.commandPalette.secLinks,
      label: "LinkedIn",
      icon: ExternalLink,
      onSelect: () => {
        window.open(t.contact.linkedinUrl, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
    },
  ];

  const filtered = actions.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleInputKeyDown = (e) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-28 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative w-full max-w-md rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-main)]">
              <Search size={15} className="text-[var(--brand-sage)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
            </div>

            <div className="max-h-72 overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-6 text-center text-xs text-[var(--text-muted)]">
                  {t.commandPalette.noResults}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === selectedIndex;
                  const showGroupHeader =
                    idx === 0 || filtered[idx - 1].group !== item.group;

                  return (
                    <div key={item.id}>
                      {showGroupHeader && (
                        <div className="px-3 pt-2 pb-1 text-[11px] font-semibold text-[var(--text-muted)]">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.onSelect}
                        className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "tone-mint text-[var(--brand-sage)] font-semibold"
                            : "text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        <Icon size={14} className="shrink-0 opacity-75" />
                        <span>{item.label}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
