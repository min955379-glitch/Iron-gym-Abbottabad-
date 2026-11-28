import { useState } from 'react';
import { Clock, MapPin, Phone, ExternalLink, Dumbbell, ArrowRight, UserCheck } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { buildGoalPlan } from '../utils/ironGymLogic';
import type { FitnessGoalKey } from '../types/ironGym';

interface ScheduleAndLocationProps {
  onReserveGoalTrial: (goalText: string, zoneTitle: string) => void;
}

const GOALS: Array<{ key: FitnessGoalKey; label: string }> = [
  { key: 'muscle', label: 'Muscle Building' },
  { key: 'fat-loss', label: 'Fat Loss & Cardio' },
  { key: 'beginner-strength', label: 'Beginner Foundation' },
];

export function ScheduleAndLocation({ onReserveGoalTrial }: ScheduleAndLocationProps) {
  const [goalKey, setGoalKey] = useState<FitnessGoalKey>('muscle');
  const plan = buildGoalPlan(goalKey);

  return (
    <section
      id="schedule"
      className="py-14 lg:py-20 bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
            03. Weekly Timings, Location &amp; Goal Planner
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Hours, Jadoon Colony Landmarks &amp; Floor Routine
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Verified Weekly Hours + Directions Card */}
          <div className="lg:col-span-6 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Opening Hours &amp; Separate Shifts
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold)]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Friday Day Off</span>
                </span>
              </div>

              <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] text-sm">
                {IRON_GYM_PROFILE.weeklyHours.map((item) => (
                  <div key={item.day} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[var(--text-label)] font-medium">{item.day}</dt>
                    <dd
                      className={`font-mono text-xs tabular-nums ${
                        item.open
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-danger)] font-semibold'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed">
                Separate morning/evening batches for men and dedicated daytime hours for ladies.
                Call{' '}
                <span className="font-mono text-[var(--text-primary)] tabular-nums">
                  {IRON_GYM_PROFILE.phoneDisplay}
                </span>{' '}
                to confirm today’s ladies’ slot timing before visiting.
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--border-hairline)] space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--accent-crimson)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[var(--text-primary)] font-medium">{IRON_GYM_PROFILE.address}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{IRON_GYM_PROFILE.landmark}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                <a
                  href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-gold)] hover:underline"
                >
                  <span>Open on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={IRON_GYM_PROFILE.telHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--accent-crimson)]" aria-hidden="true" />
                  <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Goal & Machine Planner */}
          <div className="lg:col-span-6 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                Coach Jahangir’s Goal &amp; Routine Preview
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-5">
                Pick your primary training target to see the Iron Gym floor stations and free weekly
                coaching plan prepared for you on arrival.
              </p>

              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6"
                role="group"
                aria-label="Select fitness goal"
              >
                {GOALS.map((g) => {
                  const active = goalKey === g.key;
                  return (
                    <button
                      key={g.key}
                      type="button"
                      onClick={() => setGoalKey(g.key)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent-crimson)] text-white border-[var(--accent-crimson)] font-semibold'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-label)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>

              <div
                data-testid="goal-plan-card"
                className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-4"
              >
                <div>
                  <p className="text-xs font-medium text-[var(--accent-gold)] mb-1">
                    Recommended Split
                  </p>
                  <h4 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {plan.goalTitle}
                  </h4>
                  <p className="text-xs text-[var(--text-label)] mt-1">{plan.splitLabel}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-2">
                    Primary Floor Stations
                  </p>
                  <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                    {plan.stations.map((station) => (
                      <li key={station} className="flex items-center gap-2">
                        <Dumbbell className="w-3.5 h-3.5 text-[var(--accent-crimson)] shrink-0" aria-hidden="true" />
                        <span>{station}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-start gap-2 text-xs text-[var(--text-body)]">
                  <UserCheck className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{plan.nutritionFocus}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[var(--text-muted)]">
                Included free inside your regular monthly membership
              </p>
              <button
                type="button"
                onClick={() => onReserveGoalTrial(plan.goalTitle, plan.recommendedZoneTitle)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reserve Trial for This Plan</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
