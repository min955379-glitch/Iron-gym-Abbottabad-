import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppLink, IRON_GYM_PROFILE } from '../data/ironGymData';
import { WhatsAppIcon } from './BrandMarkAndIcons';

export function MembershipSection() {
  const joinWhatsAppHref = buildWhatsAppLink(
    'Hello Iron Gym Abbottabad, please share this month’s membership options and available batch timings.'
  );

  return (
    <section
      id="membership"
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 pb-6 border-b border-[var(--iron-line)]">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            04 / MONTHLY MEMBERSHIP
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]">
            What’s Included in One Monthly Fee
          </h2>
          <p className="text-base text-[#A1A1AA] mt-3 max-w-2xl leading-relaxed">
            Confirmed by Iron Gym members across Abbottabad: transparent monthly membership with zero
            hidden coaching or diet charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-2">
                Full Floor &amp; Coaching Access
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-5">
                Every standard monthly membership includes equipment access, guidance, and clean
                daily facilities.
              </p>

              <ul className="space-y-3.5 text-sm text-[#D4D4D8]">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Full access to Precor cables, preacher bench, EZ bars, and free weights</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Cardio machines including motorized treadmill and upright cycling</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Free workout routine &amp; diet guidance from Coach Jahangir Bhai</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Separate ladies’ timings, clean changing room, and odor-free airflow</span>
                </li>
              </ul>
            </div>

            <div className="mt-auto pt-5 border-t border-[var(--iron-line)] text-xs text-[#A1A1AA]">
              Ask reception at the desk or on WhatsApp for this month’s student, standard, or cardio
              membership options.
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-2">
                How to Join or Tour the Floor
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-5">
                Walk in Saturday through Thursday during your batch timing or confirm directly with
                management before coming.
              </p>

              <ol className="space-y-3.5 text-sm text-[#D4D4D8]">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-[#D4AF37] bg-[#0D0E12] border border-[var(--iron-line)] rounded px-2 py-0.5 shrink-0">
                    01
                  </span>
                  <span>
                    Message on WhatsApp or call{' '}
                    <span className="font-mono text-[#F4F4F5]">
                      {IRON_GYM_PROFILE.phoneDisplay}
                    </span>{' '}
                    to confirm today’s men’s or ladies’ batch timing.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-[#D4AF37] bg-[#0D0E12] border border-[var(--iron-line)] rounded px-2 py-0.5 shrink-0">
                    02
                  </span>
                  <span>
                    Visit Murree Road, Jadoon Colony opposite MNAK Hotel &amp; Orush CNG Station.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-[#D4AF37] bg-[#0D0E12] border border-[var(--iron-line)] rounded px-2 py-0.5 shrink-0">
                    03
                  </span>
                  <span>
                    Inspect the floor machines and meet Coach Jahangir Bhai for your free starter
                    split and diet guidance.
                  </span>
                </li>
              </ol>
            </div>

            <div className="mt-auto pt-5 border-t border-[var(--iron-line)] flex flex-wrap items-center gap-3">
              <a
                href={joinWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-5 inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Ask Rates on WhatsApp</span>
              </a>
              <a
                href={IRON_GYM_PROFILE.telHref}
                className="min-h-12 px-4 inline-flex items-center gap-2 text-xs font-mono text-[#F4F4F5] border border-[var(--iron-line-strong)] bg-[#0D0E12] hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
              </a>
              <a
                href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Iron Gym location on Google Maps"
                title="Open Google Maps"
                className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--iron-line-strong)] bg-[#0D0E12] text-[#D4AF37] hover:border-[#E11D48] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
