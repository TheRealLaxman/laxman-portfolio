import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../lib/useReducedMotion';

export function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [label, setLabel] = useState('');
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return undefined;

    document.body.classList.add('custom-cursor');

    gsap.set([dot, ring, labelEl], { xPercent: -50, yPercent: -50 });
    gsap.set([dot, ring, labelEl], { autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3.out' });
    const labelX = gsap.quickTo(labelEl, 'x', { duration: 0.45, ease: 'power3.out' });
    const labelY = gsap.quickTo(labelEl, 'y', { duration: 0.45, ease: 'power3.out' });

    let visible = false;

    const onMove = (event) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      }

      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      labelX(event.clientX);
      labelY(event.clientY);
    };

    const onOver = (event) => {
      const target = event.target.closest('a, button, [data-cursor]');
      if (!target || target.contains(event.relatedTarget)) return;

      const customLabel = target.getAttribute('data-cursor-label') || '';
      setLabel(customLabel);
      gsap.to(ring, {
        scale: customLabel ? 2.8 : 1.7,
        borderColor: customLabel ? 'rgba(110,168,255,0.9)' : 'rgba(243,241,234,0.8)',
        duration: 0.35,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: customLabel ? 0 : 0.4, duration: 0.3 });
      gsap.to(labelEl, { autoAlpha: customLabel ? 1 : 0, duration: 0.3 });
    };

    const onOut = (event) => {
      const target = event.target.closest('a, button, [data-cursor]');
      if (!target || target.contains(event.relatedTarget)) return;

      setLabel('');
      gsap.to(ring, {
        scale: 1,
        borderColor: 'rgba(243,241,234,0.38)',
        duration: 0.35,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: 1, duration: 0.3 });
      gsap.to(labelEl, { autoAlpha: 0, duration: 0.2 });
    };

    const onLeaveWindow = () => {
      visible = false;
      gsap.to([dot, ring, labelEl], { autoAlpha: 0, duration: 0.2 });
    };

    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.2 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.25 });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerout', onOut, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.body.classList.remove('custom-cursor');
    };
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border border-paper/40 mix-blend-difference"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-paper mix-blend-difference"
      />
      <div
        ref={labelRef}
        className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
      >
        {label}
      </div>
    </div>
  );
}
