import FadeIn from "./FadeIn";
import Tilt3D from "./Tilt3D";
import HairlineDraw from "./HairlineDraw";
import ScrollRevealText from "./ScrollRevealText";
import KineticText from "./KineticText";

const SHOWCASE_ASSETS = {
  product: "/illustrations/frontend-ui-3d.jpg",
  systems: "/illustrations/cloud-devops-3d.jpg",
};

const TONE_CLASS = {
  mint: "tone-mint",
  cream: "tone-cream",
};

export default function About({ t }) {
  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-10 sm:mb-14 -mt-14 sm:-mt-20">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-10">
        <FadeIn variant="clip">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end">
            <div className="md:col-span-5">
              <KineticText
                as="h2"
                mode="clip"
                text={t.about.title}
                className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text-main)]"
              />
            </div>
            <div className="md:col-span-7">
              <ScrollRevealText
                text={t.about.subtitle}
                className="text-[15.5px] sm:text-[16.5px] font-medium text-[var(--text-main)] leading-relaxed"
              />
            </div>
          </div>
        </FadeIn>

        {/* 2 Balanced Art-Directed 3D Discipline Showcases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(t.about.showcase || []).map((card, idx) => (
            <FadeIn
              key={card.id}
              delay={idx * 0.08}
              variant={idx % 2 === 0 ? "slideRight" : "slideLeft"}
            >
              <div
                className={`${TONE_CLASS[card.tone] || "tone-mint"} rounded-3xl p-6 sm:p-7 h-full grid grid-cols-1 sm:grid-cols-12 gap-6 items-center transition-colors`}
              >
                <div className="sm:col-span-5">
                  <Tilt3D maxTilt={5} className="max-w-[176px] sm:max-w-none">
                    <div className="rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)]">
                      <img
                        src={SHOWCASE_ASSETS[card.id]}
                        alt={card.title}
                        className="w-full aspect-square object-cover block"
                      />
                    </div>
                  </Tilt3D>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-main)]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--text-subtle)] leading-relaxed">
                    {card.description}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-xs font-medium text-[var(--text-main)]">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-coral)] shrink-0 mt-1.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
