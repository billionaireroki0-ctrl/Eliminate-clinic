import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A2A43] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-heading font-bold text-xl text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1.5 text-sm text-[#0E9A8B] font-medium">
              {CLINIC_INFO.tagline}
            </p>
            <p className="mt-3 text-sm text-slate-300 max-w-sm leading-relaxed">
              Gentle, affordable family dental care serving {CLINIC_INFO.areasServed}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading font-semibold text-sm text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Clinic Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Hours
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-heading font-semibold text-sm text-white mb-3">
              Clinic Details
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#0E9A8B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{CLINIC_INFO.fullAddress}</span>
            </p>
            <p className="flex items-center gap-2.5 tabular-nums">
              <Phone className="w-4 h-4 text-[#0E9A8B] shrink-0" aria-hidden="true" />
              <a href={CLINIC_INFO.phoneHref} className="hover:text-white transition-colors">
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#0E9A8B] shrink-0" aria-hidden="true" />
              <a
                href={getWhatsAppUrl('Hi Elim Dental Clinic, I would like to book an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Book on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>Mon–Fri 7:00 AM – 6:00 PM · Sat 7:00 AM – 5:00 PM · Sunday Closed</p>
        </div>
      </div>
    </footer>
  );
}
