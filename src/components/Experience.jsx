import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';
import { education, experience } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { SplitReveal } from './motion/SplitReveal';
import { Reveal } from './motion/Reveal';

function buildTimeline() {
  const internship = experience[0];

  return [
    {
      period: '2025 – Sep 2026',
      location: 'Butwal, Nepal',
      title: internship.company,
      subtitle: internship.role,
      points: internship.points,
      accent: 'bg-accent',
    },
    {
      period: 'Ongoing',
      location: 'Butwal, Nepal',
      title: 'Kathmandu University Extension',
      subtitle: education.degree,
      points: [
        `Currently pursuing — ${education.institution}`,
        'Balancing academic foundations with real project work',
      ],
      accent: 'bg-accentSoft',
    },
    {
      period: 'Next',
      location: 'Open to opportunities',
      title: 'The next team',
      subtitle: 'Junior full-stack developer',
      points: [
        'Looking for a team where I can contribute to real products',
        'Ready to learn from senior engineers and ship alongside them',
      ],
      accent: 'bg-acid',
    },
  ];
}

export function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const reduced = useReducedMotion();
  const timeline = buildTimeline();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-white/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionHeading index="03" label="Experience" meta="Timeline" />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitReveal
              lines={[
                'Where I am',
                <span key="accent" className="text-white/40">
                  growing.
                </span>,
              ]}
              className="font-display text-[clamp(2.4rem,5.2vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper"
            />

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
              A short timeline, honestly told. One internship, a degree in
              progress, and room for whatever comes next.
            </p>

            <div className="mt-10 inline-flex items-center gap-3 border border-white/10 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-soft" />
              Available for the next step
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
            <div
              ref={lineRef}
              className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-accent via-accentSoft to-acid"
            />

            <div className="space-y-14">
              {timeline.map((entry, index) => (
                <Reveal
                  key={entry.title}
                  delay={index * 0.05}
                  className="relative pl-8 sm:pl-12"
                >
                  <span
                    className={`absolute left-[-3.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink-950 ${entry.accent}`}
                  />

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                    <span className="text-accent/80">{entry.period}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span>{entry.location}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-paper sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                    {entry.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {entry.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-white/45"
                      >
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-white/25" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
