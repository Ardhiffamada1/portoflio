import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Globe } from "lucide-react";
import FadeIn from "./FadeIn";
import ProjectPreview from "./ProjectPreview";
import TechLogo from "./TechLogo";
import ScrollDepthCard from "./ScrollDepthCard";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

const TONE_STRIP = {
  mint: "tone-mint",
  apricot: "tone-apricot",
  mist: "tone-mist",
  cream: "tone-cream",
};

function WideProjectCard({
  project,
  t,
  onOpenUseCase,
  reverse = false,
}) {
  const previewBlock = (
    <div
      className={`lg:col-span-6 ${
        reverse ? "order-1 lg:order-2 lg:border-l" : "lg:border-r"
      } ${TONE_STRIP[project.tone] || "tone-mint"} p-6 sm:p-8 flex flex-col justify-between gap-4 border-b lg:border-b-0 border-[var(--border-main)]/70`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[var(--text-main)]">
          {project.category || project.subtitle}
        </span>
        <span className="text-xs font-medium text-[var(--text-muted)]">
          {project.year}
        </span>
      </div>
      <ProjectPreview id={project.id} />
    </div>
  );

  const infoBlock = (
    <div
      className={`lg:col-span-6 ${
        reverse ? "order-2 lg:order-1" : ""
      } p-6 sm:p-8 flex flex-col justify-between gap-6`}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-[-0.025em] text-[var(--text-main)]">
            <button
              type="button"
              onClick={() => onOpenUseCase(project.id)}
              className="text-left cursor-pointer hover:text-[var(--brand-blue)] transition-colors"
            >
              {project.title}
            </button>
          </h3>
          {project.subtitle && (
            <p className="text-sm font-medium text-[var(--brand-coral)] mt-1">
              {project.subtitle}
            </p>
          )}
        </div>

        <p className="text-[14.5px] text-[var(--text-subtle)] leading-relaxed">
          {project.description}
        </p>

        <p className="text-xs font-medium text-[var(--text-muted)] leading-relaxed pt-1">
          {project.techStack.slice(0, 8).join(" · ")}
          {project.techStack.length > 8
            ? ` · +${project.techStack.length - 8}`
            : ""}
        </p>
      </div>

      <div className="pt-5 border-t border-[var(--border-main)]/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenUseCase(project.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{t.projects.detailsBtn}</span>
            <ArrowRight size={13} />
          </button>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-main)] hover:border-[var(--border-hover)] text-xs font-semibold text-[var(--text-main)] transition-colors"
            >
              <Globe size={13} className="text-[var(--brand-blue)]" />
              <span>{project.demoLabel || t.projects.liveBtn}</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-subtle)] hover:text-[var(--brand-blue)] transition-colors"
          >
            <TechLogo id="github" className="w-3.5 h-3.5" />
            <span>{t.projects.repoBtn}</span>
          </a>
        )}
      </div>
    </div>
  );

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="editorial-card group rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
    >
      {previewBlock}
      {infoBlock}
    </motion.article>
  );
}

export default function Projects({ t, onOpenProject }) {
  const items = t.projects.items || [];
  const firstProject = items[0];
  const pairProjects = items.slice(1, 3);
  const tailProjects = items.slice(3);

  return (
    <section
      id="projects"
      className="py-18 sm:py-24 bg-[var(--bg-band)]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-14 sm:mb-18 -mt-18 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-6">
        <FadeIn variant="clip">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-end mb-8 sm:mb-10">
            <div className="md:col-span-5">
              <KineticText
                as="h2"
                mode="clip"
                text={t.projects.title}
                className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]"
              />
            </div>
            <div className="md:col-span-7 md:text-right">
              <KineticText
                as="p"
                mode="blur"
                delay={0.08}
                stagger={0.03}
                text={t.projects.subtitle}
                className="text-sm sm:text-[15px] text-[var(--text-subtle)] leading-relaxed"
              />
            </div>
          </div>
        </FadeIn>

        {/* Row 1: Wide Spotlight Card (Scroll-Driven Depth) */}
        {firstProject && (
          <ScrollDepthCard>
            <WideProjectCard
              project={firstProject}
              t={t}
              onOpenUseCase={onOpenProject}
            />
          </ScrollDepthCard>
        )}

        {/* Row 2: Generous 2-Column Pair (Scroll-Driven Depth) */}
        {pairProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pairProjects.map((project, index) => {
              const tone = project.tone || (index === 0 ? "apricot" : "mist");
              return (
                <ScrollDepthCard key={project.id} className="h-full">
                  <motion.article
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="editorial-card group h-full rounded-3xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className={`${TONE_STRIP[tone] || "tone-apricot"} p-5 sm:p-6 border-b border-[var(--border-main)]/70 space-y-3.5`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[var(--text-main)]">
                            {project.category || project.subtitle}
                          </span>
                          <span className="text-xs font-medium text-[var(--text-muted)]">
                            {project.year}
                          </span>
                        </div>
                        <ProjectPreview id={project.id} />
                      </div>

                      <div className="p-6 space-y-3.5">
                        <div>
                          <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[var(--text-main)]">
                            <button
                              type="button"
                              onClick={() => onOpenProject(project.id)}
                              className="text-left cursor-pointer hover:text-[var(--brand-blue)] transition-colors"
                            >
                              {project.title}
                            </button>
                          </h3>
                          {project.subtitle && (
                            <p className="text-xs font-semibold text-[var(--brand-coral)] mt-0.5">
                              {project.subtitle}
                            </p>
                          )}
                        </div>

                        <p className="text-sm text-[var(--text-subtle)] leading-relaxed">
                          {project.description}
                        </p>

                        <p className="text-xs font-medium text-[var(--text-muted)] leading-relaxed pt-1">
                          {project.techStack.join(" · ")}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[var(--border-main)]/80 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>{t.projects.detailsBtn}</span>
                          <ArrowRight size={13} />
                        </button>

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-main)] hover:border-[var(--border-hover)] text-xs font-semibold text-[var(--text-main)] transition-colors"
                          >
                            <Globe
                              size={13}
                              className="text-[var(--brand-blue)]"
                            />
                            <span>
                              {project.demoLabel || t.projects.liveBtn}
                            </span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-subtle)] hover:text-[var(--brand-blue)] transition-colors"
                        >
                          <TechLogo id="github" className="w-3.5 h-3.5" />
                          <span>{t.projects.repoBtn}</span>
                        </a>
                      )}
                    </div>
                  </motion.article>
                </ScrollDepthCard>
              );
            })}
          </div>
        )}

        {/* Row 3: Wide Reversed Card (Scroll-Driven Depth) */}
        {tailProjects.map((project) => (
          <ScrollDepthCard key={project.id}>
            <WideProjectCard
              project={project}
              t={t}
              onOpenUseCase={onOpenProject}
              reverse
            />
          </ScrollDepthCard>
        ))}
      </div>
    </section>
  );
}
