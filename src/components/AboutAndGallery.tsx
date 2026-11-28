import { useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Maximize2, ShieldCheck, Users, Wind, X } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import { ResilientImage } from './ResilientImage';

export function AboutAndGallery() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  const gallery = IRON_GYM_PROFILE.gallery;
  const current = gallery[activeSlide] ?? gallery[0];
  const benefitIcons = [Award, ShieldCheck, Users, Wind];

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    if (!lightboxOpen) return;

    const dialog = lightboxRef.current;
    const focusables = dialog
      ? Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'))
      : [];
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveSlide((prev) => (prev + 1) % gallery.length);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
        return;
      }
      if (e.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, gallery.length]);

  const closeLightbox = () => {
    setLightboxOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg-alt)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 pb-6 border-b border-[var(--iron-line)]">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            01 / INSIDE IRON GYM
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]"
            style={{ textWrap: 'balance' }}
          >
            Where Dedication, Discipline &amp; Hard Work Build Strength
          </h2>
          <p className="text-base text-[#A1A1AA] mt-3 max-w-2xl leading-relaxed">
            On Murree Road, Jadoon Colony — led by{' '}
            <strong className="text-[#F4F4F5] font-semibold">
              {IRON_GYM_PROFILE.headCoach}
            </strong>{' '}
            since 2019 with free training splits, diet plans, and odor-free ventilation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: 4 Equal-Height Member-Confirmed Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch flex-1">
              {IRON_GYM_PROFILE.includedBenefits.map((benefit, idx) => {
                const Icon = benefitIcons[idx % benefitIcons.length];
                return (
                  <div
                    key={benefit.title}
                    className="p-5 rounded-xl border border-[var(--iron-line)] bg-[var(--iron-panel)] flex flex-col min-w-0"
                  >
                    <Icon
                      className="w-5 h-5 text-[#FB7185] mb-3 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-semibold text-[#F4F4F5] mb-1.5">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {benefit.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-5 border-t border-[var(--iron-line)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#D4D4D8]">
              <a
                href={IRON_GYM_PROFILE.links.hazaraVerified}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 inline-flex items-center text-[#D4AF37] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded"
              >
                Claimed Listing on Hazara.pk
              </a>
              <span className="text-[#A1A1AA]" aria-hidden="true">
                ·
              </span>
              <a
                href={IRON_GYM_PROFILE.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 inline-flex items-center hover:text-[#D4AF37] transition-colors rounded"
              >
                Facebook (@irongym27)
              </a>
              <span className="text-[#A1A1AA]" aria-hidden="true">
                ·
              </span>
              <a
                href={IRON_GYM_PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 inline-flex items-center hover:text-[#D4AF37] transition-colors rounded"
              >
                Instagram (@iron.gym.atd)
              </a>
            </div>
          </div>

          {/* Right: 6 Real Iron Gym Abbottabad Floor Photos with Accessible Lightbox */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 min-w-0">
            <div className="rounded-xl border border-[var(--iron-line)] bg-[#161820] overflow-hidden shadow-md">
              {/* Neutral window frame */}
              <div className="px-4 py-2 border-b border-[var(--iron-line)] flex items-center justify-between bg-[#0D0E12]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#F4F4F5]/30" />
                  <span className="w-2 h-2 rounded-full bg-[#F4F4F5]/30" />
                  <span className="w-2 h-2 rounded-full bg-[#F4F4F5]/30" />
                </div>
                <span className="text-[11px] font-mono text-[#D4D4D8]">
                  Real Floor Photos · {activeSlide + 1} / {gallery.length}
                </span>
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Open full-screen photo: ${current.title}`}
                  title="Expand photo"
                  className="w-12 h-9 inline-flex items-center justify-center rounded-md text-[#F4F4F5] hover:text-[#D4AF37] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom into photo: ${current.title}`}
                className="relative block w-full aspect-[4/3] bg-[#0D0E12] overflow-hidden text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
              >
                <ResilientImage
                  src={current.imageUrl}
                  alt={current.title}
                  width={current.width}
                  height={current.height}
                  loading="lazy"
                  titleFallback={current.title}
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                    current.imagePosition ?? 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0E12]/90 via-[#0D0E12]/20 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-1">
                    Real floor photo, Jadoon Colony
                  </p>
                  <p className="text-base font-semibold text-[#F4F4F5]">{current.title}</p>
                  <p className="text-xs text-[#D4D4D8] mt-1">{current.caption}</p>
                </div>
              </button>
            </div>

            <div
              className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2"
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
                    className={`min-h-12 aspect-[4/3] rounded-lg overflow-hidden border transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                      isActive
                        ? 'border-[#E11D48] ring-2 ring-[#E11D48]/50 opacity-100'
                        : 'border-[var(--iron-line)] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={slide.imageUrl}
                      alt={slide.title}
                      width={slide.width}
                      height={slide.height}
                      loading="lazy"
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

      {/* Accessible Photo Lightbox */}
      {lightboxOpen && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo preview: ${current.title}`}
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-50 iron-glass flex items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-4xl rounded-xl border border-[var(--iron-line)] bg-[#0D0E12] overflow-hidden shadow-2xl">
            <div className="px-4 py-3 border-b border-[var(--iron-line)] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#D4AF37]">
                  Real photo {activeSlide + 1} of {gallery.length}
                </p>
                <p className="text-sm font-semibold text-[#F4F4F5] truncate">{current.title}</p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                title="Close (Esc)"
                className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#F4F4F5] hover:border-[#D4AF37] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0D0E12] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={current.imageUrl}
                alt={current.title}
                width={current.width}
                height={current.height}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="px-4 py-3 border-t border-[var(--iron-line)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#D4D4D8] max-w-xl">{current.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous photo"
                  className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#F4F4F5] hover:border-[#D4AF37] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next photo"
                  className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--iron-line)] bg-[#161820] text-[#F4F4F5] hover:border-[#D4AF37] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
