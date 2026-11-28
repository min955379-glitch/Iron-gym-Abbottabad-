import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { shouldShowScrollToTop } from '../utils/ironGymLogic';

interface ScrollToTopButtonProps {
  heroSectionId?: string;
}

export function ScrollToTopButton({ heroSectionId = 'hero' }: ScrollToTopButtonProps) {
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

  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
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
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 h-12 px-4 inline-flex items-center gap-2 rounded-xl border border-[var(--iron-line)] iron-glass text-xs font-semibold text-[#F4F4F5] shadow-lg shadow-black/40 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] transition-[opacity,transform,border-color,color] duration-200 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto cursor-pointer'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4 arrow-bob shrink-0" aria-hidden="true" />
      <span>Back to top</span>
    </button>
  );
}
