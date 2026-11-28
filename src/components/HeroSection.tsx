import { ArrowRight, MapPin } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  averageRating: number;
  totalReviews: number;
  onBookVisitClick: () => void;
  onExploreZonesClick: () => void;
}

export function HeroSection({
  averageRating,
  totalReviews,
  onBookVisitClick,
  onExploreZonesClick,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="pt-8 pb-12 lg:pt-12 lg:pb-16 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[var(--accent-gold)] tracking-tight mb-3">
                Murree Road, Jadoon Colony · Abbottabad, KPK
              </p>
              <h1
                className="font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.02] mb-5"
                style={{ fontSize: 'clamp(2.6rem, 4.5vw, 4.2rem)', textWrap: 'balance' }}
              >
                Push Harder. Grow Stronger. Stay Unstoppable.
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-body)] leading-relaxed max-w-xl mb-8">
                Train at Iron Gym Abbottabad opposite MNAK Hotel &amp; Orush CNG. Complete strength
                and cardio equipment, fresh ventilated air, free coaching and diet guidance with{' '}
                <strong className="text-[var(--text-primary)] font-semibold">Coach Jahangir Bhai</strong>, and
                separate men’s and ladies’ timings.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookVisitClick}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
                >
                  <span>Book a Free Trial Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onExploreZonesClick}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[var(--text-heading-soft)] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>Explore Training Floor</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Opposite MNAK Hotel &amp; Orush CNG</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[var(--accent-gold)] tabular-nums">{IRON_GYM_PROFILE.phoneDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>Sat – Thu 09:00 AM – 11:00 PM</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[#19191C]">
              <ResilientImage
                src="/src/assets/images/irongym/iron_floor_1.jpg"
                alt="Iron Gym Abbottabad real wall signage, wooden slats, and burgundy strength stations"
                titleFallback="Iron Gym Abbottabad"
                className="w-full h-full object-cover object-[6%_center]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="h-0.5 w-16 bg-gradient-to-r from-[#D92B3A] to-[#E2B857] mb-3" />
                <p className="text-xs font-medium text-[#E2B857] mb-1">
                  Iron Gym · Real Jadoon Colony Floor Photography
                </p>
                <p className="text-sm sm:text-base font-medium text-white/95 max-w-md">
                  Precor cable stations, preacher curl benches, treadmills, cycling cardio, and
                  dedicated floor coaching included in every membership.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Verified Proof Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] rounded-xl bg-[var(--bg-surface)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
          <div className="p-5">
            <p className="text-xs text-[var(--text-muted)] mb-1">Active Members Since</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tabular-nums">
              2019 · Trusted Local
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[var(--text-muted)] mb-1">Verified Member Score</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent-gold)] tabular-nums">
              {averageRating.toFixed(1)} / 5 ({totalReviews} Reviews)
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[var(--text-muted)] mb-1">Trainer &amp; Diet Guidance</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Included Free
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[var(--text-muted)] mb-1">Dedicated Batches</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Men &amp; Ladies Hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
