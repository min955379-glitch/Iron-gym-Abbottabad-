import { useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle, Phone } from 'lucide-react';
import { IRON_GYM_FAQS, IRON_GYM_PROFILE } from '../data/ironGymData';
import { toggleFaqItem } from '../utils/ironGymLogic';

interface FAQSectionProps {
  onBookVisitClick: () => void;
}

export function FAQSection({ onBookVisitClick }: FAQSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>([IRON_GYM_FAQS[0]?.id ?? 'faq-personal-training']);

  const handleToggle = (id: string) => {
    setOpenIds((prev) => toggleFaqItem(prev, id));
  };

  return (
    <section
      id="faq"
      className="py-14 lg:py-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Section Intro & Direct Help Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[var(--accent-gold)] mb-1">
                06. Frequently Asked Questions
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3"
                style={{ textWrap: 'balance' }}
              >
                Common Questions Before Your First Session
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
                Straight answers about coaching with Jahangir Bhai, separate men’s and ladies’
                timings, peak hours, and free trial floor visits at Jadoon Colony.
              </p>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <HelpCircle
                  className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Need Today’s Ladies’ Slot or Monthly Rate?
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                    Speak directly with Iron Gym management on Murree Road or reserve your free
                    floor visit pass online.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onBookVisitClick}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[var(--accent-crimson)] hover:bg-[var(--accent-crimson-hover)] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Free Trial Pass</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <a
                  href={IRON_GYM_PROFILE.telHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-mono text-[var(--text-primary)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--accent-crimson)]" aria-hidden="true" />
                  <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
                </a>
                <a
                  href={IRON_GYM_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[var(--accent-gold)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3" data-testid="irongym-faq-list">
            {IRON_GYM_FAQS.map((item) => {
              const isOpen = openIds.includes(item.id);
              const buttonId = `${item.id}-trigger`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'bg-[var(--bg-surface)] border-[var(--accent-gold)]/55'
                      : 'bg-[var(--bg-alt)] border-[var(--border-hairline)] hover:border-[var(--border-hover)]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-gold)] rounded-xl"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--accent-gold)] shrink-0">
                          {item.category}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-180 text-[var(--accent-gold)]'
                            : 'rotate-0 text-[var(--text-label)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-5 pt-2 text-sm text-[var(--text-body)] leading-relaxed border-t border-[var(--border-hairline)]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
