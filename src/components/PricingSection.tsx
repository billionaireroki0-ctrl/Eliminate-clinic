import { Check, MessageCircle } from 'lucide-react';
import { PRICING_TIERS, getWhatsAppUrl } from '../data/clinicData';

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#0E9A8B] mb-2">
            Transparent Dental Fees
          </p>
          <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
            Affordable Care, No Hidden Costs
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Every treatment starts with an honest assessment and an exact KSh fee
            breakdown before we begin.
          </p>
        </div>

        {/* 3 Price Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const bookTierUrl = getWhatsAppUrl(
              `Hi Elim Dental, I would like to book ${tier.whatsappService}.`
            );

            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-150 ${
                  tier.featured
                    ? 'bg-[#0A2A43] text-white shadow-[0_18px_40px_rgba(10,42,67,0.16)] border border-[#0A2A43]'
                    : 'bg-white text-[#0A2A43] border border-slate-200/90 shadow-[0_6px_24px_rgba(10,42,67,0.04)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-heading font-semibold text-lg ${
                        tier.featured ? 'text-white' : 'text-[#0A2A43]'
                      }`}
                    >
                      {tier.title}
                    </h3>
                    {tier.featured && (
                      <span className="text-xs font-semibold text-[#E5A93B]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-4 font-heading font-bold text-3xl tabular-nums ${
                      tier.featured ? 'text-[#E5A93B]' : 'text-[#0E9A8B]'
                    }`}
                  >
                    {tier.price}
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      tier.featured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <ul
                    className={`mt-6 pt-5 border-t space-y-3 text-sm ${
                      tier.featured
                        ? 'border-white/15 text-slate-200'
                        : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.featured ? 'text-[#0E9A8B]' : 'text-[#0E9A8B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={bookTierUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl font-heading font-semibold text-sm transition-colors duration-150 whitespace-nowrap ${
                      tier.featured
                        ? 'bg-[#E5A93B] hover:bg-[#D49626] text-[#0A2A43]'
                        : 'bg-[#F0F7FA] hover:bg-[#E2F1F7] text-[#0A2A43]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs sm:text-sm text-slate-500">
          M-Pesa, card payments, and major insurance covers accepted · Need braces or
          implant installments? Ask us on WhatsApp.
        </p>
      </div>
    </section>
  );
}
