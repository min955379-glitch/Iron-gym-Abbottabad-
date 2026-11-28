import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { WhatsAppIcon } from './BrandMarkAndIcons';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-24 lg:py-28 bg-[#12141B] text-[#F4F4F5] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
              07 / VISIT &amp; CONTACT
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]"
              style={{ textWrap: 'balance' }}
            >
              Ready to Train in Jadoon Colony?
            </h2>
            <p className="text-base text-[#D4D4D8] leading-relaxed max-w-2xl">
              Visit Iron Gym on Murree Road opposite MNAK Hotel &amp; Orush CNG Station, or contact
              reception directly to confirm today’s men’s or ladies’ batch timing.
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 bg-[#161820] border border-[var(--iron-line)] rounded-xl p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#F4F4F5]">{IRON_GYM_PROFILE.address}</p>
                <p className="text-xs text-[#A1A1AA] mt-1">{IRON_GYM_PROFILE.landmark}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 w-full">
              <a
                href={IRON_GYM_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-12 px-5 inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={IRON_GYM_PROFILE.telHref}
                className="min-h-12 px-4 inline-flex items-center gap-2 text-xs font-mono text-[#F4F4F5] border border-[var(--iron-line)] bg-[#0D0E12] hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
              </a>

              <a
                href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Google Maps directions"
                title="Google Maps"
                className="min-h-12 px-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] border border-[var(--iron-line)] bg-[#0D0E12] hover:border-[#E11D48] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
