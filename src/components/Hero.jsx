import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';
import { useScrollTo } from '../lib/scrollContext';
import { contact, projects } from '../data/portfolioData';
import { SplitReveal } from './motion/SplitReveal';
import { Magnetic } from './motion/Magnetic';
import { Parallax } from './motion/Parallax';
import { Counter } from './ui/Counter';

const stack = [
  { label: 'Frontend', value: 'React + Tailwind', tone: 'text-accent' },
  { label: 'Backend', value: 'ASP.NET Core', tone: 'text-accentSoft' },
  { label: 'Language', value: 'JavaScript + C#', tone: 'text-paper/70' },
  { label: 'Data', value: 'SQL + EF Core', tone: 'text-paper/70' },
  { label: 'Tools', value: 'Git + Postman', tone: 'text-acid/80' },
];

export function Hero({ ready }) {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const scrollTo = useScrollTo();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    gsap.set('.hero-intro', { autoAlpha: 0, y: 22 });
    gsap.set('.hero-card', { autoAlpha: 0, y: 36 });
    gsap.set('.hero-rule', { scaleX: 0 });

    return () => {
      gsap.set('.hero-intro, .hero-card', { clearProps: 'all' });
    };
  }, [reduced]);

  useLayoutEffect(() => {
    if (!ready || reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.hero-intro', {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.08,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.to('.hero-card', {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        delay: 0.55,
        ease: 'expo.out',
      });

      gsap.to('.hero-rule', {
        scaleX: 1,
        duration: 1.2,
        delay: 0.6,
        ease: 'expo.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [ready, reduced]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(243,241,234,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(243,241,234,0.7) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse at 50% 40%, black 10%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 40%, black 10%, transparent 72%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(110,168,255,0.09), transparent 62%)',
        }}
      />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-[18%] hidden lg:block"
          >
            <div className="relative flex h-[30rem] w-[30rem] items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/[0.06] animate-spin-slower" />
              <div className="absolute inset-12 rounded-full border border-dashed border-accent/15 animate-spin-slow" />
              <div className="absolute inset-24 rounded-full border border-white/[0.05]" />
              <span className="absolute left-1/2 top-0 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/25">
                27.7006° N
              </span>
              <span className="absolute bottom-1/2 right-0 translate-x-1/3 font-mono text-[9px] uppercase tracking-[0.3em] text-white/25">
                83.4484° E
              </span>
            </div>
          </div>

      <div className="shell relative flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12 lg:py-14">
          <div>
            <div className="hero-intro flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-soft" />
                Open to internships & junior roles
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
                Butwal, Nepal
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(3.4rem,12vw,10.5rem)] font-semibold uppercase leading-[0.82] tracking-[-0.055em] text-paper sm:mt-8">
              <SplitReveal
                as="span"
                play={ready}
                delay={0.15}
                stagger={0.11}
                className="block"
                lines={[
                  'Laxman',
                  <span key="last" className="text-outline">
                    Neupane
                  </span>,
                ]}
              />
            </h1>

            <div className="hero-intro mt-8 max-w-xl">
              <div className="hero-rule mb-7 h-px w-full origin-left bg-gradient-to-r from-white/25 to-transparent" />
              <p className="text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                B.Tech Ed IT student building with{' '}
                <span className="text-paper">React</span> and{' '}
                <span className="text-paper">ASP.NET Core</span> — turning what
                I learn into interfaces and APIs that actually work.
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
                Software Development Intern @ SolveeTech Solutions
              </p>
            </div>

            <div className="hero-intro mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={() => scrollTo('#projects', -88)}
                  className="group flex min-h-[48px] w-full items-center justify-center gap-4 bg-accent px-6 py-3.5 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-paper sm:w-auto"
                >
                  View selected work
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </Magnetic>

              <Magnetic strength={0.22}>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[48px] w-full items-center justify-center gap-3 border border-white/15 px-6 py-3.5 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65 transition-colors duration-300 hover:border-white/40 hover:text-paper sm:w-auto"
                >
                  GitHub
                  <span className="text-white/30 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </Magnetic>
            </div>

            <div className="hero-intro mt-12 flex flex-wrap gap-x-10 gap-y-6">
              {[
                { value: projects.length, suffix: '', label: 'Projects built' },
                { value: 10, suffix: '+', label: 'Technologies' },
                { value: null, label: 'Learning mode' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-2xl font-medium tabular text-paper">
                    {stat.value === null ? (
                      <span className="text-accent">∞</span>
                    ) : (
                      <Counter value={stat.value} suffix={stat.suffix} />
                    )}
                  </div>
                  <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-4">
            <Parallax speed={0.08} className="relative">
              <div className="hero-card relative border border-white/10 bg-ink-900/80 p-6 backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
                    Current stack
                  </span>
                  <div className="flex gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-accentSoft/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-acid/70" />
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {stack.map((item) => (
                    <div
                      key={item.label}
                      className="group flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30 transition-colors group-hover:text-white/50">
                        {item.label}
                      </span>
                      <span className={`text-right text-[12px] ${item.tone}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Currently interning @ SolveeTech
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/20">
                    <span>EST. 2026</span>
                    <span>KTM / NP</span>
                  </div>
                </div>
              </div>
            </Parallax>

            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 border border-accent/20"
            />
          </div>
        </div>

        <div className="hero-intro flex flex-wrap items-end justify-between gap-6 border-t border-white/10 py-6">
          <button
            type="button"
            onClick={() => scrollTo('#about', -88)}
            className="group flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.26em] text-white/35 transition-colors hover:text-paper"
          >
            <span className="relative h-9 w-5 border border-white/15">
              <span className="absolute left-1/2 top-1.5 h-2 w-px -translate-x-1/2 bg-accent/80 transition-transform duration-500 group-hover:translate-y-2" />
            </span>
            Scroll to explore
          </button>

          <div className="flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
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
            <a
              href={`mailto:${contact.email}`}
              className="hidden transition-colors hover:text-paper sm:inline"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
