import { useState } from 'react';
import { Dumbbell, Menu, Moon, Sun, X } from 'lucide-react';
import type { IronGymTheme } from '../types/ironGym';

interface NavbarProps {
  theme: IronGymTheme;
  onToggleTheme: () => void;
  onBookVisitClick: () => void;
}

export function Navbar({ theme, onToggleTheme, onBookVisitClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLight = theme === 'light-energy';

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const toggleButtonLabel = isLight ? 'Switch to Dark Iron theme' : 'Switch to Light Energy theme';

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-sm border-b border-[var(--border-hairline)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-wide text-[var(--accent-gold)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-crimson)]"
        >
          <Dumbbell className="w-5 h-5 text-[var(--accent-crimson)]" aria-hidden="true" />
          <span>IRON GYM</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[var(--text-label)]"
        >
          <a
            href="#about"
            className="hover:text-[var(--accent-gold)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            About
          </a>
          <a
            href="#zones"
            className="hover:text-[var(--accent-gold)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Training Zones
          </a>
          <a
            href="#schedule"
            className="hover:text-[var(--accent-gold)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Timings &amp; Plan
          </a>
          <a
            href="#trial"
            className="hover:text-[var(--accent-gold)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Free Visit
          </a>
          <a
            href="#reviews"
            className="hover:text-[var(--accent-gold)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Reviews
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={toggleButtonLabel}
            aria-pressed={isLight}
            title={toggleButtonLabel}
            data-testid="theme-toggle-button"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-[var(--accent-crimson)]" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{isLight ? 'Dark Iron' : 'Light Energy'}</span>
          </button>

          <button
            type="button"
            onClick={onBookVisitClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            Book Free Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-strong)] text-[var(--text-heading-soft)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-alt)] px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <a
              href="#about"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
            >
              About
            </a>
            <a
              href="#zones"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
            >
              Training Zones
            </a>
            <a
              href="#schedule"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
            >
              Timings &amp; Plan
            </a>
            <a
              href="#trial"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
            >
              Free Visit
            </a>
            <a
              href="#reviews"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
            >
              Reviews
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookVisitClick();
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors cursor-pointer"
          >
            Book Free Visit
          </button>
        </div>
      )}
    </header>
  );
}

