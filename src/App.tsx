import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndGallery } from './components/AboutAndGallery';
import { ProgramsSection } from './components/ProgramsSection';
import { ScheduleAndLocation } from './components/ScheduleAndLocation';
import { TrialAndMembership } from './components/TrialAndMembership';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { IRON_GYM_INITIAL_REVIEWS, IRON_GYM_ZONES } from './data/ironGymData';
import { computeRatingSummary, parseStoredTheme, toggleTheme } from './utils/ironGymLogic';
import type { IronGymReview, IronGymTheme, IronGymZone } from './types/ironGym';

const INITIAL_SUMMARY = computeRatingSummary(IRON_GYM_INITIAL_REVIEWS);

export default function App() {
  const [reviews, setReviews] = useState<IronGymReview[]>(IRON_GYM_INITIAL_REVIEWS);
  const [ratingSummary, setRatingSummary] = useState(INITIAL_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedZoneTitle, setSelectedZoneTitle] = useState<string>(
    IRON_GYM_ZONES[0]?.title ?? 'Free Weights & Bicep Preacher Floor'
  );
  const [selectedGoalPreset, setSelectedGoalPreset] = useState<string>('');
  const [theme, setTheme] = useState<IronGymTheme>(() => {
    try {
      return parseStoredTheme(window.localStorage.getItem('irongym-theme'));
    } catch {
      return 'dark-iron';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('irongym-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleTheme(prev));
  };

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch('/api/overview');
      if (!res.ok) {
        throw new Error('Unable to sync Iron Gym Abbottabad review records.');
      }
      const data = await res.json();
      if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      }
      if (
        data.ratingSummary &&
        typeof data.ratingSummary.averageRating === 'number' &&
        typeof data.ratingSummary.totalReviews === 'number'
      ) {
        setRatingSummary(data.ratingSummary);
      }
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'Unable to reach the Iron Gym server.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectZoneForTrial = (zone: IronGymZone) => {
    setSelectedZoneTitle(zone.title);
    scrollToSection('trial');
  };

  const handleReserveGoalTrial = (goalText: string, zoneTitle: string) => {
    setSelectedGoalPreset(goalText);
    setSelectedZoneTitle(zoneTitle);
    scrollToSection('trial');
  };

  const handleReviewSubmitted = (payload: {
    reviews: IronGymReview[];
    ratingSummary: { averageRating: number; totalReviews: number };
  }) => {
    if (Array.isArray(payload.reviews)) {
      setReviews(payload.reviews);
    }
    if (payload.ratingSummary) {
      setRatingSummary(payload.ratingSummary);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-heading-soft)] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onBookVisitClick={() => scrollToSection('trial')}
      />

      {loadError && !loading && (
        <div
          role="alert"
          className="bg-[var(--bg-alert-danger)] border-b border-[var(--accent-crimson)]/60 px-4 py-2.5 text-xs text-[var(--text-primary)]"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span>{loadError} Showing verified club records.</span>
            <button
              type="button"
              onClick={loadOverview}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[var(--accent-crimson)]/70 hover:bg-[var(--bg-crimson-tint)] font-medium cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        <HeroSection
          averageRating={ratingSummary.averageRating}
          totalReviews={ratingSummary.totalReviews}
          onBookVisitClick={() => scrollToSection('trial')}
          onExploreZonesClick={() => scrollToSection('zones')}
        />

        <AboutAndGallery />

        <ProgramsSection onSelectZoneForTrial={handleSelectZoneForTrial} />

        <ScheduleAndLocation onReserveGoalTrial={handleReserveGoalTrial} />

        <TrialAndMembership
          selectedZoneTitle={selectedZoneTitle}
          selectedGoalPreset={selectedGoalPreset}
        />

        <ReviewsSection
          reviews={reviews}
          averageRating={ratingSummary.averageRating}
          totalReviews={ratingSummary.totalReviews}
          onReviewSubmitted={handleReviewSubmitted}
        />

        <FAQSection onBookVisitClick={() => scrollToSection('trial')} />
      </main>

      <Footer onBookVisitClick={() => scrollToSection('trial')} />
      <ScrollToTopButton heroSectionId="top" />
    </div>
  );
}
