import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useReveal();
  const [openId, setOpenId] = useState<string>(siteConfig.faqs[0]?.id ?? '');

  return (
    <section id="faq" className="border-t border-ivory-200 bg-ivory-50 py-24 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-4xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-700">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-charcoal-900 sm:text-5xl">
            Everything you may want to ask before flying to Srinagar.
          </h2>
        </div>

        <div className="mt-14 divide-y divide-ivory-300 border-y border-ivory-300">
          {siteConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-serif text-2xl font-medium text-charcoal-900 sm:text-[26px]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 border-forest-900 bg-forest-900 text-ivory-50'
                        : 'border-ivory-300 text-charcoal-700'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
