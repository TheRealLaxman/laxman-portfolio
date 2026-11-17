import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../lib/useReducedMotion';

export function Counter({ value, suffix = '', duration = 1.6, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reduced) return undefined;

    const state = { current: 0 };

    const ctx = gsap.context(() => {
      gsap.to(state, {
        current: value,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          element.textContent = `${Math.round(state.current)}${suffix}`;
        },
        scrollTrigger: {
          trigger: element,
          start: 'top 92%',
          once: true,
        },
      });
    }, element);

    return () => ctx.revert();
  }, [value, suffix, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
