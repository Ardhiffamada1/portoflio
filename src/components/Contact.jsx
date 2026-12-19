import { useState } from "react";
import { Mail, Check, Copy, ArrowUpRight, Globe, Send } from "lucide-react";
import FadeIn from "./FadeIn";
import TechLogo from "./TechLogo";
import Tilt3D from "./Tilt3D";
import HairlineDraw from "./HairlineDraw";
import KineticText from "./KineticText";

export default function Contact({ t, onNotify }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const email = t.contact.email || "ardhiffaperdana@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    if (onNotify) {
      onNotify(t.commandPalette?.copiedEmail || "Email disalin");
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickCompose = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject || `Pesan dari ${senderName || "Pengunjung Web"}`
    );
    const mailBody = encodeURIComponent(
      `Halo Ardhiffa,\n\n${message}\n\n${senderName}`
    );
    window.location.href = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 mb-12 sm:mb-16 -mt-16 sm:-mt-24">
        <HairlineDraw />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="rounded-[32px] bg-[var(--bar-cream)] border border-[var(--bar-cream-border)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Direct Contact (Privacy-Safe: Email, LinkedIn, GitHub, Website) */}
            <FadeIn variant="slideRight" className="lg:col-span-7 space-y-6">
              <div className="flex items-start justify-between gap-5">
                <div className="space-y-2.5 max-w-md">
                  <KineticText
                    as="h2"
                    mode="clip"
                    text={t.contact.title}
                    className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[var(--text-main)]"
                  />
                  <KineticText
                    as="p"
                    mode="blur"
                    delay={0.08}
                    stagger={0.025}
                    text={t.contact.description}
                    className="text-sm sm:text-[15.5px] text-[var(--text-subtle)] leading-relaxed"
                  />
                </div>

                <Tilt3D maxTilt={5} className="hidden sm:block w-24 shrink-0">
                  <div className="rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-2xs">
                    <img
                      src="/illustrations/contact-connect-3d.jpg"
                      alt={t.contact.title}
                      className="w-full aspect-square object-cover block"
                    />
                  </div>
                </Tilt3D>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-sm font-bold transition-colors shadow-2xs"
                >
                  <Mail size={16} />
                  <span>{t.contact.btnEmail}</span>
                </a>

                <a
                  href={t.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] text-[var(--text-main)] text-sm font-bold transition-colors shadow-2xs"
                >
                  <TechLogo id="linkedin" className="w-4 h-4" />
                  <span>{t.contact.btnLinkedin || "LinkedIn"}</span>
                  <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
                </a>

                <button
                  onClick={handleCopy}
                  type="button"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check size={14} className="text-[var(--brand-blue)]" />
                  ) : (
                    <Copy size={14} className="text-[var(--text-muted)]" />
                  )}
                  <span className="truncate max-w-[200px] sm:max-w-none">
                    {copied ? "Tersalin" : email}
                  </span>
                </button>
              </div>

              <div className="pt-5 border-t border-[var(--border-main)] flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <a
                  href={t.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--text-main)] hover:text-[var(--brand-blue)] transition-colors"
                >
                  <TechLogo id="linkedin" className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="text-[var(--text-muted)]" />
                </a>

                <a
                  href={t.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--text-main)] hover:text-[var(--brand-blue)] transition-colors"
                >
                  <TechLogo id="github" className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="text-[var(--text-muted)]" />
                </a>

                <a
                  href={t.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--text-main)] hover:text-[var(--brand-blue)] transition-colors"
                >
                  <Globe size={14} className="text-[var(--brand-violet)]" />
                  <span>{t.contact.websiteLabel || "logicraft-id.com"}</span>
                  <ArrowUpRight size={12} className="text-[var(--text-muted)]" />
                </a>
              </div>
            </FadeIn>

            {/* Right Quick Message Card */}
            <FadeIn delay={0.08} variant="slideLeft" className="lg:col-span-5">
              <form
                onSubmit={handleQuickCompose}
                className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="border-b border-[var(--border-main)] pb-3">
                  <span className="text-sm font-bold text-[var(--text-main)]">
                    {t.contact.quickMsgTitle}
                  </span>
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={t.contact.quickMsgName}
                    className="w-full px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-main)] rounded-2xl text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
                  />
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.quickMsgSubject}
                    className="w-full px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-main)] rounded-2xl text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
                  />
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.quickMsgBody}
                    className="w-full px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-main)] rounded-2xl text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-blue)] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send size={15} />
                  <span>{t.contact.quickMsgSend}</span>
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
