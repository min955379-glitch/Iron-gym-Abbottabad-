import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { splitWordsForWrap } from '../utils/ironGymLogic';
import { IronGymMonogram, WhatsAppIcon } from './BrandMarkAndIcons';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  averageRating: number;
  totalReviews: number;
}

export function HeroSection({ averageRating, totalReviews }: HeroSectionProps) {
  const headlineWords = splitWordsForWrap('Push Harder. Grow Stronger. Stay Unstoppable.');

  const handleAnchorJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0D0E12] text-[#F4F4F5] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[var(--iron-line)]"
    >
      {/* Subtle two-radial CSS aurora in Dark Iron crimson & warm gold */}
      <div
        aria-hidden="true"
        className="aurora-drift pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(225,29,72,0.22) 0%, rgba(13,14,18,0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="aurora-drift pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(13,14,18,0) 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between min-w-0 py-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
                IRON GYM · ABBOTTABAD, PAKISTAN
              </p>

              <h1
                className="font-display font-bold text-[#F4F4F5] tracking-tight leading-[0.94] mb-6"
                style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.4rem)' }}
              >
                {headlineWords.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="inline-block whitespace-nowrap mr-[0.24em]">
                    {word}
                  </span>
                ))}
              </h1>

              <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl mb-8">
                Complete strength and cardio training on Murree Road, Jadoon Colony with free floor
                coaching and diet guidance from{' '}
                <strong className="text-[#F4F4F5] font-semibold">Coach Jahangir Bhai</strong>.
              </p>

              <div className="flex gap-3 w-full flex-col sm:flex-row">
                <div className="flex gap-3 w-full flex-col sm:flex-row flex-1">
                  <a
                    href={IRON_GYM_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message Iron Gym Abbottabad on WhatsApp"
                    title="Message on WhatsApp"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <a
                    href="#zones"
                    onClick={(e) => handleAnchorJump(e, 'zones')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 text-sm font-semibold text-[#F4F4F5] border border-[var(--iron-line)] bg-[#161820] hover:border-[#D4AF37] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Explore Training Floor</span>
                    <ArrowDownRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                  <a
                    href={IRON_GYM_PROFILE.telHref}
                    aria-label={`Call Iron Gym ${IRON_GYM_PROFILE.phoneDisplay}`}
                    title={`Call ${IRON_GYM_PROFILE.phoneDisplay}`}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#D4AF37] hover:border-[#E11D48] hover:text-[#FB7185] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </a>

                  <a
                    href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Iron Gym Abbottabad on Google Maps"
                    title="Open Google Maps"
                    className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#D4AF37] hover:border-[#E11D48] hover:text-[#FB7185] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--iron-line)] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
              <span>Opposite MNAK Hotel &amp; Orush CNG</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#D4AF37] tabular-nums">
                {IRON_GYM_PROFILE.phoneDisplay}
              </span>
              <span aria-hidden="true">·</span>
              <span>Sat – Thu 09:00 AM – 11:00 PM</span>
            </div>
          </div>

          {/* Right Column: Framed Real Floor Photo + Single Hero Glass Card */}
          <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
            <div className="rounded-xl border border-[var(--iron-line)] bg-[#161820] overflow-hidden shadow-2xl shadow-black/50">
              {/* Neutral window chrome bar */}
              <div className="px-4 py-2.5 border-b border-[var(--iron-line)] flex items-center justify-between gap-3 bg-[#12141B]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4F4F5]/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4F4F5]/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4F4F5]/25" />
                </div>
                <span className="px-3 py-0.5 rounded-full border border-[var(--iron-line)] bg-[#161820] text-[11px] font-mono text-[#D4D4D8] truncate">
                  iron-gym · jadoon-colony-abbottabad
                </span>
                <span className="text-[11px] font-mono text-[#D4AF37] shrink-0">REAL FLOOR</span>
              </div>

              <div className="relative aspect-[16/10] bg-[#0D0E12] overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/irongym/iron_floor_1.webp"
                  alt="Iron Gym Abbottabad real wall signage, wooden slats, and burgundy strength stations"
                  width={960}
                  height={476}
                  loading="eager"
                  titleFallback="Iron Gym Abbottabad"
                  className="w-full h-full object-cover object-[6%_center]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0E12]/90 via-[#0D0E12]/20 to-transparent"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs text-[#F4F4F5]/90">
                  Real photograph of the Jadoon Colony training floor, Murree Road.
                </p>
              </div>
            </div>

            {/* Single Hero Glass Card */}
            <div className="iron-glass rounded-xl border border-[var(--iron-line)] p-5 flex items-start gap-4">
              <IronGymMonogram size="md" />
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-1">
                  Training Floor Highlights
                </p>
                <p className="text-sm text-[#F4F4F5] leading-relaxed">
                  Precor cable crossover, preacher curl &amp; free weights, treadmill &amp; cycling
                  cardio, clean changing room, and separate men’s &amp; ladies’ batches.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Verified Proof Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[var(--iron-line)] rounded-xl bg-[#161820] divide-y lg:divide-y-0 lg:divide-x divide-[var(--iron-line)]">
          <div className="p-5 min-w-0">
            <p className="text-xs text-[#A1A1AA] mb-1">Active Members Since</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F5] tabular-nums">
              2019 · Trusted Local
            </p>
          </div>
          <div className="p-5 min-w-0">
            <p className="text-xs text-[#A1A1AA] mb-1">Verified Member Score</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#D4AF37] tabular-nums">
              {averageRating.toFixed(1)} / 5 ({totalReviews} Reviews)
            </p>
          </div>
          <div className="p-5 min-w-0">
            <p className="text-xs text-[#A1A1AA] mb-1">Trainer &amp; Diet Guidance</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F5]">
              Included Free
            </p>
          </div>
          <div className="p-5 min-w-0">
            <p className="text-xs text-[#A1A1AA] mb-1">Dedicated Batches</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#FB7185]">
              Men &amp; Ladies Hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
