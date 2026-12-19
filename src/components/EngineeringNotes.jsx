import { motion } from "framer-motion";
import {
  Radio,
  Package,
  GitBranch,
  ArrowRight,
  AlertCircle,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import FadeIn from "./FadeIn";
import Tilt3D from "./Tilt3D";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

const NOTE_ICONS = {
  radio: Radio,
  package: Package,
  branch: GitBranch,
};

const TONE_CLASS = {
  mint: "tone-mint",
  cream: "tone-cream",
  mist: "tone-mist",
};

export default function EngineeringNotes({ t, onOpenProject }) {
  const notes = t.engineeringNotes;
  if (!notes) return null;

  return (
    <section id="notes" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-12 sm:mb-16 -mt-16 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-10">
        {/* Header with matching 3D Architecture Illustration */}
        <FadeIn variant="clip">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <KineticText
                as="h2"
                mode="clip"
                text={notes.title}
                className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text-main)]"
              />
              <KineticText
                as="p"
                mode="blur"
                delay={0.08}
                stagger={0.03}
                text={notes.subtitle}
                className="text-sm sm:text-[15px] text-[var(--text-subtle)] leading-relaxed"
              />
            </div>

            <Tilt3D maxTilt={5} className="w-24 sm:w-28 shrink-0">
              <div className="rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-2xs">
                <img
                  src="/illustrations/engineering-notes-3d.jpg"
                  alt={notes.title}
                  className="w-full aspect-square object-cover block"
                />
              </div>
            </Tilt3D>
          </div>
        </FadeIn>

        {/* 3 Scannable Problem -> Solution -> Outcome Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {notes.items.map((item, idx) => {
            const Icon = NOTE_ICONS[item.icon] || Radio;
            const tone = TONE_CLASS[item.tone] || "tone-mint";

            return (
              <FadeIn key={item.id} delay={idx * 0.08} variant="pop">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 320, damping: 25 }}
                  className="editorial-card rounded-3xl overflow-hidden h-full flex flex-col justify-between"
                >
                  <div>
                    {/* Soft Tinted Header */}
                    <div
                      className={`${tone} px-5 py-4 sm:px-6 sm:py-5 border-b border-[var(--border-main)]/70 flex items-center justify-between gap-3`}
                    >
                      <span className="w-10 h-10 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center text-[var(--brand-blue)] shrink-0 shadow-2xs">
                        <Icon size={18} />
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-subtle)]">
                        {item.projectName}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-5 sm:p-6 space-y-4">
                      <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-[var(--text-main)] leading-snug">
                        {item.title}
                      </h3>

                      <div className="space-y-3.5 text-[13px] leading-relaxed">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle
                            size={14}
                            className="text-[var(--text-muted)] shrink-0 mt-0.5"
                          />
                          <div>
                            <span className="font-bold text-[var(--text-main)]">
                              {notes.labels.problem}:{" "}
                            </span>
                            <span className="text-[var(--text-subtle)]">
                              {item.problem}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Wrench
                            size={14}
                            className="text-[var(--brand-blue)] shrink-0 mt-0.5"
                          />
                          <div>
                            <span className="font-bold text-[var(--text-main)]">
                              {notes.labels.solution}:{" "}
                            </span>
                            <span className="text-[var(--text-subtle)]">
                              {item.solution}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={14}
                            className="text-[var(--brand-blue)] shrink-0 mt-0.5"
                          />
                          <div>
                            <span className="font-bold text-[var(--text-main)]">
                              {notes.labels.impact}:{" "}
                            </span>
                            <span className="text-[var(--text-subtle)]">
                              {item.impact}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Link to Full Use Case */}
                  <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6 border-t border-[var(--border-main)]/80">
                    <button
                      type="button"
                      onClick={() => onOpenProject(item.projectId)}
                      className="group inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-blue)] hover:text-[var(--brand-blue-hover)] transition-colors cursor-pointer"
                    >
                      <span>{notes.cta}</span>
                      <ArrowRight
                        size={13}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </button>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
