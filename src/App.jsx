import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { ArrowUp, Check } from "lucide-react";
import { translations } from "./data/translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import HiringReady from "./components/HiringReady";
import EngineeringNotes from "./components/EngineeringNotes";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import AdminStudio from "./components/AdminStudio";
import ProjectDetailPage from "./components/ProjectDetailPage";
import PlaygroundPage from "./components/PlaygroundPage";
import NotFoundPage from "./components/NotFoundPage";
import SmoothScroll from "./components/SmoothScroll";
import TechMarquee from "./components/TechMarquee";
import CurtainIntro from "./components/CurtainIntro";

const STORAGE_KEY = "portfolio_json_preview_v10";

const getInitialJsonData = () => ({
  EN: {
    hero: translations.EN.hero,
    about: translations.EN.about,
    education: translations.EN.education,
    contact: translations.EN.contact,
    experience: translations.EN.experience.items,
    projects: translations.EN.projects.items,
  },
  ID: {
    hero: translations.ID.hero,
    about: translations.ID.about,
    education: translations.ID.education,
    contact: translations.ID.contact,
    experience: translations.ID.experience.items,
    projects: translations.ID.projects.items,
  },
});

const mergeWithFallback = (raw) => {
  const base = getInitialJsonData();
  if (!raw || !raw.EN || !raw.ID) return base;

  return {
    EN: {
      hero: { ...base.EN.hero, ...(raw.EN.hero || {}) },
      about: { ...base.EN.about, ...(raw.EN.about || {}) },
      education: { ...base.EN.education, ...(raw.EN.education || {}) },
      contact: { ...base.EN.contact, ...(raw.EN.contact || {}) },
      experience: Array.isArray(raw.EN.experience)
        ? raw.EN.experience
        : base.EN.experience,
      projects: Array.isArray(raw.EN.projects)
        ? raw.EN.projects
        : base.EN.projects,
    },
    ID: {
      hero: { ...base.ID.hero, ...(raw.ID.hero || {}) },
      about: { ...base.ID.about, ...(raw.ID.about || {}) },
      education: { ...base.ID.education, ...(raw.ID.education || {}) },
      contact: { ...base.ID.contact, ...(raw.ID.contact || {}) },
      experience: Array.isArray(raw.ID.experience)
        ? raw.ID.experience
        : base.ID.experience,
      projects: Array.isArray(raw.ID.projects)
        ? raw.ID.projects
        : base.ID.projects,
    },
  };
};

const getNormalizedPath = () =>
  typeof window !== "undefined"
    ? window.location.pathname.replace(/\/+$/, "") || "/"
    : "/";

