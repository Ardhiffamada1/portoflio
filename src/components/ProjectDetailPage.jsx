import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Globe,
  Sun,
  Moon,
  QrCode,
  Zap,
  Printer,
  Sparkles,
  Search,
  Store,
  ShoppingBag,
  Layers,
  User,
  ClipboardCheck,
  Smartphone,
  Package,
  ArrowLeftRight,
  Activity,
  FileBarChart,
} from "lucide-react";
import { motion } from "framer-motion";
import { projectUseCases } from "../data/projectUseCases";
import ProjectPreview from "./ProjectPreview";
import UseCaseInteractiveDiagram from "./UseCaseInteractiveDiagram";
import KineticText from "./KineticText";
import FadeIn from "./FadeIn";
import Footer from "./Footer";
import TechLogo from "./TechLogo";
import { transitionTheme } from "../utils/themeTransition";

const TONE_MAP = {
  mint: "tone-mint",
  apricot: "tone-apricot",
  mist: "tone-mist",
  cream: "tone-cream",
};

const STEP_ICONS = {
  qr: QrCode,
  sync: Zap,
  receipt: Printer,
  ai: Sparkles,
  search: Search,
  store: Store,
  cart: ShoppingBag,
  layers: Layers,
  user: User,
  clipboard: ClipboardCheck,
  mobile: Smartphone,
  box: Package,
  transfer: ArrowLeftRight,
  activity: Activity,
  report: FileBarChart,
};

const TECH_LOGO_MAP = {
  "Next.js": "nextjs",
  "React.js": "react",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  NestJS: "nestjs",
  "Prisma ORM": "prisma",
  Supabase: "supabase",
  JWT: "realtime",
  WebSocket: "realtime",
  "Node.js": "nodejs",
  PostgreSQL: "postgresql",
  Laravel: "laravel",
  MySQL: "mysql",
  PHP: "php",
  Docker: "docker",
  AWS: "aws",
  Git: "git",
};

