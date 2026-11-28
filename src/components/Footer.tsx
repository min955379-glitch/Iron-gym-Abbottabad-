import { Phone, MapPin, ExternalLink } from 'lucide-react';
import { IRON_GYM_PROFILE } from '../data/ironGymData';
import {
  FacebookIcon,
  InstagramIcon,
  IronGymMonogram,
  WhatsAppIcon,
} from './BrandMarkAndIcons';

export function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      handle: '@iron.gym.atd',
      href: IRON_GYM_PROFILE.links.instagram,
      ariaLabel: 'Follow Iron Gym Abbottabad on Instagram (@iron.gym.atd)',
      icon: <InstagramIcon className="w-5 h-5 shrink-0" />,
    },
    {
      name: 'Facebook',
      handle: '@irongym27',
      href: IRON_GYM_PROFILE.links.facebook,
      ariaLabel: 'Follow Iron Gym Abbottabad on Facebook (@irongym27)',
      icon: <FacebookIcon className="w-5 h-5 shrink-0" />,
    },
    {
      name: 'WhatsApp',
      handle: IRON_GYM_PROFILE.phoneDisplay,
      href: IRON_GYM_PROFILE.whatsappHref,
      ariaLabel: 'Message Iron Gym Abbottabad on WhatsApp (0310-9809394)',
      icon: <WhatsAppIcon className="w-5 h-5 shrink-0" />,
    },
  ];

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0D0E12] text-[#D4D4D8] pt-14 pb-20 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[var(--iron-line)]">
          <div className="lg:col-span-4 space-y-3.5 min-w-0">
            <div className="flex items-center gap-3">
              <IronGymMonogram size="md" />
              <p className="font-display text-2xl font-bold text-[#F4F4F5] tracking-wide">
                IRON GYM · ABBOTTABAD
              </p>
            </div>
            <p className="text-sm text-[#D4AF37] font-medium">{IRON_GYM_PROFILE.motto}</p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md">
              Strength training, cardio equipment, clean cross-ventilation, free floor coaching by
              Coach Jahangir Bhai, and separate men’s and ladies’ timings on Murree Road.
            </p>
          </div>

          <div className="lg:col-span-2 min-w-0">
            <h3 className="text-xs font-mono font-semibold text-[#F4F4F5] uppercase tracking-wider mb-3">
              Club Sections
            </h3>
            <ul className="space-y-1.5 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleAnchor(e, 'about')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Inside Iron Gym
                </a>
              </li>
              <li>
                <a
                  href="#zones"
                  onClick={(e) => handleAnchor(e, 'zones')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Equipment &amp; Zones
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  onClick={(e) => handleAnchor(e, 'schedule')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Timings &amp; Routine
                </a>
              </li>
              <li>
                <a
                  href="#membership"
                  onClick={(e) => handleAnchor(e, 'membership')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Monthly Membership
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleAnchor(e, 'reviews')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Member Reviews
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchor(e, 'faq')}
                  className="inline-flex items-center min-h-9 hover:text-[#D4AF37] transition-colors"
                >
                  Common Questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm min-w-0">
            <h3 className="text-xs font-mono font-semibold text-[#F4F4F5] uppercase tracking-wider mb-3">
              Desk &amp; Location
            </h3>
            <p className="flex items-center gap-2 text-[#F4F4F5] font-mono tabular-nums text-xs">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <a
                href={IRON_GYM_PROFILE.telHref}
                className="hover:text-[#D4AF37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded"
              >
                {IRON_GYM_PROFILE.phoneDisplay} ({IRON_GYM_PROFILE.phoneIntl})
              </a>
            </p>
            <p className="flex items-start gap-2 text-[#A1A1AA] text-xs leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {IRON_GYM_PROFILE.address} ({IRON_GYM_PROFILE.landmark})
              </span>
            </p>
            <p className="text-xs pt-1">
              <a
                href={IRON_GYM_PROFILE.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-9 text-[#D4AF37] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded"
              >
                <span>View Coordinates on Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <section
            aria-labelledby="footer-social-heading"
            data-testid="footer-social-section"
            className="lg:col-span-3 min-w-0"
          >
            <h3
              id="footer-social-heading"
              className="text-xs font-mono font-semibold text-[#F4F4F5] uppercase tracking-wider mb-2"
            >
              Stay Connected
            </h3>
            <p className="text-xs text-[#A1A1AA] leading-relaxed mb-3.5">
              Follow floor updates, ladies’ batch announcements, and message reception directly.
            </p>
            <div className="flex flex-col gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  title={social.ariaLabel}
                  data-testid={`footer-social-${social.name.toLowerCase()}`}
                  className="group min-h-12 px-3.5 py-2.5 rounded-lg border border-[var(--iron-line)] bg-[#161820] hover:border-[#D4AF37] hover:bg-[#1C1F29] flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="text-[#D4AF37] group-hover:text-[#FB7185] transition-colors">
                      {social.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#F4F4F5] leading-tight">
                        {social.name}
                      </span>
                      <span className="block text-[11px] text-[#A1A1AA] font-mono truncate">
                        {social.handle}
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-[#D4AF37] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>
        </div>

        <div className="pt-6 sm:pr-40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <p>© 2026 Iron Gym · Jadoon Colony, Murree Road, Abbottabad, KPK</p>
          <p>Saturday – Thursday 09:00 AM – 11:00 PM · Friday Closed</p>
        </div>
      </div>
    </footer>
  );
}
