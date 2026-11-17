import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { gsap } from '../../lib/gsap';
import { useLocoScroll } from '../../lib/scrollContext';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { markWelcomeSeen } from '../../lib/welcome';

const GOLD = '#f6b53c';

function GreetingArt({ fallback, onImageError, className = '' }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-ink-950 ${className}`}>
      {fallback ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${GOLD}22, transparent 62%)`,
          }}
        >
          <span
            className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none"
            style={{ color: GOLD }}
          >
            नमस्ते
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
            Namaste
          </span>
        </div>
      ) : (
        <img
          src="/namaste.webp"
          alt="Illustration of a person offering a namaste greeting"
          width="1254"
          height="1254"
          fetchPriority="high"
          className="h-full w-full object-cover"
          onError={onImageError}
        />
      )}
    </div>
  );
}

export function WelcomeGate({ open, onOpenChange, onEnter }) {
  const rootRef = useRef(null);
  const artRef = useRef(null);
  const morphRef = useRef(null);
  const dockRef = useRef(null);
  const dockImageRef = useRef(null);
  const enterButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const closingRef = useRef(false);
  const [fallback, setFallback] = useState(false);
  const reduced = useReducedMotion();
  const loco = useLocoScroll();

  const closeGate = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    markWelcomeSeen();

    const finish = () => {
      closingRef.current = false;
      gsap.set(morphRef.current, { autoAlpha: 0 });
      onOpenChange(false);
      onEnter?.();
    };

    const root = rootRef.current;
    const content = root?.querySelector('.welcome-content');
    const backdrop = root?.querySelector('.welcome-backdrop');
    const decor = root?.querySelector('.welcome-decor');
    const art = artRef.current;
    const dockImage = dockImageRef.current;
    const morph = morphRef.current;

    if (reduced || !root || !art || !dockImage || !morph) {
      finish();
      return;
    }

    const source = art.getBoundingClientRect();
    const target = dockImage.getBoundingClientRect();

    gsap.set(morph, {
      autoAlpha: 1,
      left: source.left,
      top: source.top,
      width: source.width,
      height: source.height,
      borderRadius: 2,
    });

    const timeline = gsap.timeline({ onComplete: finish });

    timeline.to(
      content,
      { autoAlpha: 0, y: -18, duration: 0.38, ease: 'power2.in' },
      0
    );
    timeline.to(decor, { autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, 0);
    timeline.to(
      backdrop,
      { autoAlpha: 0, duration: 0.82, ease: 'power2.inOut' },
      0.05
    );
    timeline.to(
      morph,
      {
        left: target.left,
        top: target.top,
        width: target.width,
        height: target.height,
        duration: 0.86,
        ease: 'expo.inOut',
      },
      0.12
    );
  }, [onEnter, onOpenChange, reduced]);

  useLayoutEffect(() => {
    if (!open) return undefined;

    const root = rootRef.current;
    if (!root) return undefined;

    if (reduced) {
      gsap.set(root, { autoAlpha: 1 });
      return undefined;
    }

    const content = root.querySelector('.welcome-content');
    const panel = root.querySelector('.welcome-panel');
    const fades = root.querySelectorAll('.welcome-fade');

    const timeline = gsap.timeline();

    timeline.fromTo(
      root,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.28, ease: 'power2.out' }
    );
    timeline.fromTo(
      panel,
      { autoAlpha: 0, y: 28, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out' },
      0.06
    );
    timeline.fromTo(
      fades,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
      },
      0.25
    );
    timeline.to(content, { autoAlpha: 1, duration: 0.01 }, 0);

    return () => timeline.kill();
  }, [open, reduced]);

  useEffect(() => {
    if (!open) return undefined;

    const root = rootRef.current;
    if (!root) return undefined;

    previousFocusRef.current = document.activeElement;

    const getFocusable = () =>
      Array.from(
        root.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);

    const frame = window.requestAnimationFrame(() => {
      enterButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeGate();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown, true);

      const previous = previousFocusRef.current;
      if (previous instanceof HTMLElement && previous.isConnected) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [open, closeGate]);

  useEffect(() => {
    const html = document.documentElement;

    if (open) {
      html.classList.add('welcome-open');
      loco?.stop();
    } else {
      html.classList.remove('welcome-open');
      loco?.start();
    }

    return () => {
      html.classList.remove('welcome-open');
    };
  }, [open, loco]);

  return (
    <>
      {open ? (
        <div
          ref={rootRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          aria-describedby="welcome-description"
          className="fixed inset-0 z-[120] overflow-y-auto overscroll-contain"
        >
          <div
            className="welcome-backdrop absolute inset-0 bg-ink-950"
            onClick={closeGate}
            aria-hidden="true"
          />

          <div
            className="welcome-decor pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full blur-3xl"
              style={{ background: `${GOLD}14` }}
            />
            <div
              className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full blur-3xl"
              style={{ background: 'rgba(110,168,255,0.1)' }}
            />
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(243,241,234,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(243,241,234,0.8) 1px, transparent 1px)',
                backgroundSize: '68px 68px',
                maskImage:
                  'radial-gradient(ellipse at 50% 45%, black 10%, transparent 72%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse at 50% 45%, black 10%, transparent 72%)',
              }}
            />
          </div>

          <div className="welcome-content relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-12">
            <div className="welcome-fade flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-white/15 font-mono text-[10px] font-medium text-paper">
                  LN
                </span>
                <span className="hidden flex-col leading-none sm:flex">
                  <span className="text-[13px] font-medium tracking-tight text-paper">
                    Laxman Neupane
                  </span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
                    Portfolio / 2026
                  </span>
                </span>
              </div>

              <span className="order-3 w-full text-center font-mono text-[8px] uppercase tracking-[0.28em] text-white/30 sm:order-none sm:w-auto sm:text-left">
                Namaste / नमस्ते
              </span>

              <button
                type="button"
                onClick={closeGate}
                aria-label="Close welcome and enter portfolio"
                data-cursor-label="Close"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 text-white/55 transition-colors duration-300 hover:border-accent/60 hover:text-accent sm:h-9 sm:w-9"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1L12 12M12 1L1 12"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center py-5 sm:py-8 lg:py-10">
              <div className="welcome-panel grid w-full max-w-4xl overflow-hidden border border-white/12 bg-ink-900/80 shadow-2xl shadow-black/40 backdrop-blur-xl md:grid-cols-[0.85fr_1.15fr]">
                <div className="relative flex items-center justify-center border-b border-white/10 p-4 sm:p-6 md:border-b-0 md:border-r">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${GOLD}18, transparent 66%)`,
                    }}
                    aria-hidden="true"
                  />

                  <div
                    ref={artRef}
                    className="relative aspect-square w-full max-w-[12rem] overflow-hidden border border-white/15 shadow-2xl shadow-black/50 sm:max-w-[14rem] md:max-w-[16rem] lg:max-w-[17rem]"
                  >
                    <GreetingArt
                      fallback={fallback}
                      onImageError={() => setFallback(true)}
                    />

                    <div
                      className="pointer-events-none absolute inset-2 border border-white/10 sm:inset-3"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute bottom-1.5 left-1.5 bg-ink-950/75 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.18em] text-white/55 backdrop-blur-sm sm:bottom-2 sm:left-2 sm:px-2 sm:py-1 sm:text-[8px] sm:tracking-[0.2em]"
                      aria-hidden="true"
                    >
                      BTL / NP
                    </span>
                  </div>
                </div>

                <div className="welcome-fade flex flex-col justify-center p-5 sm:p-7 lg:p-10">
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: GOLD }}
                    />
                    A note before you scroll
                  </div>

                  <h1
                    id="welcome-title"
                    className="mt-4 font-display text-[clamp(2.1rem,7vw,4.2rem)] font-medium leading-[0.92] tracking-[-0.045em] text-paper sm:mt-5"
                  >
                    Namaste.
                    <br />
                    <span className="font-serif italic text-accent">
                      I&apos;m Laxman.
                    </span>
                  </h1>

                  <p
                    id="welcome-description"
                    className="mt-4 max-w-md text-sm leading-6 text-white/55 sm:mt-5 sm:leading-7"
                  >
                    Welcome to my corner of the internet. I build thoughtful
                    interfaces and APIs from Butwal — currently learning,
                    shipping and documenting the process.
                  </p>

                  <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:items-center">
                    <button
                      ref={enterButtonRef}
                      type="button"
                      onClick={closeGate}
                      data-cursor-label="Enter"
                      className="group flex min-h-[48px] w-full items-center justify-between gap-6 bg-accent px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-paper sm:w-auto"
                    >
                      Enter portfolio
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </button>

                    <span className="text-center font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:text-left">
                      Esc to skip
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="welcome-fade flex flex-wrap items-center justify-between gap-2 border-t border-white/10 py-3 font-mono text-[8px] uppercase tracking-[0.18em] text-white/25 sm:py-4 sm:text-[9px] sm:tracking-[0.22em]">
              <span>27.7006° N / 83.4484° E</span>
              <span className="hidden sm:block">React · ASP.NET · GSAP</span>
              <span>Scroll to explore</span>
            </div>
          </div>

          <div
            ref={morphRef}
            className="pointer-events-none fixed left-0 top-0 z-20 overflow-hidden border border-white/20 opacity-0"
            aria-hidden="true"
          >
            <GreetingArt
              fallback={fallback}
              onImageError={() => setFallback(true)}
            />
          </div>
        </div>
      ) : null}

      <button
        ref={dockRef}
        type="button"
        onClick={() => onOpenChange(true)}
        aria-label="Open the Namaste welcome message"
        aria-hidden={open ? 'true' : undefined}
        tabIndex={open ? -1 : 0}
        data-cursor-label="Namaste"
        className={`group fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-[max(0.875rem,env(safe-area-inset-right))] z-[35] flex min-h-[48px] items-center gap-2 border border-white/15 bg-ink-900/90 p-1 pr-3 text-left shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-500 ease-editorial hover:border-accent/50 sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] sm:gap-3 sm:p-1.5 sm:pr-4 ${
          open
            ? 'pointer-events-none translate-y-3 opacity-0'
            : 'pointer-events-auto translate-y-0 opacity-100'
        }`}
      >
        <span
          ref={dockImageRef}
          className="relative block h-10 w-10 shrink-0 overflow-hidden border border-white/15 bg-ink-950 sm:h-12 sm:w-12"
        >
          <GreetingArt
            fallback={fallback}
            onImageError={() => setFallback(true)}
          />
        </span>

        <span className="hidden flex-col leading-none sm:flex">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">
            Say hello again
          </span>
          <span className="mt-1.5 font-display text-[15px] font-medium tracking-tight text-paper">
            Namaste
          </span>
        </span>

        <span className="ml-1 flex h-6 w-6 items-center justify-center border border-white/10 font-mono text-[10px] text-white/35 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
          +
        </span>
      </button>
    </>
  );
}
