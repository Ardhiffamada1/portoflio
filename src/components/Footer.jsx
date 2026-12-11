export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-[var(--border-main)] text-xs text-[var(--text-muted)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-main)]">
            Ardhiffa Mada Perdana
          </span>
          <span>· © {currentYear}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
          <a
            href="https://logicraft-id.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--brand-sage)] transition-colors"
          >
            logicraft-id.com
          </a>
          <a
            href="https://github.com/Ardhiffamada1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--brand-sage)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ardhiffa-mada-perdana"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--brand-sage)] transition-colors"
          >
            LinkedIn
          </a>
          <span>Semarang, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
