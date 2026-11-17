import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { useReducedMotion } from '../../lib/useReducedMotion';

export function SplitReveal({
  as: Tag = 'h2',
  text = '',
  lines: linesProp,
  className = '',
  lineClassName = '',
  delay = 0,
  duration = 1.1,
  stagger = 0.09,
  start = 'top 88%',
  play,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const lines = linesProp ?? String(text).split('\n');

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const inners = element.querySelectorAll('[data-split-inner]');
    if (!inners.length) return undefined;

    if (reduced) {
      gsap.set(inners, { clearProps: 'transform' });
      return undefined;
    }

    gsap.set(inners, {
      yPercent: 115,
      rotate: 1.5,
      transformOrigin: 'left top',
    });

    return () => {
      gsap.set(inners, { clearProps: 'transform' });
    };
  }, [reduced]);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reduced) return undefined;

    const inners = element.querySelectorAll('[data-split-inner]');
    if (!inners.length) return undefined;

    const animate = () =>
      gsap.to(inners, {
        yPercent: 0,
        rotate: 0,
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        overwrite: true,
      });

    if (play === undefined) {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: element,
          start,
          once: true,
          onEnter: animate,
        });
      }, element);

      return () => ctx.revert();
    }

    if (!play) return undefined;

    const tween = animate();
    return () => tween.kill();
  }, [play, reduced, delay, duration, stagger, start]);

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className={`split-line ${lineClassName}`}>
          <span data-split-inner className="split-line-inner">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
