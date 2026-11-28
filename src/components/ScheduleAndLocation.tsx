import { useState } from 'react';
import { Clock, MapPin, Phone, ExternalLink, Dumbbell, ArrowUpRight, UserCheck } from 'lucide-react';
import { buildWhatsAppLink, IRON_GYM_PROFILE } from '../data/ironGymData';
import { buildGoalPlan } from '../utils/ironGymLogic';
import type { FitnessGoalKey } from '../types/ironGym';

const GOALS: Array<{ key: FitnessGoalKey; label: string }> = [
  { key: 'muscle', label: 'Muscle Building' },
  { key: 'fat-loss', label: 'Fat Loss & Cardio' },
  { key: 'beginner-strength', label: 'Beginner Foundation' },
];

export function ScheduleAndLocation() {
  const [goalKey, setGoalKey] = useState<FitnessGoalKey>('muscle');
  const plan = buildGoalPlan(goalKey);

  const planWhatsAppHref = buildWhatsAppLink(
    `Hello Iron Gym Abbottabad, I am interested in the ${plan.goalTitle} routine with Coach Jahangir Bhai.`
  );

  return (
    <section
      id="schedule"
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg-alt)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 pb-6 border-b border-[var(--iron-line)]">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            03 / TIMINGS, LANDMARKS &amp; FLOOR ROUTINE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]">
            Hours, Jadoon Colony Landmarks &amp; Floor Routine
          </h2>
          <p className="text-base text-[#A1A1AA] mt-3 max-w-2xl leading-relaxed">
            Open six days a week on Murree Road with separate men’s and ladies’ batches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Verified Weekly Hours + Directions Card */}
          <div className="lg:col-span-6 min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-2xl font-bold text-[#F4F4F5]">
                  Opening Hours &amp; Separate Shifts
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Friday Day Off</span>
                </span>
              </div>

              <dl className="divide-y divide-[var(--iron-line)] border-t border-b border-[var(--iron-line)] text-sm">
                {IRON_GYM_PROFILE.weeklyHours.map((item) => (
                  <div key={item.day} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#D4D4D8] font-medium">{item.day}</dt>
                    <dd
                      className={`font-mono text-xs tabular-nums ${
                        item.open
                          ? 'text-[#F4F4F5]'
                          : 'text-[#FB7185] font-semibold'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="text-xs text-[#A1A1AA] mt-3 leading-relaxed">
                Separate morning and evening batches for men and dedicated afternoon hours for
                ladies. Call{' '}
                <span className="font-mono text-[#D4AF37] tabular-nums">
                  {IRON_GYM_PROFILE.phoneDisplay}
                </span>{' '}
                to confirm today’s ladies’ slot before visiting.
              </p>
            </div>

            <div className="mt-auto pt-5 border-t border-[var(--iron-line)] space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[#F4F4F5] font-medium">{IRON_GYM_PROFILE.address}</p>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    {IRON_GYM_PROFILE.landmark}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <a
                  href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 px-3.5 inline-flex items-center gap-1.5 font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors"
                >
                  <span>Open on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={IRON_GYM_PROFILE.telHref}
                  className="min-h-12 px-3.5 inline-flex items-center gap-1.5 font-mono text-[#F4F4F5] border border-[var(--iron-line-strong)] bg-[#0D0E12] hover:border-[#D4AF37] rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Goal & Machine Planner */}
          <div className="lg:col-span-6 min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-1">
                Coach Jahangir’s Goal &amp; Routine Preview
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-5">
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
                      aria-pressed={active}
                      className={`min-h-12 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        active
                          ? 'bg-[#E11D48] text-white border-[#E11D48]'
                          : 'bg-[#0D0E12] text-[#D4D4D8] border-[var(--iron-line)] hover:border-[#D4AF37]'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>

              <div
                data-testid="goal-plan-card"
                className="p-5 rounded-xl border border-[var(--iron-line)] bg-[#0D0E12] space-y-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#D4AF37] mb-1">
                    Recommended Split
                  </p>
                  <h4 className="font-display text-2xl font-bold text-[#F4F4F5]">
                    {plan.goalTitle}
                  </h4>
                  <p className="text-xs text-[#D4D4D8] mt-1">{plan.splitLabel}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#A1A1AA] mb-2">
                    Primary Floor Stations
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#F4F4F5]">
                    {plan.stations.map((station) => (
                      <li key={station} className="flex items-center gap-2">
                        <Dumbbell
                          className="w-3.5 h-3.5 text-[#FB7185] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{station}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[var(--iron-line)] flex items-start gap-2 text-xs text-[#A1A1AA]">
                  <UserCheck
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{plan.nutritionFocus}</span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-[var(--iron-line)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#A1A1AA]">
                Included free inside your regular monthly membership
              </p>
              <a
                href={planWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-12 px-5 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Ask Coach on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
