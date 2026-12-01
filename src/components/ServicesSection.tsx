import { useState } from 'react';
import {
  Sparkles,
  Sun,
  ShieldCheck,
  Smile,
  HeartHandshake,
  Stethoscope,
  Layers,
  Baby,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  getWhatsAppUrl,
  type DentalService,
  type ServiceCategory,
} from '../data/clinicData';

const ICON_MAP: Record<DentalService['iconName'], LucideIcon> = {
  Sparkles,
  Sun,
  ShieldCheck,
  Smile,
  HeartHandshake,
  Stethoscope,
  Layers,
  Baby,
};

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (8)' },
  { id: 'preventive', label: 'Preventive & Kids' },
  { id: 'cosmetic', label: 'Cosmetic & Braces' },
  { id: 'restorative', label: 'Restorative Care' },
];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E9A8B] mb-2">
              Comprehensive Dental Care
            </p>
            <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Gentle Treatments for Every Member of the Family
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              From routine check-ups and kids dentistry to whitening, braces, and implants —
              all under one roof in Ongata Rongai.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter dental services"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F0F7FA] rounded-xl border border-slate-200/70 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0A2A43] text-white shadow-xs'
                      : 'text-[#0A2A43]/75 hover:text-[#0A2A43] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleServices.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const serviceWhatsAppUrl = getWhatsAppUrl(
              `Hi Elim Dental, I want to book ${service.title}`
            );

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_6px_24px_rgba(10,42,67,0.04)] hover:border-[#0E9A8B]/50 hover:shadow-[0_12px_30px_rgba(14,154,139,0.09)] transition-all duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F0F7FA] text-[#0E9A8B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#0E9A8B] tabular-nums">
                      {service.priceHint}
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-[#0A2A43] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 rounded-xl bg-[#0E9A8B] hover:bg-[#0A7D70] text-white text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9A8B]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book This Service</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
