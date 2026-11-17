import { useCallback, useEffect, useRef, useState } from 'react';
import { Home } from './pages/Home';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WelcomeGate } from './components/ui/WelcomeGate';
import { Cursor } from './components/ui/Cursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { useLocoScroll } from './lib/scrollContext';
import { ScrollTrigger } from './lib/gsap';
import { hasSeenWelcome } from './lib/welcome';

export default function App() {
  const [seenWelcome] = useState(hasSeenWelcome);
  const [entered, setEntered] = useState(seenWelcome);
  const [welcomeOpen, setWelcomeOpen] = useState(!seenWelcome);
  const backgroundRef = useRef(null);
  const hasEnteredRef = useRef(seenWelcome);
  const loco = useLocoScroll();

  const handleEnter = useCallback(() => {
    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true;
      window.requestAnimationFrame(() => {
        document.getElementById('main')?.focus({ preventScroll: true });
      });
    }

    setEntered(true);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return;

    if (welcomeOpen) background.setAttribute('inert', '');
    else background.removeAttribute('inert');
  }, [welcomeOpen]);

  useEffect(() => {
    if (!loco) return undefined;

    if (!entered) {
      loco.stop();
      return undefined;
    }

    loco.start();

    if (!window.location.hash && window.scrollY > 0) {
      loco.scrollTo(0, { immediate: true, force: true });
    }

    const timeout = window.setTimeout(() => {
      loco.resize();
      ScrollTrigger.refresh();
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [loco, entered]);

  return (
    <>
      <Cursor />

      <div
        ref={backgroundRef}
        data-welcome-background
        aria-hidden={welcomeOpen ? 'true' : undefined}
      >
        <a
          href="#main"
          className="fixed left-4 top-4 z-[110] -translate-y-24 bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-950 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main" tabIndex={-1} className="outline-none">
          <Home ready={entered} />
        </main>

        <Footer />
      </div>

      <WelcomeGate
        open={welcomeOpen}
        onOpenChange={setWelcomeOpen}
        onEnter={handleEnter}
      />
    </>
  );
}
