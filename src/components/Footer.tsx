import { Phone, MapPin, Instagram, Facebook, MessageCircle, ExternalLink } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';

interface FooterProps {
  onBookVisitClick: () => void;
}

export function Footer({ onBookVisitClick }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-footer)] text-[var(--text-body)] py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border-hairline)]">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-bold text-[var(--accent-gold)] tracking-wide">
              IRON GYM · ABBOTTABAD
            </p>
            <p className="text-sm text-[var(--text-primary)] font-medium">
              {IRON_GYM_PROFILE.motto}
            </p>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-md">
              Strength training, cardio equipment, clean cross-ventilation, free floor coaching by
              Coach Jahangir Bhai, and separate men’s and ladies’ timings on Murree Road.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={IRON_GYM_PROFILE.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Iron Gym Abbottabad Facebook"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-label)] hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={IRON_GYM_PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Iron Gym Abbottabad Instagram"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-label)] hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={IRON_GYM_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Iron Gym Abbottabad WhatsApp"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-label)] hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Club Sections
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li>
                <a href="#about" className="hover:text-[var(--accent-gold)] transition-colors">
                  Inside Iron Gym
                </a>
              </li>
              <li>
                <a href="#zones" className="hover:text-[var(--accent-gold)] transition-colors">
                  Equipment &amp; Zones
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[var(--accent-gold)] transition-colors">
                  Timings &amp; Routine
                </a>
              </li>
              <li>
                <a href="#trial" className="hover:text-[var(--accent-gold)] transition-colors">
                  Free Trial Visit
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[var(--accent-gold)] transition-colors">
                  Member Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--accent-gold)] transition-colors">
                  Common Questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Desk &amp; Location
            </h3>
            <p className="flex items-center gap-2 text-[var(--text-primary)] font-mono tabular-nums text-xs">
              <Phone className="w-4 h-4 text-[var(--accent-crimson)] shrink-0" aria-hidden="true" />
              <a href={IRON_GYM_PROFILE.telHref} className="hover:text-[var(--accent-gold)]">
                {IRON_GYM_PROFILE.phoneDisplay} ({IRON_GYM_PROFILE.phoneIntl})
              </a>
            </p>
            <p className="flex items-start gap-2 text-[var(--text-muted)] text-xs leading-relaxed">
              <MapPin className="w-4 h-4 text-[var(--accent-crimson)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {IRON_GYM_PROFILE.address} ({IRON_GYM_PROFILE.landmark})
              </span>
            </p>
            <p className="text-xs">
              <a
                href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline"
              >
                <span>View Coordinates on Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onBookVisitClick}
                className="px-4 py-2 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors cursor-pointer"
              >
                Book Free Trial Visit
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-subtle)]">
          <p>© 2026 Iron Gym · Jadoon Colony, Murree Road, Abbottabad, KPK</p>
          <p>Saturday – Thursday 09:00 AM – 11:00 PM · Friday Closed</p>
        </div>
      </div>
    </footer>
  );
}
