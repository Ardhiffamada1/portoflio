import TechLogo from "./TechLogo";
import HairlineDraw from "./HairlineDraw";

const STACK_ITEMS = [
  { id: "nextjs", label: "Next.js" },
  { id: "react", label: "React" },
  { id: "typescript", label: "TypeScript" },
  { id: "tailwindcss", label: "Tailwind CSS" },
  { id: "nestjs", label: "NestJS" },
  { id: "nodejs", label: "Node.js" },
  { id: "laravel", label: "Laravel" },
  { id: "prisma", label: "Prisma" },
  { id: "postgresql", label: "PostgreSQL" },
  { id: "supabase", label: "Supabase" },
  { id: "docker", label: "Docker" },
  { id: "aws", label: "AWS" },
];

export default function TechMarquee() {
  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <HairlineDraw />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-5 sm:py-6">
        <div
          className="marquee-mask group relative overflow-hidden select-none"
          aria-label="Core technology stack"
        >
          <div className="marquee-track flex items-center gap-7 sm:gap-10 w-max">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
                className="flex items-center gap-7 sm:gap-10 shrink-0"
              >
                {STACK_ITEMS.map((item) => (
                  <div
                    key={`${dup}-${item.id}`}
                    className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[var(--text-subtle)] opacity-85 hover:opacity-100 hover:text-[var(--text-main)] transition-opacity"
                  >
                    <TechLogo id={item.id} className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
