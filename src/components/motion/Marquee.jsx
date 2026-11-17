import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../lib/useReducedMotion';

function MarqueeGroup({ items, accent, textClassName }) {
  return (
    <div className={`marquee-group flex shrink-0 items-center ${textClassName}`}>
      {[...items, ...items, ...items].map((item, index) => (
        <span key={`${item}-${index}`} className="flex shrink-0 items-center">
          <span className="px-5 sm:px-8">{item}</span>
          <span
            aria-hidden="true"
            className="text-[0.55em]"
            style={{ color: accent }}
          >
            {index % 3 === 0 ? '✳' : index % 3 === 1 ? '◆' : '●'}
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee({
  items,
  duration = 26,
  reverse = false,
  accent = '#6ea8ff',
  className = '',
  textClassName = 'font-display text-3xl font-medium uppercase leading-none tracking-[-0.02em] text-white/65 sm:text-5xl',
}) {
  const trackRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return undefined;

    const tween = reverse
      ? gsap.fromTo(
          track,
          { xPercent: -50 },
          { xPercent: 0, duration, repeat: -1, ease: 'none' }
        )
      : gsap.to(track, {
          xPercent: -50,
          duration,
          repeat: -1,
          ease: 'none',
        });

    let lastScroll = window.scrollY;
    let resetId;

    const onScroll = () => {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;

      const boost = gsap.utils.clamp(
        0.8,
        4.5,
        1 + Math.abs(delta) * 0.045
      );

      gsap.to(tween, { timeScale: boost, duration: 0.2, overwrite: true });

      window.clearTimeout(resetId);
      resetId = window.setTimeout(() => {
        gsap.to(tween, { timeScale: 1, duration: 0.9, overwrite: true });
      }, 140);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(resetId);
      tween.kill();
    };
  }, [duration, reverse, reduced]);

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-white/10 py-5 sm:py-7 ${className}`}
      aria-hidden="true"
    >
      <div ref={trackRef} className="marquee-track flex w-max items-center">
        <MarqueeGroup
          items={items}
          accent={accent}
          textClassName={textClassName}
        />
        <MarqueeGroup
          items={items}
          accent={accent}
          textClassName={textClassName}
        />
      </div>
    </div>
  );
}
