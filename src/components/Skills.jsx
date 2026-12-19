import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import FadeIn from "./FadeIn";
import TechLogo from "./TechLogo";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

const CATEGORY_META = {
  frontend: {
    tone: "tone-mint",
    accent: "text-[var(--brand-blue)]",
    previewIcons: ["nextjs", "react", "typescript"],
    contextID: "Digunakan di JualinAja POS, CariClipper, Maugame, dan Nusava",
    contextEN: "Used across JualinAja POS, CariClipper, Maugame, and Nusava",
    items: [
      {
        id: "typescript",
        name: "TypeScript",
        noteID: "Type safety frontend–backend & monorepo",
        noteEN: "End-to-end type safety & monorepos",
      },
      {
        id: "javascript",
        name: "JavaScript (ES6+)",
        noteID: "Logika interaktif, async & manipulasi DOM",
        noteEN: "Interactive logic, async flows & DOM",
      },
      {
        id: "nextjs",
        name: "Next.js",
        noteID: "App Router, SSR & aplikasi web produksi",
        noteEN: "App Router, SSR & production web apps",
      },
      {
        id: "react",
        name: "React.js",
        noteID: "Komponen reusable & manajemen state",
        noteEN: "Reusable components & state flows",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        noteID: "Desain responsif lintas desktop & mobile",
        noteEN: "Responsive layouts across desktop & mobile",
      },
    ],
  },
  backend: {
    tone: "tone-apricot",
    accent: "text-[var(--brand-violet)]",
    previewIcons: ["nestjs", "laravel", "nodejs"],
    contextID: "Digunakan untuk API transaksi, autentikasi JWT, RBAC & WebSocket",
    contextEN: "Used for transactional APIs, JWT auth, RBAC & WebSockets",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        noteID: "Runtime layanan API & proses backend",
        noteEN: "API services & backend runtime",
      },
      {
        id: "nestjs",
        name: "NestJS",
        noteID: "Arsitektur modular & gateway WebSocket",
        noteEN: "Modular backend & WebSocket gateways",
      },
      {
        id: "laravel",
        name: "Laravel",
        noteID: "REST API, Eloquent ORM & sistem klien",
        noteEN: "REST APIs, Eloquent ORM & client apps",
      },
      {
        id: "php",
        name: "PHP",
        noteID: "Pemeliharaan aplikasi Laravel & Native PHP",
        noteEN: "Laravel & Native PHP production apps",
      },
      {
        id: "prisma",
        name: "Prisma ORM",
        noteID: "Pemodelan skema & query type-safe",
        noteEN: "Schema modeling & type-safe queries",
      },
      {
        id: "realtime",
        name: "REST API · WebSocket · JWT",
        noteID: "Sinkronisasi kasir–dapur & kontrol akses peran",
        noteEN: "Real-time sync & role-based access control",
      },
    ],
  },
  database: {
    tone: "tone-mist",
    accent: "text-[var(--brand-blue)] dark:text-[#38BDF8]",
    previewIcons: ["postgresql", "mysql", "supabase"],
    contextID: "Digunakan untuk pencatatan stok, BOM, WAC & transaksi bisnis",
    contextEN: "Used for inventory ledgers, BOM, WAC & business transactions",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        noteID: "Skema relasional & integritas transaksi",
        noteEN: "Relational schemas & transactional integrity",
      },
      {
        id: "mysql",
        name: "MySQL",
        noteID: "Database operasional produksi & indexing",
        noteEN: "Production operational data & indexing",
      },
      {
        id: "supabase",
        name: "Supabase",
        noteID: "Managed Postgres, auth & data real-time",
        noteEN: "Managed Postgres, auth & realtime data",
      },
    ],
  },
  devops: {
    tone: "tone-cream",
    accent: "text-[var(--brand-blue)]",
    previewIcons: ["docker", "aws", "git"],
    contextID: "Menjaga keselarasan environment dev, testing hingga production",
    contextEN: "Keeping dev, testing, and production environments consistent",
    items: [
      {
        id: "docker",
        name: "Docker",
        noteID: "Kontainerisasi environment dev & produksi",
        noteEN: "Containerized dev & production builds",
      },
      {
        id: "aws",
        name: "AWS",
        noteID: "Hosting cloud & pemeliharaan server",
        noteEN: "Cloud hosting & server maintenance",
      },
      {
        id: "cicd",
        name: "CI/CD",
        noteID: "Otomasi build & deployment rutin",
        noteEN: "Automated builds & routine deployments",
      },
      {
        id: "git",
        name: "Git",
        noteID: "Version control & kolaborasi sprint Agile",
        noteEN: "Version control & Agile sprint teamwork",
      },
    ],
  },
};

