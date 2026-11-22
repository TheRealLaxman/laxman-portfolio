import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';
import { projects } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { SplitReveal } from './motion/SplitReveal';
import { ProjectVisual } from './ui/ProjectVisual';

function ProjectCard({ project, index, horizontal }) {
  const primaryUrl = project.live || project.github;
  const linkLabel = project.live ? 'Visit live site' : 'View on GitHub';
  const linkAria = project.live
    ? `Open ${project.title} live site`
    : `View ${project.title} on GitHub`;

  return (
    <article
      className={`group relative flex w-full shrink-0 flex-col overflow-hidden border border-white/10 bg-ink-900 ${
        horizontal ? 'lg:w-[min(68vw,560px)] xl:w-[600px]' : ''
      }`}
    >
      <div className="relative h-[clamp(13rem,28vh,19rem)] shrink-0 overflow-hidden border-b border-white/10">
        <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
          <ProjectVisual
            variant={project.visual}
            accent={project.accent}
            label={project.visualLabel}
            tag={project.visualTag}
          />
        </div>

        <div className="absolute left-5 top-5 border border-white/10 bg-ink-950/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/50 backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </div>

        <div className="absolute right-5 top-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em]">
          {project.live ? (
            <span className="flex items-center gap-1.5 text-white/55">
              <span className="h-1 w-1 rounded-full bg-acid animate-pulse-soft" />
              Live
            </span>
          ) : null}
          <span className="text-white/40">{project.year}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="max-w-[85%] font-display text-xl font-medium leading-tight tracking-[-0.02em] text-paper transition-colors duration-300 group-hover:text-accent sm:text-2xl">
            {project.title}
          </h3>

          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="Open"
              aria-label={linkAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-sm text-white/40 transition-all duration-300 hover:border-accent/50 hover:text-accent"
            >
              ↗
            </a>
          ) : null}
        </div>

        <p className="mt-3 text-[13px] leading-6 text-white/45">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {project.tech.map((item) => (
            <span
              key={item}
              className="border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-white/40"
            >
              {item}
            </span>
          ))}
        </div>

        {primaryUrl ? (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={linkAria}
            className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 hover:text-paper"
          >
            {linkLabel}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

function GitHubPanel({ horizontal }) {
  return (
    <div
      className={`flex w-full shrink-0 flex-col justify-between border border-white/10 bg-white/[0.02] p-7 sm:p-8 ${
        horizontal ? 'lg:w-[340px] xl:w-[380px]' : ''
      }`}
    >
      <div>
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/30">
          More work
        </span>

        <h3 className="mt-5 font-display text-3xl font-medium leading-[1.02] tracking-[-0.03em] text-paper sm:text-4xl">
          There&apos;s more
          <br />
          <span className="font-serif italic text-accent">on GitHub.</span>
        </h3>

        <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
          Practice builds, experiments and whatever I&apos;m learning next —
          pushed in public.
        </p>
      </div>

      <div className="mt-10">
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
          <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-soft" />
          Last commit: recently
        </div>

        <a
          href="https://github.com/TheRealLaxman"
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex items-center justify-between border border-white/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
        >
          Open GitHub
          <span>↗</span>
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const horizontal = !reduced;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reduced) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const distance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => tween.kill();
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative overflow-hidden border-t border-white/10 py-24 sm:py-32 ${
        horizontal
          ? 'lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0'
          : ''
      }`}
    >
      <div className="shell">
        <SectionHeading index="04" label="Projects" meta="Selected work" />

        <div className="mt-6 flex flex-wrap items-end justify-between gap-5 lg:mt-8">
          <SplitReveal
            lines={[
              <span key="title">
                Selected{' '}
                <span className="font-serif italic text-accent">work.</span>
              </span>,
            ]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-none tracking-[-0.04em] text-paper"
          />

          <a
            href="https://github.com/TheRealLaxman"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 pb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 hover:text-paper"
          >
            All on GitHub
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className={`mt-9 lg:mt-10 ${horizontal ? 'overflow-hidden' : ''}`}>
        <div
          ref={trackRef}
          className={`track-shell flex flex-col gap-5 ${
            horizontal
              ? 'lg:w-max lg:flex-row lg:items-stretch lg:gap-6'
              : 'lg:grid lg:grid-cols-2 lg:gap-6'
          }`}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              horizontal={horizontal}
            />
          ))}
          <GitHubPanel horizontal={horizontal} />
        </div>
      </div>

      {horizontal ? (
        <div className="shell hidden lg:block">
          <div className="mt-8 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-white/20">
            <span>Scroll to move through the work</span>
            <span>
              {String(projects.length).padStart(2, '0')} projects / 01 archive
            </span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
