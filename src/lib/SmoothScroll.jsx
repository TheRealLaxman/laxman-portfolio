import { useEffect, useRef, useState } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import { gsap, ScrollTrigger } from './gsap';
import { SmoothScrollContext } from './scrollContext';

export function SmoothScrollProvider({ children }) {
  const [loco, setLoco] = useState(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    if (instanceRef.current) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const instance = new LocomotiveScroll({
      lenisOptions: {
        lerp: reduced ? 1 : 0.09,
        smoothWheel: !reduced,
        smoothTouch: false,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
      },
      scrollCallback: () => ScrollTrigger.update(),
      initCustomTicker: (render) => gsap.ticker.add(render),
      destroyCustomTicker: (render) => gsap.ticker.remove(render),
    });

    gsap.ticker.lagSmoothing(0);

    let destroyed = false;

    instanceRef.current = instance;
    setLoco(instance);
    document.documentElement.classList.add('has-js');

    const refresh = () => {
      if (destroyed) return;
      instance.resize();
      ScrollTrigger.refresh();
    };

    const onLoad = () => refresh();

    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(refresh).catch(() => {});

    ScrollTrigger.refresh();

    return () => {
      destroyed = true;
      window.removeEventListener('load', onLoad);
      document.documentElement.classList.remove('has-js');
      instance.destroy();
      instanceRef.current = null;
      setLoco(null);
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={loco}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
