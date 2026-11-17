import { contact } from '../data/portfolioData';
import { useScrollTo } from '../lib/scrollContext';
import { SplitReveal } from './motion/SplitReveal';

export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/30">
            Let&apos;s keep in touch
          </span>

          <button
            type="button"
            onClick={() => scrollTo('#top', 0)}
            className="group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-paper"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>

        <SplitReveal
          lines={[
            <span key="first">Laxman</span>,
            <span key="last" className="text-outline">
              Neupane
            </span>,
          ]}
          className="border-t border-white/10 py-8 font-display text-[clamp(3.4rem,13vw,11rem)] font-semibold uppercase leading-[0.82] tracking-[-0.055em] text-paper sm:py-10"
        />

        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
            © 2026 Laxman Neupane · Butwal, Nepal
          </p>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
            <span>Built with React · Locomotive · GSAP</span>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-paper"
            >
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-paper"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
