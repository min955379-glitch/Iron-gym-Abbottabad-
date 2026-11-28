import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { shouldShowScrollToTop } from '../utils/ironGymLogic';

interface ScrollToTopButtonProps {
  heroSectionId?: string;
}

export function ScrollToTopButton({ heroSectionId = 'top' }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const heroEl = document.getElementById(heroSectionId);
      if (!heroEl) {
        setVisible(window.scrollY > 560);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setVisible(shouldShowScrollToTop(rect.bottom, 64));
    };

    updateVisibility();

    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [heroSectionId]);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 w-12 h-12 inline-flex items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm text-[var(--accent-gold)] shadow-lg shadow-black/25 hover:bg-[var(--accent-crimson)] hover:border-[var(--accent-crimson)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] transition-[opacity,transform,background-color,border-color,color] duration-200 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto cursor-pointer'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
