import { ExternalLink, Star } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import type { IronGymReview } from '../types/ironGym';

interface ReviewsSectionProps {
  reviews: IronGymReview[];
  averageRating: number;
  totalReviews: number;
}

export function ReviewsSection({
  reviews,
  averageRating,
  totalReviews,
}: ReviewsSectionProps) {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg-alt)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-[var(--iron-line)]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              05 / VERIFIED MEMBER REVIEWS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]">
              What Members Say About Iron Gym &amp; Coach Jahangir
            </h2>
            <p className="text-base text-[#A1A1AA] mt-3 max-w-2xl leading-relaxed">
              Verified Abbottabad member feedback recorded on the claimed Hazara.pk Iron Gym
              listing.
            </p>
          </div>

          <a
            href={IRON_GYM_PROFILE.links.hazaraVerified}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 px-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F4F4F5] bg-[var(--iron-panel)] border border-[var(--iron-line)] hover:border-[#D4AF37] rounded-xl tabular-nums shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Star
              className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
              aria-hidden="true"
            />
            <span>{averageRating.toFixed(1)} / 5.0</span>
            <span className="text-[#A1A1AA] font-normal">
              · {totalReviews} Verified Ratings
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          </a>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          data-testid="irongym-reviews-grid"
        >
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 text-xs mb-3">
                  <span className="font-semibold text-[#D4AF37] leading-snug">
                    {rev.title}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#F4F4F5] tabular-nums shrink-0">
                    <Star
                      className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{rev.rating}.0</span>
                  </span>
                </div>
                <p className="text-sm text-[#D4D4D8] leading-relaxed mb-5">
                  “{rev.comment}”
                </p>
              </div>

              <div className="mt-auto pt-3 border-t border-[var(--iron-line)] text-xs text-[#A1A1AA] flex items-center justify-between gap-2">
                <span className="font-semibold text-[#F4F4F5] truncate">
                  {rev.authorName}
                  {rev.memberSince ? ` · ${rev.memberSince}` : ''}
                </span>
                <span className="shrink-0 font-mono text-[11px]">{rev.source}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
