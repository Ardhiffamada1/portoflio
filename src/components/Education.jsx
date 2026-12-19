import { GraduationCap, Award, Languages, BookOpen } from "lucide-react";
import FadeIn from "./FadeIn";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

export default function Education({ t }) {
  return (
    <section id="education" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-12 sm:mb-16 -mt-16 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <FadeIn variant="clip">
          <div className="mb-10 sm:mb-12">
            <KineticText
              as="h2"
              mode="clip"
              text={t.education.title}
              className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]"
            />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Formal Education Card */}
          <FadeIn delay={0.05} variant="slideRight" className="lg:col-span-7">
            <div className="tone-mint rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand-blue)]">
                    <span className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center">
                      <GraduationCap size={18} />
                    </span>
                    <span>{t.education.eduLabel}</span>
                  </div>
                  <span className="text-xs font-semibold text-[var(--brand-blue)]">
                    {t.education.eduMeta}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-main)]">
                    {t.education.eduDegree}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--text-subtle)]">
                    {t.education.eduInstitution}
                  </p>
                </div>
              </div>

              {t.education.thesisTitle && (
                <div className="rounded-2xl bg-[var(--bg-surface)] p-4 border border-[var(--border-main)] space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-blue)]">
                    <BookOpen size={13} />
                    <span>{t.education.thesisLabel}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                    {t.education.thesisTitle}
                  </p>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Certification & Languages Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <FadeIn delay={0.1} variant="slideLeft">
              <div className="tone-apricot rounded-3xl p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand-violet)]">
                  <span className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center">
                    <Award size={18} />
                  </span>
                  <span>{t.education.certLabel}</span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[var(--text-main)]">
                    {t.education.certTitle}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-subtle)] mt-0.5">
                    {t.education.certIssuer}
                  </p>
                </div>

                <p className="text-xs sm:text-[13px] text-[var(--text-subtle)] leading-relaxed">
                  {t.education.certDesc}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.16} variant="slideLeft">
              <div className="tone-mist rounded-3xl p-6 space-y-3.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand-blue)] dark:text-[#38BDF8]">
                  <span className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center">
                    <Languages size={18} />
                  </span>
                  <span>{t.education.langLabel}</span>
                </div>

                <div className="space-y-2">
                  {(t.education.languages || []).map((langItem, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] px-3.5 py-2.5"
                    >
                      <span className="block text-sm font-bold text-[var(--text-main)]">
                        {langItem.name}
                      </span>
                      <span className="text-xs text-[var(--text-subtle)]">
                        {langItem.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
