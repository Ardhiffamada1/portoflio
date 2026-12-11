import { useState } from "react";
import { Code2 } from "lucide-react";

const ICONIFY_LOGOS = {
  typescript: {
    url: "https://api.iconify.design/logos/typescript-icon.svg",
    label: "TypeScript",
  },
  javascript: {
    url: "https://api.iconify.design/logos/javascript.svg",
    label: "JavaScript",
  },
  nextjs: {
    url: "https://api.iconify.design/logos/nextjs-icon.svg",
    label: "Next.js",
    darkInvert: true,
  },
  react: {
    url: "https://api.iconify.design/logos/react.svg",
    label: "React.js",
  },
  tailwindcss: {
    url: "https://api.iconify.design/logos/tailwindcss-icon.svg",
    label: "Tailwind CSS",
  },
  nodejs: {
    url: "https://api.iconify.design/logos/nodejs-icon.svg",
    label: "Node.js",
  },
  nestjs: {
    url: "https://api.iconify.design/logos/nestjs.svg",
    label: "NestJS",
  },
  laravel: {
    url: "https://api.iconify.design/logos/laravel.svg",
    label: "Laravel",
  },
  php: {
    url: "https://api.iconify.design/logos/php.svg",
    label: "PHP",
  },
  prisma: {
    url: "https://api.iconify.design/logos/prisma.svg",
    label: "Prisma ORM",
    darkInvert: true,
  },
  realtime: {
    url: "https://api.iconify.design/logos/jwt-icon.svg",
    label: "REST API, WebSocket & JWT",
  },
  postgresql: {
    url: "https://api.iconify.design/logos/postgresql.svg",
    label: "PostgreSQL",
  },
  mysql: {
    url: "https://api.iconify.design/logos/mysql-icon.svg",
    label: "MySQL",
  },
  supabase: {
    url: "https://api.iconify.design/logos/supabase-icon.svg",
    label: "Supabase",
  },
  docker: {
    url: "https://api.iconify.design/logos/docker-icon.svg",
    label: "Docker",
  },
  aws: {
    url: "https://api.iconify.design/logos/aws.svg",
    label: "AWS",
    darkInvert: true,
  },
  cicd: {
    url: "https://api.iconify.design/logos/github-actions.svg",
    label: "CI/CD",
  },
  git: {
    url: "https://api.iconify.design/logos/git-icon.svg",
    label: "Git",
  },
  github: {
    url: "https://api.iconify.design/logos/github-icon.svg",
    label: "GitHub",
    darkInvert: true,
  },
  linkedin: {
    url: "https://api.iconify.design/logos/linkedin-icon.svg",
    label: "LinkedIn",
  },
};

export default function TechLogo({ id, className = "w-6 h-6" }) {
  const [failed, setFailed] = useState(false);
  const entry = ICONIFY_LOGOS[id];

  if (!entry || failed) {
    return <Code2 className={`${className} text-[var(--text-subtle)]`} />;
  }

  return (
    <img
      src={entry.url}
      alt={entry.label}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} object-contain select-none ${
        entry.darkInvert ? "dark:brightness-0 dark:invert" : ""
      }`}
    />
  );
}
