import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';
import { skills } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { SplitReveal } from './motion/SplitReveal';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const categoryTone = {
  Frontend: 'text-accent',
  Backend: 'text-accentSoft',
  Database: 'text-[#ffb26e]',
  Tools: 'text-acid/80',
};

export function Skills() {
  const [active, setActive] = useState('All');
  const listRef = useRef(null);
  const reduced = useReducedMotion();

  const filtered =
    active === 'All' ? skills : skills.filter((skill) => skill.category === active);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || reduced) return undefined;

    const ctx = gsap.context(() => {
      const rows = list.querySelectorAll('.skill-row');
      const bars = list.querySelectorAll('.skill-bar');

      gsap.set(bars, { transformOrigin: 'left center', scaleX: 0 });

      gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.045,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: list,
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.to(bars, {
        scaleX: 1,
        duration: 1.1,
        stagger: 0.055,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: list,
          start: 'top 88%',
          once: true,
        },
      });
    }, list);

    return () => ctx.revert();
  }, [active, reduced]);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionHeading index="02" label="Skills" meta="Toolkit" />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitReveal
              lines={[
                'Tools I use',
                <span key="accent" className="text-white/40">
                  to ship.
                </span>,
              ]}
              className="font-display text-[clamp(2.4rem,5.2vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper"
            />

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
              A practical stack built through projects — frontend, APIs and the
              tools that keep the work moving.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  className={`border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    active === category
                      ? 'border-accent/60 bg-accent/10 text-accent'
                      : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white/60'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {filtered.length} capabilities / {categories.length - 1} categories
            </div>
          </div>

          <div ref={listRef}>
            {filtered.map((skill, index) => (
              <div
                key={skill.name}
                className="skill-row group border-t border-white/10 py-5 last:border-b"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="mt-1 w-6 shrink-0 font-mono text-[9px] tabular text-white/20">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-base font-medium text-paper transition-transform duration-500 group-hover:translate-x-1 sm:text-lg">
                        {skill.name}
                      </h3>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
                          categoryTone[skill.category] || 'text-white/40'
                        }`}
                      >
                        {skill.category}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-4">
                      <div className="h-px flex-1 bg-white/10">
                        <div
                          className="skill-bar h-px bg-gradient-to-r from-accent via-accentSoft to-accent/40"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono text-[11px] tabular text-white/30 transition-colors duration-300 group-hover:text-white/60">
                        {skill.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
