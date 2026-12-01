import { Phone, MessageCircle, Star, Clock, Users, ShieldCheck } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

const TRUST_SIGNALS = [
  {
    icon: Star,
    label: '5.0 Rated on Google',
    detail: 'Trusted by Rongai families',
  },
  {
    icon: Clock,
    label: 'Walk-ins Welcome',
    detail: 'Open from 7:00 AM Mon–Sat',
  },
  {
    icon: Users,
    label: 'Family Friendly',
    detail: 'Gentle care for kids & adults',
  },
  {
    icon: ShieldCheck,
    label: 'Affordable Prices',
    detail: 'Clear fees before treatment',
  },
];

export function Hero() {
  const bookingUrl = getWhatsAppUrl(
    'Hi Elim Dental Clinic, I would like to book a dental appointment.'
  );

  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#F0F7FA] via-[#F7FBFD] to-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column stretched hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#0E9A8B] tracking-wide mb-3">
              Macjo Arcade, 9D Magadi Road · {CLINIC_INFO.areasServed}
            </p>

            <h1 className="font-heading font-bold text-[#0A2A43] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] tracking-tight [text-wrap:balance]">
              A Brighter Smile Starts Here in Rongai
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Gentle, affordable dental care for your whole family — from cleaning to braces
              and implants. Book in under 1 minute on WhatsApp.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 rounded-xl bg-[#E5A93B] hover:bg-[#D49626] text-[#0A2A43] font-heading font-semibold text-sm sm:text-base shadow-[0_6px_20px_rgba(229,169,59,0.28)] transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2A43]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Book Appointment on WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0A2A43] border border-slate-300 font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9A8B]"
              >
                <Phone className="w-4 h-4 text-[#0E9A8B] shrink-0" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-500">
              {CLINIC_INFO.tagline} · Mon–Fri 7am–6pm, Sat 7am–5pm
            </p>
          </div>

          {/* Right column: Reception & Waiting Area Photo */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_18px_45px_rgba(10,42,67,0.1)] bg-[#E2F1F7] aspect-16/10 lg:aspect-auto lg:min-h-[400px]">
              <ClinicImage
                src={CLINIC_IMAGES.heroReception.src}
                alt="Elim Dental Clinic reception desk and family waiting lounge at Macjo Arcade in Ongata Rongai"
                title="Elim Dental Clinic Reception"
                className={`w-full h-full ${CLINIC_IMAGES.heroReception.cropClass}`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2A43]/85 via-[#0A2A43]/35 to-transparent p-5 sm:p-6">
                <p className="text-white font-heading font-semibold text-sm sm:text-base">
                  Bright, calm reception at Macjo Arcade
                </p>
                <p className="text-slate-200 text-xs sm:text-sm mt-0.5">
                  Designed for relaxed family visits along Magadi Road
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Trust Row */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_SIGNALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-[0_4px_16px_rgba(10,42,67,0.03)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0F7FA] text-[#0E9A8B] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-[#0A2A43]">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