export default function ProjectDetailPage({
  project,
  allProjects,
  t,
  lang,
  setLang,
  theme,
  setTheme,
  onBack,
  onSelectProject,
}) {
  const uc = projectUseCases[lang] || projectUseCases.ID;
  const detail = uc.items[project.id] || null;
  const otherProjects = (allProjects || []).filter((p) => p.id !== project.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project.id]);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-250">
      {/* Sticky Minimal Topbar */}
      <header className="sticky top-0 z-50 bg-[var(--bg-main)]/92 backdrop-blur-md border-b border-[var(--border-main)] py-3.5">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-subtle)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>{uc.backLabel}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
              aria-label="Pilih bahasa"
            >
              <Globe size={14} className="text-[var(--brand-blue)] shrink-0" />
              <span className="h-3.5 w-[1px] bg-[var(--border-main)]" />
              <span>{lang === "ID" ? "Indonesia" : "English"}</span>
            </button>

            <button
              type="button"
              onClick={(e) =>
                transitionTheme(theme === "dark" ? "light" : "dark", setTheme, e)
              }
              className="p-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-elevated)] text-[var(--text-subtle)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-semibold transition-colors"
              >
                <Globe size={13} />
                <span>{project.demoLabel || t.projects.liveBtn}</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-12 sm:space-y-14">
        {/* Hero Overview + Interactive Preview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[var(--brand-blue)]">
              {[project.category, project.year].filter(Boolean).join(" · ")}
            </p>

            <div className="space-y-1.5">
              <KineticText
                as="h1"
                mode="clip"
                immediate
                text={project.title}
                className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[var(--text-main)]"
              />
              {project.subtitle && (
                <p className="text-sm sm:text-base font-semibold text-[var(--brand-violet)]">
                  {project.subtitle}
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base text-[var(--text-subtle)] leading-relaxed">
              {detail?.summary || project.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Globe size={14} />
                  <span>{project.demoLabel || t.projects.liveBtn}</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] text-xs sm:text-sm font-semibold text-[var(--text-main)] transition-colors"
                >
                  <TechLogo id="github" className="w-3.5 h-3.5" />
                  <span>{t.projects.repoBtn}</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6">
            <div
              className={`${TONE_MAP[project.tone] || "tone-mint"} rounded-3xl p-5 sm:p-6 space-y-3`}
            >
              <p className="text-[11px] font-medium text-[var(--text-subtle)]">
                {uc.tryPreviewHint}
              </p>
              <ProjectPreview id={project.id} />
            </div>
          </FadeIn>
        </section>

        {/* Concise Challenge vs Solution Bullet Points */}
        {detail && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FadeIn>
              <div className="tone-apricot rounded-3xl p-6 h-full space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center text-[var(--brand-violet)]">
                    <AlertCircle size={17} />
                  </span>
                  <h2 className="text-base font-extrabold text-[var(--text-main)]">
                    {uc.problemTitle}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[var(--text-subtle)]">
                  {detail.problems.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-violet)] shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.06}>
              <div className="tone-mint rounded-3xl p-6 h-full space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center text-[var(--brand-blue)]">
                    <CheckCircle2 size={17} />
                  </span>
                  <h2 className="text-base font-extrabold text-[var(--text-main)]">
                    {uc.solutionTitle}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[var(--text-subtle)]">
                  {detail.solutions.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="text-[var(--brand-blue)] shrink-0 mt-0.5"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </section>
        )}

        {/* Visual 4-Step Use Case Flow with Dedicated Icons */}
        {detail?.steps && (
          <section className="space-y-6 pt-8 border-t border-[var(--border-main)]">
            <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]">
                {uc.flowTitle}
              </h2>
              <p className="text-sm text-[var(--text-subtle)]">
                {uc.flowSubtitle}
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {detail.steps.map((item, idx) => {
                const StepIcon = STEP_ICONS[item.icon] || Layers;
                return (
                  <FadeIn key={item.title} delay={idx * 0.05}>
                    <div className="editorial-card rounded-2xl p-5 h-full space-y-3.5">
                      <span className="w-10 h-10 rounded-xl tone-mint flex items-center justify-center text-[var(--brand-blue)]">
                        <StepIcon size={18} />
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-[var(--text-main)]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[var(--text-subtle)] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </section>
        )}

        {/* Interactive User Roles (Actors) + Animated System Architecture */}
        {detail && (
          <section className="space-y-6 pt-8 border-t border-[var(--border-main)]">
            <UseCaseInteractiveDiagram
              actors={detail.actors}
              architecture={detail.architecture}
              actorsTitle={uc.actorsTitle}
              archTitle={uc.archTitle}
              isID={lang === "ID"}
              projectId={project.id}
            />

            {/* Stack with Official HD Logos */}
            <FadeIn delay={0.06}>
              <div className="editorial-card rounded-3xl p-5 sm:p-6 space-y-3.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {uc.stackTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => {
                    const logoId = TECH_LOGO_MAP[tech];
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-main)] text-xs font-semibold text-[var(--text-main)]"
                      >
                        {logoId && (
                          <TechLogo id={logoId} className="w-3.5 h-3.5" />
                        )}
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </section>
        )}

        {/* Other Projects Navigation */}
        {otherProjects.length > 0 && (
          <section className="pt-8 border-t border-[var(--border-main)] space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold tracking-tight text-[var(--text-main)]">
                {uc.nextProjectTitle}
              </h2>
              <button
                type="button"
                onClick={onBack}
                className="text-xs font-semibold text-[var(--brand-blue)] hover:underline cursor-pointer"
              >
                {uc.allProjectsLabel}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherProjects.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => onSelectProject(item.id)}
                  className="editorial-card text-left rounded-2xl p-5 space-y-2 cursor-pointer"
                >
                  <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                    {item.category} · {item.year}
                  </span>
                  <h3 className="text-base font-bold text-[var(--text-main)]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)] line-clamp-2 leading-relaxed">
                    {item.subtitle || item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[var(--brand-blue)]">
                    <span>{t.projects.detailsBtn}</span>
                    <ArrowRight size={12} />
                  </span>
                </motion.button>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} showNavLinks={false} />
    </div>
  );
}
