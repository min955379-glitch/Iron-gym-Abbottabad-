import { useState } from 'react';
import { Award, ShieldCheck, Users, Wind } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { ResilientImage } from './ResilientImage';

export function AboutAndGallery() {
  const [activeSlide, setActiveSlide] = useState(0);
  const gallery = IRON_GYM_PROFILE.gallery;
  const current = gallery[activeSlide] ?? gallery[0];

  const benefitIcons = [Award, ShieldCheck, Users, Wind];

  return (
    <section
      id="about"
      className="py-14 lg:py-20 bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Verified Club Identity & Member-Confirmed Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
                01. Inside Iron Gym · Jadoon Colony
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Where Dedication, Discipline &amp; Hard Work Build Strength
              </h2>
              <p className="text-base text-[var(--text-body)] leading-relaxed mb-4">
                Whether your focus is muscle building, fat loss, cardiovascular stamina, or
                consistent active living, Iron Gym provides an affordable, welcoming floor on
                Murree Road led by{' '}
                <strong className="text-[var(--text-primary)] font-semibold">
                  {IRON_GYM_PROFILE.headCoach}
                </strong>.
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Long-term members since 2019 highlight our smooth, well-maintained machines, clean
                cross-ventilation with zero odor, studio lighting, and free workout and diet
                planning included directly in the standard monthly membership.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {IRON_GYM_PROFILE.includedBenefits.map((benefit, idx) => {
                const Icon = benefitIcons[idx % benefitIcons.length];
                return (
                  <div
                    key={benefit.title}
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  >
                    <Icon className="w-5 h-5 text-[var(--accent-crimson)] mb-2.5" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{benefit.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-label)]">
              <a
                href={IRON_GYM_PROFILE.links.hazaraVerified}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-gold)] hover:underline font-medium"
              >
                Claimed Listing on Hazara.pk
              </a>
              <span className="text-[var(--text-subtle)]" aria-hidden="true">·</span>
              <a
                href={IRON_GYM_PROFILE.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Facebook (@irongym27)
              </a>
              <span className="text-[var(--text-subtle)]" aria-hidden="true">·</span>
              <a
                href={IRON_GYM_PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Instagram (@iron.gym.atd)
              </a>
            </div>
          </div>

          {/* Right: 6 Real Downloaded Iron Gym Abbottabad Photos */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[#19191C]">
              <ResilientImage
                src={current.imageUrl}
                alt={current.title}
                titleFallback={current.title}
                className={`w-full h-full object-cover ${current.imagePosition ?? 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs font-medium text-[#E2B857] mb-1">
                  Real Iron Gym Floor Photos · {activeSlide + 1} / {gallery.length}
                </p>
                <p className="text-base font-semibold text-white">{current.title}</p>
                <p className="text-xs text-[#D4D4D8] mt-1">{current.caption}</p>
              </div>
            </div>

            <div
              className="grid grid-cols-6 gap-2"
              role="group"
              aria-label="Iron Gym Abbottabad photo gallery selector"
            >
              {gallery.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View photo: ${slide.title}`}
                    aria-pressed={isActive}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[var(--accent-crimson)] ring-2 ring-[var(--accent-crimson)]/50'
                        : 'border-[var(--border-hairline)] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={slide.imageUrl}
                      alt={slide.title}
                      titleFallback={slide.title}
                      className={`w-full h-full object-cover ${slide.imagePosition ?? 'object-center'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
