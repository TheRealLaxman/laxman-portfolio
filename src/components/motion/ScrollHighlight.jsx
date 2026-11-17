import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../lib/useReducedMotion';

export function ScrollHighlight({ text, className = '', wordClassName = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const words = text.split(' ');

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reduced) return undefined;

    const ctx = gsap.context(() => {
      const spans = element.querySelectorAll('[data-word]');

      gsap.fromTo(
        spans,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: true,
          },
        }
      );
    }, element);

    return () => ctx.revert();
  }, [text, reduced]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-word
          className={`mr-[0.26em] inline-block ${wordClassName}`}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
