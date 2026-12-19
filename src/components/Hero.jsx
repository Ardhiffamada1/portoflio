import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  MapPin,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "./FadeIn";
import DeveloperTypingScene from "./DeveloperTypingScene";
import KineticText from "./KineticText";

export default function Hero({ t, onNotify }) {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroArtY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const heroArtScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const email = t.contact.email || "ardhiffaperdana@gmail.com";
  const isID = t.nav.projects === "Proyek";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    if (onNotify) {
      onNotify(t.commandPalette?.copiedEmail || "Email disalin");
    }
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      ref={heroRef}
      className="pt-28 sm:pt-36 pb-16 sm:pb-24 max-w-5xl mx-auto px-5 sm:px-6"
    >
      <div className="space-y-10 sm:space-y-12">
        {/* Top Row: Editorial Headline + Tactile 3D Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <KineticText
              as="p"
              mode="cipher"
              immediate
              text={`${t.hero.name} · ${t.hero.location}`}
              className="text-xs sm:text-[13px] font-medium tracking-wide text-[var(--text-muted)]"
            />

            <h1 className="text-[36px] sm:text-[58px] lg:text-[68px] font-extrabold tracking-[-0.04em] leading-[1.05] text-[var(--text-main)]">
              <span className="block overflow-hidden pb-1">
                <span className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 gap-y-2">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    {t.hero.headlineLine1}
                  </motion.span>
                  <motion.a
                    href="#projects"
                    aria-label={t.nav.projects}
                    initial={{ scaleX: 0.25, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 20,
                      delay: 0.22,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ originX: 0 }}
                    className="group inline-flex items-center justify-center h-[36px] w-[62px] sm:h-[52px] sm:w-[98px] lg:h-[56px] lg:w-[108px] rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] transition-colors shadow-xs"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.36 }}
                    >
                      <ArrowRight
                        size={26}
                        strokeWidth={2.3}
                        className="w-5 h-5 sm:w-7 sm:h-7 group-hover:translate-x-1 transition-transform"
                      />
                    </motion.span>
                  </motion.a>
                </span>
              </span>

              <span className="block overflow-hidden pt-0.5 pb-1">
                <span className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 gap-y-2">
                  {t.hero.headlineLine2.split(" ").map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={{ y: "115%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.12 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block font-editorial italic font-medium tracking-[-0.02em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                  <motion.a
                    href="#contact"
                    aria-label={t.nav.contact}
                    initial={{ scaleX: 0.25, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 20,
                      delay: 0.34,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ originX: 0 }}
                    className="group inline-flex items-center justify-center h-[36px] w-[62px] sm:h-[52px] sm:w-[98px] lg:h-[56px] lg:w-[108px] rounded-full bg-[var(--brand-coral)] hover:bg-[var(--brand-coral-hover)] text-white dark:text-[#0A0A0B] transition-colors shadow-xs"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -4, y: 4 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.48 }}
                    >
                      <ArrowUpRight
                        size={26}
                        strokeWidth={2.3}
                        className="w-5 h-5 sm:w-7 sm:h-7 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </motion.span>
                  </motion.a>
                </span>
              </span>
            </h1>

            <KineticText
              as="p"
              mode="blur"
              immediate
              delay={0.22}
              stagger={0.035}
              text={t.hero.tagline}
              className="max-w-xl text-[15.5px] sm:text-[17px] text-[var(--text-subtle)] leading-relaxed"
            />

            <FadeIn delay={0.18}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[var(--text-subtle)]">
                <a
                  href={t.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="opacity-60" />
                </a>
                <a
                  href={t.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="opacity-60" />
                </a>
                <a
                  href={t.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--brand-blue)] transition-colors"
                >
                  <span>{t.contact.websiteLabel || "logicraft-id.com"}</span>
                  <ArrowUpRight size={12} className="opacity-60" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-subtle)] hover:text-[var(--brand-blue)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check size={12} className="text-[var(--brand-blue)]" />
                  ) : (
                    <Copy size={12} className="opacity-60" />
                  )}
                  <span>
                    {copied
                      ? isID
                        ? "Email disalin"
                        : "Email copied"
                      : email}
                  </span>
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Autonomous Live-Typing 3D Developer Scene */}
          <FadeIn delay={0.1} variant="pop" className="lg:col-span-5">
            <motion.div style={{ y: heroArtY, scale: heroArtScale }}>
              <DeveloperTypingScene />
            </motion.div>
          </FadeIn>
        </div>

        {/* 3-Slot Profile & Contact CTA Bar with Icons */}
        <FadeIn delay={0.18} variant="pop">
          <div className="rounded-[26px] bg-[var(--bar-cream)] p-3 sm:p-3.5 border border-[var(--bar-cream-border)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
              {/* Slot 1: Pengalaman */}
              <motion.a
                href="#experience"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className="md:col-span-4 group bg-[var(--bg-surface)] rounded-2xl p-4 border border-[var(--border-main)] hover:border-[var(--brand-blue)] transition-all flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-2xl tone-mint flex items-center justify-center text-[var(--brand-blue)] shrink-0 group-hover:scale-105 transition-transform">
                    <Briefcase size={19} />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                      {t.hero.barItem1Label}
                    </span>
                    <span className="block text-[15px] font-extrabold tracking-tight text-[var(--text-main)] leading-tight">
                      {t.hero.barItem1Value}
                    </span>
                    <span className="block text-[11.5px] text-[var(--text-subtle)] mt-0.5 truncate">
                      {t.hero.barItem1Sub}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[var(--text-muted)] group-hover:text-[var(--brand-blue)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </motion.a>

              {/* Slot 2: Lokasi */}
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className="md:col-span-4 group bg-[var(--bg-surface)] rounded-2xl p-4 border border-[var(--border-main)] hover:border-[var(--brand-violet)] transition-all flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-2xl tone-apricot flex items-center justify-center text-[var(--brand-violet)] shrink-0 group-hover:scale-105 transition-transform">
                    <MapPin size={19} />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                      {t.hero.barItem2Label}
                    </span>
                    <span className="block text-[15px] font-extrabold tracking-tight text-[var(--text-main)] leading-tight">
                      {t.hero.barItem2Value}
                    </span>
                    <span className="block text-[11.5px] text-[var(--text-subtle)] mt-0.5 truncate">
                      {t.hero.barItem2Sub}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[var(--text-muted)] group-hover:text-[var(--brand-violet)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </motion.a>

              {/* Slot 3: Primary CTA with Icon */}
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="md:col-span-4 group rounded-2xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] px-5 py-4 transition-all shadow-sm flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-white/15 dark:bg-black/15 flex items-center justify-center shrink-0">
                    <MessageCircle size={18} />
                  </span>
                  <div className="text-left min-w-0">
                    <span className="block text-[11px] opacity-80 font-medium">
                      {isID ? "Mari Berkolaborasi" : "Let's Collaborate"}
                    </span>
                    <span className="block text-[15px] font-extrabold tracking-tight mt-0.5 truncate">
                      {isID ? "Hubungi Saya" : "Get in Touch"}
                    </span>
                  </div>
                </div>
                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform shrink-0"
                />
              </motion.a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
