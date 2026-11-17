import { education } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { SplitReveal } from './motion/SplitReveal';
import { Reveal } from './motion/Reveal';
import { ScrollHighlight } from './motion/ScrollHighlight';

const values = [
  {
    title: 'Fast learner',
    copy: 'Picks up new tools and patterns quickly, then puts them to work.',
  },
  {
    title: 'Detail-oriented',
    copy: 'Clean, readable code and interfaces with no rough edges.',
  },
  {
    title: 'Builder mindset',
    copy: 'Projects over theory — shipping is how the learning sticks.',
  },
  {
    title: 'Collaborative',
    copy: 'Comfortable in teams, reviews, and asking better questions.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 lg:py-40">
      <div className="shell relative">
        <SectionHeading index="01" label="About" meta="Background & intent" />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SplitReveal
              lines={[
                'A developer in the',
                'making, with a bias',
                <span key="accent">
                  for{' '}
                  <span className="font-serif italic text-accent">shipping.</span>
                </span>,
              ]}
              className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper"
            />

            <Reveal
              delay={0.15}
              className="mt-10 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30"
            >
              <span className="h-px w-10 bg-white/20" />
              B.Tech Ed IT · 2023 — Present
            </Reveal>
          </div>

          <div className="lg:pt-2">
            <ScrollHighlight
              text="I'm a B.Tech Ed IT student at Kathmandu University Extension (Radiant College), focused on full-stack development. Right now I'm gaining hands-on experience as a Software Development Intern at SolveeTech Solutions, working through real frontend and backend challenges."
              className="text-lg leading-8 text-paper/80 sm:text-xl sm:leading-9"
            />

            <Reveal delay={0.1} className="mt-8">
              <p className="max-w-xl text-sm leading-7 text-white/45">
                My goal is to become a well-rounded developer who can build
                scalable, clean and considered software — one honest project at
                a time.
              </p>
            </Reveal>

            <Reveal
              delay={0.15}
              className="mt-10 border-l border-accent/40 bg-white/[0.02] p-6"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
                Education
              </div>
              <div className="mt-3 text-sm font-medium leading-6 text-paper">
                {education.degree}
              </div>
              <div className="mt-1 text-sm text-white/45">
                {education.institution}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                <span>{education.location}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span className="flex items-center gap-2 text-acid/80">
                  <span className="h-1 w-1 rounded-full bg-acid" />
                  {education.status}
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 0.06}
              className="group border-b border-white/10 px-0 py-6 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-7 lg:first:pl-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/20">
                  0{index + 1}
                </span>
                <span className="h-px w-6 bg-white/10 transition-all duration-500 group-hover:w-10 group-hover:bg-accent/70" />
              </div>
              <h3 className="mt-5 text-sm font-medium text-paper">
                {value.title}
              </h3>
              <p className="mt-2 max-w-[16rem] text-xs leading-6 text-white/40">
                {value.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
