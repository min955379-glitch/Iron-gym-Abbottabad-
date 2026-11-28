import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { getActiveSectionId } from '../utils/ironGymLogic';
import { IronGymMonogram, WhatsAppIcon } from './BrandMarkAndIcons';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'zones', label: 'Zones' },
  { id: 'schedule', label: 'Timings' },
  { id: 'membership', label: 'Membership' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateActive = () => {
      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          topPx: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });
      setActiveId(getActiveSectionId(sections, 150));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    if (!mobileMenuOpen) return;

    const sheet = sheetRef.current;
    const focusables = sheet
      ? Array.from(sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
      : [];
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const scrollToTarget = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id === 'top') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 iron-header-glass border-b border-[var(--iron-line)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => scrollToTarget(e, 'top')}
          aria-label="Iron Gym Abbottabad home"
          title="Iron Gym Abbottabad"
          className="inline-flex items-center gap-3 min-h-12 pr-2 font-display text-2xl font-bold tracking-wide text-[#D4AF37] whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          <IronGymMonogram size="md" />
          <span>IRON GYM</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 lg:gap-2 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToTarget(e, item.id)}
                aria-current={active ? 'location' : undefined}
                className={`px-3 min-h-12 inline-flex items-center rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  active
                    ? 'text-[#D4AF37] bg-[#161820]'
                    : 'text-[#D4D4D8] hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={IRON_GYM_PROFILE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Iron Gym Abbottabad on WhatsApp"
            title="Message on WhatsApp"
            className="hidden lg:inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-lg border border-[#D4AF37]/50 bg-[#161820] text-sm font-semibold text-[#F4F4F5] hover:border-[#D4AF37] hover:bg-[#1C1F29] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-sheet"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            title={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#F4F4F5] hover:border-[#D4AF37] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-sheet"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--iron-line)] bg-[#0D0E12] px-4 py-4 space-y-2"
        >
          <nav aria-label="Mobile sections" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToTarget(e, item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`min-h-12 px-3.5 flex items-center text-base font-medium rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    active
                      ? 'bg-[#161820] text-[#D4AF37]'
                      : 'text-[#F4F4F5] hover:bg-[#161820] hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[var(--iron-line)] flex items-center gap-2.5">
            <a
              href={IRON_GYM_PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-12 px-4 inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#161820] text-sm font-semibold text-[#F4F4F5]"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>WhatsApp</span>
            </a>
            <a
              href={IRON_GYM_PROFILE.telHref}
              className="flex-1 min-h-12 px-4 inline-flex items-center justify-center rounded-lg bg-[#E11D48] hover:bg-[#BE123C] text-sm font-semibold text-white"
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
