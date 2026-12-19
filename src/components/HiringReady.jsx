import { motion } from "framer-motion";
import {
  Users,
  Layers,
  ShieldCheck,
  Code2,
  ArrowRight,
  Briefcase,
  Cpu,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import FadeIn from "./FadeIn";
import TechLogo from "./TechLogo";
import Tilt3D from "./Tilt3D";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

const WORKFLOW_ICONS = {
  agile: Users,
  e2e: Layers,
  prod: ShieldCheck,
  clean: Code2,
};

const SNAPSHOT_STYLE = [
  {
    Icon: Briefcase,
    tone: "tone-mint",
    iconColor: "text-[var(--brand-blue)]",
  },
  {
    Icon: Cpu,
    tone: "tone-apricot",
    iconColor: "text-[var(--brand-violet)]",
  },
  {
    Icon: MapPin,
    tone: "tone-mist",
    iconColor: "text-[var(--brand-blue)]",
  },
  {
    Icon: CalendarCheck,
    tone: "tone-cream",
    iconColor: "text-[var(--brand-blue)]",
  },
];

const CORE_STACK_LOGOS = [
  { id: "nextjs", label: "Next.js" },
  { id: "typescript", label: "TypeScript" },
  { id: "nestjs", label: "NestJS" },
  { id: "laravel", label: "Laravel" },
  { id: "postgresql", label: "PostgreSQL" },
  { id: "docker", label: "Docker" },
];

export default function HiringReady({ t }) {
  const hiring = t.hiring;
  if (!hiring) return null;

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-12 sm:mb-16 -mt-16 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-14 sm:space-y-16">
        {/* Part 1: How I Work in a Team */}
        <div className="space-y-8">
          <FadeIn variant="clip">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-xl">
                <KineticText
                  as="h2"
                  mode="clip"
                  text={hiring.title}
                  className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]"
                />
                <KineticText
                  as="p"
                  mode="blur"
                  delay={0.1}
                  stagger={0.03}
                  text={hiring.subtitle}
                  className="text-sm text-[var(--text-subtle)] leading-relaxed"
                />
              </div>

              <Tilt3D maxTilt={5} className="w-24 sm:w-28 shrink-0">
                <div className="rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-2xs">
                  <img
                    src="/illustrations/team-collab-3d.jpg"
                    alt={hiring.title}
                    className="w-full aspect-square object-cover block"
                  />
                </div>
              </Tilt3D>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {hiring.workflow.map((item, idx) => {
              const Icon = WORKFLOW_ICONS[item.id] || Users;
              return (
                <FadeIn key={item.id} delay={idx * 0.06} variant="pop">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="editorial-card rounded-3xl p-5 sm:p-6 h-full space-y-4"
                  >
                    <span className="w-10 h-10 rounded-2xl tone-mint flex items-center justify-center text-[var(--brand-blue)]">
                      <Icon size={18} />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-[15px] font-extrabold tracking-tight text-[var(--text-main)]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[var(--text-subtle)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* Part 2: Quick Snapshot for Recruiters (Spacious 2x2 Layout) */}
        <FadeIn delay={0.08} variant="pop">
          <div className="tone-mint rounded-[28px] p-6 sm:p-9 lg:p-10 space-y-7 sm:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 sm:pb-7 border-b border-black/[0.07] dark:border-white/[0.08]">
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-[22px] font-extrabold tracking-[-0.02em] text-[var(--text-main)]">
                  {hiring.snapshotTitle}
                </h3>
                {hiring.snapshotSubtitle && (
                  <p className="text-xs sm:text-[13.5px] text-[var(--text-subtle)] leading-relaxed">
                    {hiring.snapshotSubtitle}
                  </p>
                )}
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs sm:text-[13px] font-bold transition-colors shrink-0 self-start sm:self-auto shadow-xs"
              >
                <span>{hiring.snapshotCta}</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {hiring.snapshotItems.map((info, idx) => {
                const style = SNAPSHOT_STYLE[idx % SNAPSHOT_STYLE.length];
                const Icon = style.Icon;
                const isStackCard = idx === 1;
                const isAvailabilityCard = idx === 3;

                return (
                  <motion.div
                    key={info.label}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 340, damping: 26 }}
                    className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--border-hover)] transition-colors p-5 sm:p-6 flex items-start gap-4 shadow-2xs"
                  >
                    <span
                      className={`w-11 h-11 rounded-2xl ${style.tone} ${style.iconColor} flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Icon size={19} />
                    </span>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <span className="block text-xs font-medium text-[var(--text-muted)]">
                        {info.label}
                      </span>

                      <div className="flex items-center gap-2">
                        {isAvailabilityCard && (
                          <span className="w-2 h-2 rounded-full bg-[var(--brand-blue)] shrink-0" />
                        )}
                        <span className="block text-[15px] sm:text-base font-extrabold tracking-tight text-[var(--text-main)] leading-snug">
                          {info.value}
                        </span>
                      </div>

                      <span className="block text-xs sm:text-[13px] text-[var(--text-subtle)] leading-relaxed">
                        {info.sub}
                      </span>

                      {isStackCard && (
                        <div className="pt-2.5 flex flex-wrap items-center gap-2">
                          {CORE_STACK_LOGOS.map((logo) => (
                            <span
                              key={logo.id}
                              title={logo.label}
                              className="w-7 h-7 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-main)] flex items-center justify-center"
                            >
                              <TechLogo id={logo.id} className="w-4 h-4" />
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