export default function Skills({ t }) {
  const [activeId, setActiveId] = useState("frontend");
  const isID = t.skills.title === "Keahlian";

  const tabs = [
    { id: "frontend", title: "Frontend", count: 5 },
    { id: "backend", title: "Backend", count: 8 },
    { id: "database", title: "Database", count: 3 },
    { id: "devops", title: "DevOps & Tools", count: 4 },
  ];

  const activeMeta = CATEGORY_META[activeId] || CATEGORY_META.frontend;

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-12 sm:mb-16 -mt-16 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-8">
        <FadeIn variant="clip">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <KineticText
              as="h2"
              mode="clip"
              text={t.skills.title}
              className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]"
            />
            <KineticText
              as="p"
              mode="blur"
              delay={0.08}
              stagger={0.03}
              text={t.skills.subtitle}
              className="text-sm text-[var(--text-subtle)]"
            />
          </div>
        </FadeIn>

        {/* Interactive Split Stack Explorer with Official Brand Logos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Selector Column with Mini Logo Dock */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1.5 lg:pb-0">
            {tabs.map((tab) => {
              const meta = CATEGORY_META[tab.id];
              const isSelected = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative snap-start flex-1 lg:flex-none min-w-[168px] lg:min-w-0 text-left px-4 py-3.5 rounded-2xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "border-transparent text-[var(--text-main)]"
                      : "border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSkillPanelTab"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className={`absolute inset-0 rounded-2xl ${meta.tone}`}
                    />
                  )}

                  <span className="relative z-10 space-y-2 min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="text-sm font-bold truncate">
                        {tab.title}
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {tab.count}
                      </span>
                    </span>

                    <span className="flex items-center gap-1.5">
                      {meta.previewIcons.map((iconId) => (
                        <span
                          key={iconId}
                          className="w-6 h-6 rounded-lg bg-[var(--bg-surface)] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center shadow-2xs"
                        >
                          <TechLogo id={iconId} className="w-3.5 h-3.5" />
                        </span>
                      ))}
                    </span>
                  </span>

                  <ChevronRight
                    size={15}
                    className={`relative z-10 hidden lg:block shrink-0 transition-transform ${
                      isSelected
                        ? `${meta.accent} translate-x-0.5`
                        : "text-[var(--text-muted)] opacity-50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Stack Panel with Crisp Brand Logo Cards */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`${activeMeta.tone} rounded-3xl p-6 sm:p-7 h-full space-y-5`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                  <h3 className="text-lg font-extrabold text-[var(--text-main)]">
                    {tabs.find((x) => x.id === activeId)?.title}
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)]">
                    {isID ? activeMeta.contextID : activeMeta.contextEN}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeMeta.items.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                        delay: idx * 0.04,
                      }}
                      whileHover={{ y: -2 }}
                      className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-4 flex items-center gap-3.5 shadow-2xs hover:border-[var(--border-hover)] transition-colors"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <TechLogo id={item.id} className="w-6 h-6" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <h4 className="text-sm font-bold text-[var(--text-main)]">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[var(--text-subtle)] leading-snug">
                          {isID ? item.noteID : item.noteEN}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Soft Skills Strip */}
        <FadeIn delay={0.08}>
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-bold text-[var(--text-main)]">
              {t.skills.softSkillsTitle}
            </span>
            <div className="flex flex-wrap gap-2">
              {t.skills.softSkills.map((soft) => (
                <span
                  key={soft}
                  className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs font-medium text-[var(--text-subtle)]"
                >
                  {soft}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