export default function App() {
  const [lang, setLang] = useState("ID");
  const [theme, setTheme] = useState("light");
  const [pathname, setPathname] = useState(getNormalizedPath);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [portfolioData, setPortfolioData] = useState(getInitialJsonData);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? "" : prev));
    }, 2200);
  };

  useEffect(() => {
    const onPopState = () => {
      setPathname(getNormalizedPath());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigatePath = (nextPath, { scrollToSection = null } = {}) => {
    const clean = nextPath.replace(/\/+$/, "") || "/";
    if (window.location.pathname !== clean) {
      window.history.pushState({}, "", clean);
    }
    setPathname(clean);

    if (scrollToSection) {
      setTimeout(() => {
        const el = document.querySelector(scrollToSection);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    } else {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 240);
    }
  };

  const isHomeRoute = pathname === "/";
  const isStudioRoute = pathname === "/studio-amp";
  const isPlaygroundRoute = pathname === "/playground" || pathname === "/tools";
  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/);
  const activeProjectId = projectMatch ? decodeURIComponent(projectMatch[1]) : null;

  useEffect(() => {
    const savedLocal = localStorage.getItem(STORAGE_KEY);
    if (savedLocal) {
      try {
        const parsed = JSON.parse(savedLocal);
        if (parsed?.EN && parsed?.ID) {
          setPortfolioData(mergeWithFallback(parsed));
          return;
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    fetch("/portfolio-data.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.EN && data?.ID) {
          setPortfolioData(mergeWithFallback(data));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = useMemo(() => {
    const base = translations[lang];
    const dynamicLang = portfolioData?.[lang];
    if (!dynamicLang) return base;

    return {
      ...base,
      hero: {
        ...base.hero,
        ...(dynamicLang.hero || {}),
      },
      about: {
        ...base.about,
        ...(dynamicLang.about || {}),
      },
      education: {
        ...base.education,
        ...(dynamicLang.education || {}),
      },
      contact: {
        ...base.contact,
        ...(dynamicLang.contact || {}),
      },
      experience: {
        ...base.experience,
        items: Array.isArray(dynamicLang.experience)
          ? dynamicLang.experience
          : base.experience.items,
      },
      projects: {
        ...base.projects,
        items: Array.isArray(dynamicLang.projects)
          ? dynamicLang.projects
          : base.projects.items,
      },
    };
  }, [lang, portfolioData]);

  const handleUpdatePortfolioData = (newData, { clearLocal = false } = {}) => {
    const merged = mergeWithFallback(newData);
    setPortfolioData(merged);
    if (clearLocal) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }
  };

  const handleResetPortfolioData = () => {
    localStorage.removeItem(STORAGE_KEY);
    fetch("/portfolio-data.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : getInitialJsonData()))
      .then((data) => setPortfolioData(mergeWithFallback(data)))
      .catch(() => setPortfolioData(getInitialJsonData()));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeProject = activeProjectId
    ? t.projects.items.find((p) => p.id === activeProjectId) || null
    : null;

  const isNotFound =
    !isHomeRoute && !isStudioRoute && !isPlaygroundRoute && !activeProject;

  const routeKey = isStudioRoute
    ? "studio"
    : isPlaygroundRoute
      ? "playground"
      : activeProject
        ? `project-${activeProject.id}`
        : isNotFound
          ? "not-found"
          : "home";

  return (
    <MotionConfig reducedMotion="user">
      {isHomeRoute && <CurtainIntro />}
      {!isStudioRoute && <SmoothScroll />}
      <AnimatePresence mode="wait">
      {isStudioRoute ? (
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]"
        >
          <AdminStudio
            portfolioData={portfolioData}
            onUpdateData={handleUpdatePortfolioData}
            onResetData={handleResetPortfolioData}
          />
        </motion.div>
      ) : isPlaygroundRoute ? (
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <PlaygroundPage
            lang={lang}
            setLang={setLang}
            theme={theme}
            setTheme={setTheme}
            onBack={() => navigatePath("/")}
            onNotify={showToast}
          />
        </motion.div>
      ) : activeProject ? (
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectDetailPage
            project={activeProject}
            allProjects={t.projects.items}
            t={t}
            lang={lang}
            setLang={setLang}
            theme={theme}
            setTheme={setTheme}
            onBack={() => navigatePath("/", { scrollToSection: "#projects" })}
            onSelectProject={(id) => navigatePath(`/projects/${id}`)}
          />
        </motion.div>
      ) : isNotFound ? (
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <NotFoundPage
            lang={lang}
            setLang={setLang}
            theme={theme}
            setTheme={setTheme}
            onGoHome={() => navigatePath("/")}
            onGoProjects={() =>
              navigatePath("/", { scrollToSection: "#projects" })
            }
          />
        </motion.div>
      ) : (
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-250"
        >
          <Navbar
            lang={lang}
            setLang={setLang}
            theme={theme}
            setTheme={setTheme}
            t={t}
            onOpenPlayground={() => navigatePath("/playground")}
          />

          {/* Exact order matching Navbar: About -> Projects -> Experience -> Skills -> Education -> Contact */}
          <main>
            <Hero t={t} onNotify={showToast} />
            <TechMarquee />
            <About t={t} />
            <HiringReady t={t} />
            <Projects
              t={t}
              onOpenProject={(id) => navigatePath(`/projects/${id}`)}
            />
            <EngineeringNotes
              t={t}
              onOpenProject={(id) => navigatePath(`/projects/${id}`)}
            />
            <Experience t={t} />
            <Skills t={t} />
            <Education t={t} />
            <Contact t={t} onNotify={showToast} />
          </main>

          <Footer
            lang={lang}
            t={t}
            showNavLinks
            onOpenPlayground={() => navigatePath("/playground")}
          />

          <CommandPalette
            isOpen={cmdOpen}
            setIsOpen={setCmdOpen}
            lang={lang}
            setLang={setLang}
            theme={theme}
            setTheme={setTheme}
            t={t}
          />

          <AnimatePresence>
            {showTopBtn && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.92 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToTop}
                aria-label="Kembali ke atas"
                className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] shadow-md transition-colors cursor-pointer"
              >
                <ArrowUp size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Global Toast Notification (Home + Playground) */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--text-main)] text-[var(--bg-main)] text-xs font-semibold shadow-lg"
          >
            <Check size={14} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
