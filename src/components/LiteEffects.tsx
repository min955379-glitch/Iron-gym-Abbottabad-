import { useEffect, useRef, useState } from 'react';
import { isLiteModeEnvironment } from '../utils/ironGymLogic';

export function useLiteMode(): boolean {
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const evaluate = () => {
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarse =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches;
      const canHover =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(hover: hover)').matches;

      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
        deviceMemory?: number;
      };

      const isLite = isLiteModeEnvironment({
        prefersReducedMotion: reduced,
        coarsePointer: coarse,
        canHover,
        saveData: Boolean(nav.connection?.saveData),
        deviceMemory: nav.deviceMemory,
        effectiveType: nav.connection?.effectiveType,
      });
      setLite(isLite);
      document.documentElement.setAttribute('data-lite', isLite ? 'true' : 'false');
    };

    evaluate();
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqHover = window.matchMedia('(hover: hover)');
    mqMotion.addEventListener?.('change', evaluate);
    mqHover.addEventListener?.('change', evaluate);

    return () => {
      mqMotion.removeEventListener?.('change', evaluate);
      mqHover.removeEventListener?.('change', evaluate);
    };
  }, []);

  return lite;
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const update = () => {
      const el = barRef.current;
      if (!el) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#D4AF37] via-[#E11D48] to-[#D4AF37]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
