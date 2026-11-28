import { useState } from 'react';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { IRON_GYM_FAQS, IRON_GYM_PROFILE } from '../data/ironGymData';
import { toggleFaqItem } from '../utils/ironGymLogic';
import { WhatsAppIcon } from './BrandMarkAndIcons';

export function FAQSection() {
  const [openIds, setOpenIds] = useState<string[]>([IRON_GYM_FAQS[0]?.id ?? 'faq-personal-training']);

  const handleToggle = (id: string) => {
    setOpenIds((prev) => toggleFaqItem(prev, id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-24 lg:py-32 bg-[var(--iron-bg)] text-[var(--iron-ink)] border-b border-[var(--iron-line)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Section Intro & Direct Help Card */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div className="pb-5 border-b border-[var(--iron-line)]">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                06 / FREQUENTLY ASKED QUESTIONS
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5] leading-[0.98] mb-3"
                style={{ textWrap: 'balance' }}
              >
                Common Questions Before Your First Session
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Straight answers about coaching with Jahangir Bhai, separate men’s and ladies’
                timings, peak hours, and visiting Iron Gym at Jadoon Colony.
              </p>
            </div>

            <div className="bg-[var(--iron-panel)] border border-[var(--iron-line)] rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <HelpCircle
                  className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F5]">
                    Need Today’s Ladies’ Slot or Monthly Rate?
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                    Message or call Iron Gym reception on Murree Road before visiting.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={IRON_GYM_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 px-4 inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={IRON_GYM_PROFILE.telHref}
                  className="min-h-12 px-4 inline-flex items-center gap-1.5 text-xs font-mono text-[#F4F4F5] border border-[var(--iron-line-strong)] bg-[#0D0E12] hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{IRON_GYM_PROFILE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3 min-w-0" data-testid="irongym-faq-list">
            {IRON_GYM_FAQS.map((item) => {
              const isOpen = openIds.includes(item.id);
              const buttonId = `${item.id}-trigger`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'bg-[var(--iron-panel)] border-[#E11D48]/60'
                      : 'bg-[var(--iron-panel-alt)] border-[var(--iron-line)] hover:border-[var(--iron-line-strong)]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="w-full min-h-12 px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37] rounded-xl"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#D4AF37] shrink-0">
                          {item.category}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-180 text-[#FB7185]'
                            : 'rotate-0 text-[#D4D4D8]'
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
                      className="px-5 pb-5 pt-3 text-sm text-[#D4D4D8] leading-relaxed border-t border-[var(--iron-line)]"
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
