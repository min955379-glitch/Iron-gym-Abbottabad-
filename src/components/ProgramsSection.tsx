import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Search } from 'lucide-react';
import { IRON_GYM_ZONES } from '../data/ironGymData';
import { filterZones, shouldRevealSection } from '../utils/ironGymLogic';
import { ResilientImage } from './ResilientImage';
import type { IronGymZone, ZoneCategory } from '../types/ironGym';

interface ProgramsSectionProps {
  onSelectZoneForTrial: (zone: IronGymZone) => void;
}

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

export function ProgramsSection({ onSelectZoneForTrial }: ProgramsSectionProps) {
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
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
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
      className="py-14 lg:py-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
            02. Training Zones &amp; Equipment Floor
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Precor Cables, Free Weights, Cardio &amp; Coaching
          </h2>
        </div>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-3 sm:p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-64 shrink-0">
            <label htmlFor="zone-search" className="sr-only">
              Search equipment or training zone
            </label>
            <Search
              className="w-4 h-4 text-[var(--text-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="zone-search"
              type="search"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search Precor, treadmill..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-crimson)]"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-crimson)] text-white border-[var(--accent-crimson)] font-semibold'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-label)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat === 'All' ? 'All Zones' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {visibleZones.length === 0 ? (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-10 text-center max-w-md mx-auto">
            <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
              No Matching Floor Zone
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-5">
              Clear your search filter to view all Iron Gym training stations.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearch('');
              }}
              className="px-5 py-2 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg cursor-pointer"
            >
              Show All Zones
            </button>
          </div>
        ) : (
          <div
            data-testid="zones-grid"
            data-revealed={revealed ? 'true' : 'false'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleZones.map((zone, idx) => {
              const staggerClass = CARD_STAGGER_DELAYS[idx % CARD_STAGGER_DELAYS.length];
              return (
                <article
                  key={zone.id}
                  data-testid={`zone-card-${zone.id}`}
                  className={`bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[var(--border-hover)] transition-[opacity,transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${staggerClass} ${
                    revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] bg-[var(--bg-canvas)] overflow-hidden border-b border-[var(--border-hairline)]">
                      <ResilientImage
                        src={zone.imageUrl}
                        alt={zone.title}
                        titleFallback={zone.title}
                        className={`w-full h-full object-cover ${zone.imagePosition ?? 'object-center'}`}
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)] mb-2">
                        <span className="text-[var(--accent-gold)] font-medium">{zone.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{zone.level}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                        {zone.title}
                      </h3>
                      <p className="text-sm text-[var(--text-body)] leading-relaxed mb-4">
                        {zone.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-label)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-crimson)] shrink-0" aria-hidden="true" />
                      <span>{zone.coachingNote}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectZoneForTrial(zone)}
                      aria-label={`Try ${zone.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Try This Zone</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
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

