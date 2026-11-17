import { useEffect, useRef, useState } from 'react';
import { useLocoScroll, useScrollTo } from '../lib/scrollContext';
import { contact } from '../data/portfolioData';

const links = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('top');
  const lastScroll = useRef(0);
  const navLock = useRef(false);
  const navTimeout = useRef(0);
  const loco = useLocoScroll();
  const scrollTo = useScrollTo();

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);

      if (!navLock.current) {
        setHidden(current > 160 && current > lastScroll.current);
      }

      if (current < 200) setActive('top');
      lastScroll.current = current;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(navTimeout.current);
    };
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!loco) return undefined;

    if (menuOpen) loco.stop();
    else loco.start();

    return () => {
      loco.start();
    };
  }, [menuOpen, loco]);

  const handleNav = (id) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    setHidden(false);
    setActive(id);

    navLock.current = true;
    window.clearTimeout(navTimeout.current);
    navTimeout.current = window.setTimeout(() => {
      navLock.current = false;
      lastScroll.current = window.scrollY;
    }, 1500);

    loco?.start();
    scrollTo(`#${id}`, -88);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-editorial ${
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className={`transition-all duration-500 ${
            scrolled || menuOpen
              ? 'border-b border-white/10 bg-ink-950/75 backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent'
          }`}
        >
          <div className="shell flex h-[72px] items-center justify-between gap-6">
            <a
              href="#top"
              onClick={handleNav('top')}
              className="group flex items-center gap-3"
              aria-label="Laxman Neupane — back to top"
            >
              <span className="flex h-9 w-9 items-center justify-center border border-white/15 font-mono text-[10px] font-medium text-paper transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                LN
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="text-[13px] font-medium tracking-tight text-paper">
                  Laxman Neupane
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
                  Developer
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNav(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`group relative font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    active === link.id
                      ? 'text-paper'
                      : 'text-white/40 hover:text-paper'
                  }`}
                >
                  <span
                    className={`mr-2 inline-block h-1 w-1 rounded-full align-middle transition-all duration-300 ${
                      active === link.id
                        ? 'bg-accent'
                        : 'bg-white/20 group-hover:bg-accent/70'
                    }`}
                  />
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="hidden items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:border-accent/50 hover:text-accent md:flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-soft" />
                Available
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-white/15 md:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                <span
                  className={`block h-px w-4 bg-paper transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[3px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-px w-4 bg-paper transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[3px] -rotate-45' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-ink-950/98 backdrop-blur-xl transition-all duration-500 ease-editorial md:hidden ${
          menuOpen
            ? 'visible pointer-events-auto opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-[100svh] flex-col justify-between overflow-y-auto px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 sm:px-6 sm:pt-28">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleNav(link.id)}
                className="group flex items-baseline justify-between border-b border-white/10 py-4"
              >
                <span
                  className="font-display text-[clamp(2rem,10vw,3.6rem)] font-medium leading-none tracking-[-0.03em] text-paper transition-transform duration-500 group-hover:translate-x-1"
                  style={{
                    transitionDelay: menuOpen ? `${index * 40}ms` : '0ms',
                  }}
                >
                  {link.label}
                </span>
                <span className="font-mono text-[10px] text-white/30">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-5">
            <a
              href={`mailto:${contact.email}`}
              className="block font-mono text-xs text-white/60 transition-colors hover:text-accent"
            >
              {contact.email}
            </a>
            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                Available for work
              </span>
              <div className="flex gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                <a href={contact.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
