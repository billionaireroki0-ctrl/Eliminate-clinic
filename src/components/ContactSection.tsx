import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  getWhatsAppUrl,
} from '../data/clinicData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(DENTAL_SERVICES[0].title);
  const [preferredDay, setPreferredDay] = useState('Saturday Morning');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setError('Please enter a valid Kenyan phone number (e.g. 0720 736 400).');
      return;
    }

    setError(null);
    const message = `Hi Elim Dental Clinic, my name is ${trimmedName} (${trimmedPhone}). I would like to book ${service} for ${preferredDay}.`;
    setSubmittedMessage(message);
    setCopied(false);
    setSubmittedUrl(getWhatsAppUrl(message));
  }

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-[#F0F7FA] border-t border-[#E2F1F7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Location, Hours & Direct Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#0E9A8B] mb-2">
                Visit Us in Ongata Rongai
              </p>
              <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
                Easy to Reach on Magadi Road
              </h2>
              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                Conveniently located at Macjo Arcade for families coming from Ongata
                Rongai, Langata, Karen, and Ngong.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_6px_22px_rgba(10,42,67,0.04)] space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0F7FA] text-[#0E9A8B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-[#0A2A43]">
                    Clinic Address
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {CLINIC_INFO.fullAddress}
                  </p>
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E9A8B] hover:text-[#0A7D70] mt-1.5"
                  >
                    <span>Open Directions in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0F7FA] text-[#0E9A8B] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-sm text-[#0A2A43]">
                    Opening Hours
                  </h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {CLINIC_INFO.hoursDetailed.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-slate-600">{row.days}</dt>
                        <dd className="font-medium text-[#0A2A43] tabular-nums">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2A43] text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0E9A8B]" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={getWhatsAppUrl(
                    'Hi Elim Dental Clinic, I need directions or appointment help.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Quick WhatsApp Appointment Builder */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_12px_32px_rgba(10,42,67,0.06)]">
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0A2A43]">
                Prepare Your WhatsApp Booking
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Choose your treatment and preferred time below to generate an instant
                WhatsApp booking message for our Rongai desk.
              </p>

              {submittedUrl ? (
                <div className="mt-6 rounded-2xl bg-[#F0F7FA] border border-[#0E9A8B]/30 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0E9A8B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-heading font-semibold text-base text-[#0A2A43]">
                        Your booking message is ready
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Tap the button below to send your request for{' '}
                        <span className="font-semibold text-[#0A2A43]">{service}</span>{' '}
                        ({preferredDay}) straight to Elim Dental Clinic on WhatsApp.
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">
                    “{submittedMessage}”
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-heading font-semibold text-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Request on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2A43] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#0E9A8B]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="inline-flex items-center justify-center min-h-[46px] px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2A43] text-sm font-medium transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#0A2A43] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Mary Wanjiku"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0A2A43] placeholder:text-slate-400 focus:outline-none focus:border-[#0E9A8B] focus:ring-2 focus:ring-[#0E9A8B]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#0A2A43] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0720 736 400"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0A2A43] placeholder:text-slate-400 focus:outline-none focus:border-[#0E9A8B] focus:ring-2 focus:ring-[#0E9A8B]/20 tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium text-[#0A2A43] mb-1.5"
                      >
                        Treatment Needed
                      </label>
                      <select
                        id="booking-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0A2A43] focus:outline-none focus:border-[#0E9A8B] focus:ring-2 focus:ring-[#0E9A8B]/20"
                      >
                        {DENTAL_SERVICES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title} ({item.priceHint})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-sm font-medium text-[#0A2A43] mb-1.5"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="booking-time"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0A2A43] focus:outline-none focus:border-[#0E9A8B] focus:ring-2 focus:ring-[#0E9A8B]/20"
                      >
                        <option value="Today (Walk-in / Same Day)">
                          Today (Same Day)
                        </option>
                        <option value="Weekday Morning (7am - 12pm)">
                          Weekday Morning (7am – 12pm)
                        </option>
                        <option value="Weekday Afternoon (12pm - 6pm)">
                          Weekday Afternoon (12pm – 6pm)
                        </option>
                        <option value="Saturday Morning">
                          Saturday Morning (7am – 12pm)
                        </option>
                        <option value="Saturday Afternoon">
                          Saturday Afternoon (12pm – 5pm)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#E5A93B] hover:bg-[#D49626] text-[#0A2A43] font-heading font-semibold text-sm sm:text-base shadow-[0_6px_18px_rgba(229,169,59,0.24)] transition-colors duration-150 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      <span>Continue to WhatsApp Booking</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
