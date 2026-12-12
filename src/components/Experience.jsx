import { ArrowUpRight, Briefcase, Globe, MapPin } from "lucide-react";
import FadeIn from "./FadeIn";

const TONE_STRIP = ["tone-mint", "tone-cream", "tone-mist"];

export default function Experience({ t }) {
  return (
    <section
      id="experience"
      className="py-18 sm:py-24 border-t border-[var(--border-main)]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-8 md:space-y-10">
        <FadeIn variant="clip">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-end">
            <div className="md:col-span-5">
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]">
                {t.experience.title}
              </h2>
            </div>
            <div className="md:col-span-7 md:text-right">
              {t.experience.subtitle && (
                <p className="text-sm sm:text-[15px] text-[var(--text-subtle)] leading-relaxed">
                  {t.experience.subtitle}
                </p>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Mobile: Project-style rounded cards | Desktop: Clean editorial hairline timeline */}
        <div className="space-y-5 md:space-y-0 md:divide-y md:divide-[var(--border-main)] md:border-t md:border-b md:border-[var(--border-main)]">
          {t.experience.items.map((exp, index) => {
            const tone = TONE_STRIP[index % TONE_STRIP.length];

            return (
              <FadeIn
                key={`${exp.company}-${index}`}
                delay={index * 0.06}
                variant="slideRight"
              >
                <article className="rounded-3xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-2xs md:rounded-none md:overflow-visible md:border-0 md:bg-transparent md:shadow-none md:py-8 lg:py-9 md:grid md:grid-cols-12 md:gap-8 group">
                  {/* Mobile Card Header */}
                  <div
                    className={`md:hidden ${tone} p-5 border-b border-[var(--border-main)]/70 space-y-3.5`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-main)]">
                        <Briefcase
                          size={13}
                          className="text-[var(--brand-blue)] shrink-0"
                        />
                        <span>{exp.type}</span>
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {exp.period}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--text-main)] leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-bold text-[var(--brand-blue)]">
                        {exp.company}
                      </p>
                      {exp.location && (
                        <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-subtle)] pt-0.5">
                          <MapPin size={12} className="opacity-70 shrink-0" />
                          <span>{exp.location}</span>
                        </p>
                      )}
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-main)] transition-colors"
                      >
                        <Globe
                          size={13}
                          className="text-[var(--brand-blue)] shrink-0"
                        />
                        <span>{exp.linkLabel || exp.link}</span>
                        <ArrowUpRight size={13} className="shrink-0" />
                      </a>
                    )}
                  </div>

                  {/* Desktop Left Period & Meta */}
                  <div className="hidden md:block md:col-span-4 space-y-1.5">
                    <p className="text-xs font-mono font-medium text-[var(--text-main)]">
                      {exp.period}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {[exp.type, exp.location].filter(Boolean).join(" · ")}
                    </p>
                  </div>

                  {/* Mobile Card Body / Desktop Right Role & Achievements */}
                  <div className="p-5 md:p-0 md:col-span-8 space-y-4">
                    <div className="hidden md:flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[var(--text-main)]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-[var(--brand-blue)] mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-subtle)] hover:text-[var(--brand-blue)] transition-colors"
                        >
                          <span>{exp.linkLabel || exp.link}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>

                    <ul className="space-y-2.5">
                      {exp.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="text-sm text-[var(--text-subtle)] leading-relaxed flex items-start gap-3"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-blue)] shrink-0 mt-2" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
