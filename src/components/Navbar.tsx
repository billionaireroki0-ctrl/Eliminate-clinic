import { useState } from 'react';
import { Menu, X, Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappGeneralUrl = getWhatsAppUrl(
    'Hi Elim Dental Clinic, I would like to book an appointment.'
  );

  return (
    <>
      {/* Top Info Bar (non-sticky so sticky mobile nav stays ultra-compact) */}
      <div className="bg-[#0A2A43] text-white text-xs border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-slate-200">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#0E9A8B] shrink-0" aria-hidden="true" />
              <span>Macjo Arcade, Magadi Road, Rongai</span>
            </span>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#0E9A8B] shrink-0" aria-hidden="true" />
              <span>Mon–Fri 7am–6pm, Sat 7am–5pm</span>
            </span>
          </div>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#E5A93B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#E5A93B]" aria-hidden="true" />
            <span>Call: {CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Sticky Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(10,42,67,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-[#0A2A43] font-heading font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E9A8B] rounded-md"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0E9A8B] text-white flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M7 4C4.8 4 3 5.8 3 8.2c0 2.3 1 4.1 1.6 6 .7 2.2 1.2 5.8 2.9 5.8 1.3 0 1.7-2.2 2.5-3.6.5-.9 1.5-1.4 2-1.4s1.5.5 2 1.4c.8 1.4 1.2 3.6 2.5 3.6 1.7 0 2.2-3.6 2.9-5.8.6-1.9 1.6-3.7 1.6-6C21 5.8 19.2 4 17 4c-1.8 0-3.1.9-5 .9S8.8 4 7 4z" />
              </svg>
            </span>
            <span>Elim Dental Clinic</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0A2A43]/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0E9A8B] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#0E9A8B] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E9A8B] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary Action & Mobile Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex lg:hidden items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0A2A43] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              aria-label="Call Now"
            >
              <Phone className="w-3.5 h-3.5 text-[#0E9A8B]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 sm:px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Book on WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-[#0A2A43] hover:bg-slate-50 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-lg">
            <div className="text-xs text-slate-600 pb-2 border-b border-slate-100 space-y-1">
              <p className="font-medium text-[#0A2A43]">Macjo Arcade, 9D Magadi Road, Rongai</p>
              <p>Mon–Fri 7am–6pm · Sat 7am–5pm</p>
            </div>
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#0A2A43] hover:bg-[#F0F7FA] hover:text-[#0E9A8B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
