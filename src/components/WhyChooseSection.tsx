import { CheckCircle2 } from 'lucide-react';
import { CLINIC_IMAGES, WHY_CHOOSE_ITEMS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function WhyChooseSection() {
  return (
    <section id="why-us" className="py-16 sm:py-20 bg-[#F0F7FA] border-y border-[#E2F1F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#0E9A8B] mb-2">
            Why Choose Elim Dental Clinic
          </p>
          <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
            Modern Dental Care Without the Long City Commute
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Built for families and busy professionals in Ongata Rongai, Langata, Karen, and
            Ngong who expect clinical excellence and genuine warmth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* 4 Structured Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_6px_22px_rgba(10,42,67,0.04)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading font-semibold text-xs text-[#0E9A8B] tabular-nums">
                      {item.number}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-[#0E9A8B]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-[#0A2A43] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dental Chair & Waiting Area Photo Showcase */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-[0_6px_22px_rgba(10,42,67,0.04)] flex flex-col">
              <div className="aspect-4/3 sm:aspect-auto sm:flex-1 overflow-hidden">
                <ClinicImage
                  src={CLINIC_IMAGES.dentalChair.src}
                  alt="Elim Dental Clinic treatment suite with blue dental chair and overhead light"
                  title="Modern Treatment Suite"
                  className={`w-full h-full ${CLINIC_IMAGES.dentalChair.cropClass}`}
                />
              </div>
              <figcaption className="p-4 bg-white">
                <p className="font-heading font-semibold text-sm text-[#0A2A43]">
                  Modern Treatment Suite
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Clean clinical room & gentle dental chair
                </p>
              </figcaption>
            </figure>

            <figure className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-[0_6px_22px_rgba(10,42,67,0.04)] flex flex-col">
              <div className="aspect-4/3 sm:aspect-auto sm:flex-1 overflow-hidden">
                <ClinicImage
                  src={CLINIC_IMAGES.waitingArea.src}
                  alt="Elim Dental Clinic family waiting lounge with comfortable seating and kids corner"
                  title="Calm Family Lounge"
                  className={`w-full h-full ${CLINIC_IMAGES.waitingArea.cropClass}`}
                />
              </div>
              <figcaption className="p-4 bg-white">
                <p className="font-heading font-semibold text-sm text-[#0A2A43]">
                  Calm Family Lounge
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Bright, kid-friendly waiting space with short wait times
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
