import { useState, type FormEvent } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { validateReviewInput } from '../utils/ironGymLogic';
import type { IronGymReview } from '../types/ironGym';

interface ReviewsSectionProps {
  reviews: IronGymReview[];
  averageRating: number;
  totalReviews: number;
  onReviewSubmitted: (payload: {
    reviews: IronGymReview[];
    ratingSummary: { averageRating: number; totalReviews: number };
  }) => void;
}

export function ReviewsSection({
  reviews,
  averageRating,
  totalReviews,
  onReviewSubmitted,
}: ReviewsSectionProps) {
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSuccess(false);

    const validation = validateReviewInput({
      authorName,
      rating,
      title,
      comment,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName,
          rating,
          title,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error || 'Could not publish your review.');
        return;
      }

      onReviewSubmitted({
        reviews: data.reviews,
        ratingSummary: data.ratingSummary,
      });
      setAuthorName('');
      setTitle('');
      setComment('');
      setRating(5);
      setSuccess(true);
    } catch {
      setSubmitError('Network error while publishing your review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="py-14 lg:py-20 bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
              05. Verified Abbottabad Member Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              What Members Say About Iron Gym &amp; Coach Jahangir
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
            <Star
              className="w-4 h-4 fill-[var(--accent-gold)] text-[var(--accent-gold)]"
              aria-hidden="true"
            />
            <span>{averageRating.toFixed(1)} / 5.0</span>
            <span className="text-[var(--text-subtle)] font-normal">
              · {totalReviews} Verified Ratings
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Verified Reviews Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5" data-testid="irongym-reviews-grid">
            {reviews.slice(0, 6).map((rev) => (
              <article
                key={rev.id}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="font-medium text-[var(--accent-gold)]">{rev.title}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)] tabular-nums shrink-0">
                      <Star
                        className="w-3.5 h-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span>{rev.rating}.0</span>
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-body-strong)] leading-relaxed mb-4">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-subtle)] flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {rev.authorName}
                    {rev.memberSince ? ` · ${rev.memberSince}` : ''}
                  </span>
                  <span>{rev.source}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Add Review Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 space-y-4"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                Leave a Member Review
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Train at Iron Gym Jadoon Colony? Share your honest experience for newcomers in
                Abbottabad.
              </p>
            </div>

            {success && (
              <div className="flex items-center gap-2 p-3 rounded-lg border border-[var(--accent-gold)]/40 bg-[var(--bg-gold-tint)] text-xs text-[var(--accent-gold)]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Your review has been published to the Iron Gym feed.</span>
              </div>
            )}

            {submitError && <p className="text-xs text-[var(--text-danger)]">{submitError}</p>}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="iron-rev-author"
                  className="block text-xs font-medium text-[var(--text-label)] mb-1"
                >
                  Your Name
                </label>
                <input
                  id="iron-rev-author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Saad Khan"
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                />
                {errors.authorName && (
                  <p className="text-xs text-[var(--text-danger)] mt-1">{errors.authorName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="iron-rev-rating"
                  className="block text-xs font-medium text-[var(--text-label)] mb-1"
                >
                  Rating
                </label>
                <select
                  id="iron-rev-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="iron-rev-title"
                className="block text-xs font-medium text-[var(--text-label)] mb-1"
              >
                Review Headline
              </label>
              <input
                id="iron-rev-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Smooth Precor cables & helpful coaching"
                className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
              />
              {errors.title && (
                <p className="text-xs text-[var(--text-danger)] mt-1">{errors.title}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="iron-rev-comment"
                className="block text-xs font-medium text-[var(--text-label)] mb-1"
              >
                Review
              </label>
              <textarea
                id="iron-rev-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share feedback on machines, Coach Jahangir, ventilation, or timings..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
              />
              {errors.comment && (
                <p className="text-xs text-[var(--text-danger)] mt-1">{errors.comment}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {submitting ? 'Publishing...' : 'Publish Review'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
