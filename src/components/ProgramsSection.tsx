import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Search } from 'lucide-react';
import { buildWhatsAppLink, IRON_GYM_ZONES } from '../data/ironGymData';
import { filterZones, shouldRevealSection } from '../utils/ironGymLogic';
import { ResilientImage } from './ResilientImage';
import type { ZoneCategory } from '../types/ironGym';

const CATEGORIES: ZoneCategory[] = [
  'All',
  'Strength & Iron',
  'Cardio & Conditioning',
  'Coaching & Plans',
  'Amenities',
];

const CARD_STAGGER_DELAYS = [
  'delay-0',
  'delay-[45ms]',
  'delay-[90ms]',
  'delay-[135ms]',
  'delay-[180ms]',
  'delay-[225ms]',
];

export function ProgramsSection() {
  const [category, setCategory] = useState<ZoneCategory>('All');
  const [search, setSearch] = useState('');
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || revealed) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (shouldRevealSection(rect.top, window.innerHeight)) {
        setRevealed(true);
      }
    };

    checkPosition();

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setRevealed(true);
            observer.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -12% 0px' }
      );
      observer.observe(el);
      window.addEventListener('scroll', checkPosition, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', checkPosition);
      };
    }

    window.addEventListener('scroll', checkPosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkPosition);
    };
  }, [revealed]);

  const visibleZones = filterZones(IRON_GYM_ZONES, category, search);

  const handleCategoryChange = (cat: ZoneCategory) => {
    setCategory(cat);
    if (!revealed) setRevealed(true);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    if (!revealed) setRevealed(true);
  };

  return (
    <section
      id="zones"
      ref={sectionRef}
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-6 border-b border-[var(--iron-line)]">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            02 / TRAINING ZONES &amp; FLOOR EQUIPMENT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98]">
            Precor Cables, Free Weights, Cardio &amp; Coaching
          </h2>
          <p className="text-base text-[#A1A1AA] mt-3 max-w-2xl leading-relaxed">
            Every machine is serviced smoothly and supported by active floor coaching included inside
            your standard monthly membership.
          </p>
        </div>

        <div className="bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-3 sm:p-4 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-64 shrink-0">
            <label htmlFor="zone-search" className="sr-only">
              Search equipment or training zone
            </label>
            <Search
              className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="zone-search"
              type="search"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search Precor, treadmill..."
              className="w-full min-h-12 pl-10 pr-3 text-sm bg-[#0D0E12] border border-[var(--iron-line)] rounded-lg text-[#F4F4F5] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#E11D48]"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter training zones by category"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={active}
                  className={`min-h-12 px-4 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    active
                      ? 'bg-[#E11D48] text-white border-[#E11D48]'
                      : 'bg-[#0D0E12] text-[#D4D4D8] border-[var(--iron-line)] hover:border-[#D4AF37]'
                  }`}
                >
                  {cat === 'All' ? 'All Zones' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {visibleZones.length === 0 ? (
          <div className="bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-10 text-center max-w-md mx-auto">
            <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-2">
              No Matching Floor Zone
            </h3>
            <p className="text-sm text-[#A1A1AA] mb-5">
              Clear your search filter to view all Iron Gym training stations.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearch('');
              }}
              className="min-h-12 px-5 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg cursor-pointer"
            >
              Show All Zones
            </button>
          </div>
        ) : (
          <div
            data-testid="zones-grid"
            data-revealed={revealed ? 'true' : 'false'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {visibleZones.map((zone, idx) => {
              const staggerClass = CARD_STAGGER_DELAYS[idx % CARD_STAGGER_DELAYS.length];
              const whatsappZoneHref = buildWhatsAppLink(
                `Hello Iron Gym Abbottabad, I would like to ask about ${zone.title} and batch timings.`
              );
              return (
                <article
                  key={zone.id}
                  data-testid={`zone-card-${zone.id}`}
                  className={`min-w-0 bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl overflow-hidden flex flex-col hover:border-[#D4AF37]/60 transition-[opacity,transform,border-color] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${staggerClass} ${
                    revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#0D0E12] overflow-hidden border-b border-[var(--iron-line)] shrink-0">
                    <ResilientImage
                      src={zone.imageUrl}
                      alt={zone.title}
                      width={zone.width}
                      height={zone.height}
                      loading="lazy"
                      titleFallback={zone.title}
                      className={`w-full h-full object-cover ${zone.imagePosition ?? 'object-center'}`}
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA] mb-2">
                      <span className="text-[#D4AF37] font-semibold">
                        {zone.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{zone.level}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-2">
                      {zone.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                      {zone.summary}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[var(--iron-line)] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[#D4D4D8] min-w-0">
                        <CheckCircle2
                          className="w-4 h-4 text-[#D4AF37] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{zone.coachingNote}</span>
                      </div>

                      <a
                        href={whatsappZoneHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${zone.title} on WhatsApp`}
                        className="inline-flex items-center gap-1 min-h-12 px-2 text-xs font-semibold text-[#FB7185] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded"
                      >
                        <span>Ask on WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
