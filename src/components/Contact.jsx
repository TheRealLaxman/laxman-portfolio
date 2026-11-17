import { useEffect, useRef, useState } from 'react';
import { contact } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { SplitReveal } from './motion/SplitReveal';
import { Reveal } from './motion/Reveal';
import { Magnetic } from './motion/Magnetic';

const socials = [
  { label: 'GitHub', href: contact.github, note: 'Code & experiments' },
  { label: 'LinkedIn', href: contact.linkedin, note: 'Work & updates' },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const timeoutRef = useRef(0);

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kathmandu',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(110,168,255,0.07), transparent 65%)',
        }}
      />

      <div className="shell relative">
        <SectionHeading index="05" label="Contact" meta="Say hello" />

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <SplitReveal
              lines={[
                "Let's build",
                'something',
                <span key="accent" className="font-serif italic text-accent">
                  worth using.
                </span>,
              ]}
              className="font-display text-[clamp(2.8rem,7.2vw,6.6rem)] font-medium leading-[0.9] tracking-[-0.045em] text-paper"
            />

            <Reveal delay={0.15} className="mt-8 max-w-md">
              <p className="text-sm leading-7 text-white/45">
                Open to collaboration, internship opportunities and honest
                conversations with other developers. If you&apos;re building
                something interesting, reach out.
              </p>
            </Reveal>
          </div>

          <div className="lg:pb-1">
            <Reveal className="border-t border-white/10">
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
                  Email
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor-label={copied ? 'Copied' : 'Copy'}
                  className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent/80 transition-colors hover:text-accent"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <a
                href={`mailto:${contact.email}`}
                className="block break-all border-b border-white/10 py-5 font-display text-[clamp(1.15rem,2.4vw,1.7rem)] font-medium leading-tight tracking-[-0.02em] text-paper transition-colors duration-300 hover:text-accent"
              >
                {contact.email}
              </a>
            </Reveal>

            <div className="mt-8 space-y-0">
              {socials.map((social, index) => (
                <Reveal key={social.label} delay={0.1 + index * 0.05}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-white/10 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[9px] text-white/20">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium text-paper transition-transform duration-300 group-hover:translate-x-1">
                        {social.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-white/25 sm:inline">
                        {social.note}
                      </span>
                      <span className="text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                        ↗
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-soft" />
                Available for opportunities
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 tabular">
                BTL {time}
              </span>
            </Reveal>

            <Magnetic strength={0.16} className="mt-6 w-full">
              <a
                href={`mailto:${contact.email}`}
                className="flex w-full items-center justify-between bg-accent px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-paper"
              >
                Start a conversation
                <span>→</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
