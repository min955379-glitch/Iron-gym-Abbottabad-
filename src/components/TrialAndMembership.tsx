import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, Search, ArrowRight } from 'lucide-react';
import { IRON_GYM_PROFILE, IRON_GYM_ZONES } from '../data/ironGymData';
import { validateTrialInput } from '../utils/ironGymLogic';
import type { IronGymTrialBooking, VisitShift } from '../types/ironGym';

interface TrialAndMembershipProps {
  selectedZoneTitle: string;
  selectedGoalPreset: string;
}

const SHIFTS: VisitShift[] = [
  "Men's Morning (09:00 AM – 11:30 AM)",
  "Ladies' Separate Batch (Afternoon)",
  "Men's Evening (04:30 PM – 11:00 PM)",
];

function getNextOpenDateIso(): string {
  // Skip Friday (day 5) cleanly so initial date is always an open day
  const candidate = new Date(Date.now() + 24 * 60 * 60 * 1000);
  if (candidate.getUTCDay() === 5) {
    candidate.setUTCDate(candidate.getUTCDate() + 1);
  }
  return candidate.toISOString().split('T')[0];
}

export function TrialAndMembership({
  selectedZoneTitle,
  selectedGoalPreset,
}: TrialAndMembershipProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneTitle, setZoneTitle] = useState(selectedZoneTitle || IRON_GYM_ZONES[0].title);
  const [preferredShift, setPreferredShift] = useState<VisitShift>(SHIFTS[2]);
  const [preferredDate, setPreferredDate] = useState(getNextOpenDateIso);
  const [goal, setGoal] = useState(selectedGoalPreset || '');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<IronGymTrialBooking | null>(null);

  const [recentTrials, setRecentTrials] = useState<
    Array<Omit<IronGymTrialBooking, 'phone'> & { maskedPhone: string }>
  >([]);
  const [lookupRef, setLookupRef] = useState('');
  const [lookupActive, setLookupActive] = useState(false);

  useEffect(() => {
    if (selectedZoneTitle) {
      setZoneTitle(selectedZoneTitle);
    }
  }, [selectedZoneTitle]);

  useEffect(() => {
    if (selectedGoalPreset) {
      setGoal(selectedGoalPreset);
    }
  }, [selectedGoalPreset]);

  const fetchTrials = async (ref?: string) => {
    try {
      const qs = ref && ref.trim() ? `?ref=${encodeURIComponent(ref.trim())}` : '';
      const res = await fetch(`/api/trials${qs}`);
      if (res.ok) {
        const data = await res.json();
        setRecentTrials(Array.isArray(data.trials) ? data.trials : []);
      }
    } catch {
      // Non-blocking
    }
  };

  useEffect(() => {
    fetchTrials();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateTrialInput({
      fullName,
      phone,
      zoneTitle,
      preferredShift,
      preferredDate,
      goal,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/trials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          zoneTitle,
          preferredShift,
          preferredDate,
          goal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error || 'Could not confirm your visit pass.');
        return;
      }

      setConfirmed(data.booking);
      setFullName('');
      setPhone('');
      setGoal('');
      setLookupRef('');
      setLookupActive(false);
      await fetchTrials();
    } catch {
      setSubmitError('Network error while confirming trial pass. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    setLookupActive(Boolean(lookupRef.trim()));
    await fetchTrials(lookupRef);
  };

  return (
    <section
      id="trial"
      className="py-14 lg:py-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
            04. Monthly Membership &amp; Free Trial Visit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            What’s Included &amp; Book Your Free Gym Visit
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Verified Membership Inclusions (Zero fabricated fees) */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                Everything Included in One Monthly Fee
              </h3>
              <p className="text-sm text-[var(--text-muted)]">
                Verified by Iron Gym members across Abbottabad: no extra charges for coach guidance
                or nutrition planning.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-[var(--text-body-strong)]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Full access to Precor cables, preacher bench, EZ bars, and free weights</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Cardio machines including treadmill and indoor cycling station</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Free floor training &amp; diet plan from Coach Jahangir Bhai</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Separate ladies’ timings, clean changing room, and ventilated floor</span>
              </li>
            </ul>

            <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-3">
              <p className="text-xs font-medium text-[var(--accent-gold)]">
                Monthly Package Inquiries
              </p>
              <p className="text-xs text-[var(--text-body)] leading-relaxed">
                Ask management directly for this month’s student, general, or cardio-inclusive
                monthly rate at the desk or by phone.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={IRON_GYM_PROFILE.telHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">{IRON_GYM_PROFILE.phoneDisplay}</span>
                </a>
                <a
                  href={IRON_GYM_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Free Trial Pass Form & Lookup */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                Book a Free Floor Trial &amp; Coach Assessment
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">
                Walk in during your selected shift on Saturday–Thursday and show your{' '}
                <span className="font-mono text-[var(--accent-gold)]">IRON-XXXX</span> pass at reception.
              </p>

              {confirmed && (
                <div
                  data-testid="irongym-trial-confirmation"
                  className="mb-6 p-4 rounded-xl border border-[var(--accent-gold)]/50 bg-[var(--bg-gold-tint)] text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold">
                        Free Visit Pass Confirmed — Code{' '}
                        <span className="font-mono text-[var(--accent-gold)]">
                          {confirmed.referenceCode}
                        </span>
                      </p>
                      <p className="text-xs text-[var(--text-body-strong)] mt-1">
                        {confirmed.fullName} · {confirmed.zoneTitle} · {confirmed.preferredShift} on{' '}
                        <span className="font-mono tabular-nums">{confirmed.preferredDate}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-lg border border-[var(--accent-crimson)]/60 bg-[var(--bg-crimson-tint)] text-sm text-[var(--text-primary)]"
                >
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Hamza Abbasi"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[var(--text-danger)] mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Mobile Number (Pakistan)
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0310 5551234"
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[var(--text-danger)] mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-zone"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Training Focus Zone
                    </label>
                    <select
                      id="trial-zone"
                      value={zoneTitle}
                      onChange={(e) => setZoneTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    >
                      {IRON_GYM_ZONES.map((z) => (
                        <option key={z.id} value={z.title}>
                          {z.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-shift"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Preferred Batch Shift
                    </label>
                    <select
                      id="trial-shift"
                      value={preferredShift}
                      onChange={(e) => setPreferredShift(e.target.value as VisitShift)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    >
                      {SHIFTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-date"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Visit Date (Sat – Thu)
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="trial-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm font-mono bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="text-xs text-[var(--text-danger)] mt-1">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trial-goal"
                      className="block text-xs font-medium text-[var(--text-label)] mb-1.5"
                    >
                      Your Goal
                    </label>
                    <input
                      id="trial-goal"
                      type="text"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g. Muscle building or weight loss"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    />
                    {errors.goal && <p className="text-xs text-[var(--text-danger)] mt-1">{errors.goal}</p>}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[var(--text-subtle)]">
                    Friday is closed · No upfront charges to tour the floor
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{submitting ? 'Confirming...' : 'Confirm Free Visit Pass'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>

            {/* Pass Lookup */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    Visit Pass Verification &amp; Recent Passes
                  </h4>
                  <p className="text-xs text-[var(--text-subtle)]">
                    Look up any Iron Gym visit code (e.g. IRON-4821)
                  </p>
                </div>

                <form onSubmit={handleLookup} className="flex items-center gap-2">
                  <label htmlFor="iron-lookup" className="sr-only">
                    Visit Reference Code
                  </label>
                  <div className="relative">
                    <Search
                      className="w-3.5 h-3.5 text-[var(--text-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="iron-lookup"
                      type="text"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value)}
                      placeholder="IRON-XXXX"
                      className="w-32 pl-8 pr-3 py-1.5 text-xs font-mono uppercase bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] rounded-lg cursor-pointer"
                  >
                    Verify
                  </button>
                  {lookupActive && (
                    <button
                      type="button"
                      onClick={() => {
                        setLookupRef('');
                        setLookupActive(false);
                        fetchTrials();
                      }}
                      className="px-2.5 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </form>
              </div>

              {recentTrials.length === 0 ? (
                <p className="text-xs text-[var(--text-subtle)] py-3 border-t border-[var(--border-hairline)]">
                  {lookupActive
                    ? 'No visit passes found matching that code.'
                    : 'No visit passes booked yet. Reserve your free floor visit above.'}
                </p>
              ) : (
                <ul
                  className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]"
                  data-testid="irongym-trials-list"
                >
                  {recentTrials.slice(0, 5).map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-mono font-semibold text-[var(--accent-gold)]">
                          {item.referenceCode}
                        </span>
                        <span className="font-medium text-[var(--text-primary)]">{item.fullName}</span>
                        <span className="text-[var(--text-muted)]">· {item.zoneTitle}</span>
                      </div>
                      <div className="text-[var(--text-muted)] tabular-nums">
                        {item.preferredDate} · {item.maskedPhone}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
