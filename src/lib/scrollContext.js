import { createContext, useCallback, useContext } from 'react';

export const SmoothScrollContext = createContext(null);

export function useLocoScroll() {
  return useContext(SmoothScrollContext);
}

export function useScrollTo() {
  const loco = useLocoScroll();

  return useCallback(
    (target, offset = -80) => {
      if (loco) {
        loco.scrollTo(target, { offset, duration: 1.15 });
        return;
      }

      const element =
        typeof target === 'string' ? document.querySelector(target) : target;
      element?.scrollIntoView({ behavior: 'smooth' });
    },
    [loco]
  );
}
