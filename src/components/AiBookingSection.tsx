import { useState, type FormEvent } from 'react';
import {
  MessageCircle,
  CheckCheck,
  CalendarCheck,
  BellRing,
  Clock,
  ArrowRight,
  Send,
} from 'lucide-react';
import {
  AI_BOOKING_SCENARIOS,
  getWhatsAppUrl,
  type ChatMessage,
} from '../data/clinicData';

export function AiBookingSection() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(
    AI_BOOKING_SCENARIOS[0].id
  );
  const [customMessages, setCustomMessages] = useState<ChatMessage[] | null>(
    null
  );
  const [draftText, setDraftText] = useState('');

  const activeScenario =
    AI_BOOKING_SCENARIOS.find((s) => s.id === selectedScenarioId) ??
    AI_BOOKING_SCENARIOS[0];

  const displayedMessages = customMessages ?? activeScenario.messages;

  const tryAiWhatsAppUrl = getWhatsAppUrl(
    draftText.trim()
      ? draftText.trim()
      : 'Hi Elim Dental AI Assistant, I want to book an appointment.'
  );

  function handleSelectScenario(id: string) {
    setSelectedScenarioId(id);
    setCustomMessages(null);
  }

  function handleTryMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) return;

    const now = new Date();
    const timeLabel = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    const userMsg: ChatMessage = {
      sender: 'patient',
      text: trimmed,
      time: timeLabel,
    };

    const replyMsg: ChatMessage = {
      sender: 'agent',
      text: `Thanks! Tap "Open in WhatsApp" below to send "${trimmed}" directly to our Elim Dental Rongai booking desk (+254 720 736 400) for instant slot confirmation.`,
      time: timeLabel,
    };

    setCustomMessages([...displayedMessages, userMsg, replyMsg]);
  }

  return (
    <section className="py-16 sm:py-20 bg-[#0A2A43] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Value proposition & key benefits */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#0E9A8B] mb-2">
              24/7 Instant Scheduling
            </p>
            <h2 className="font-heading font-bold text-white text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Book in 30 Seconds — No Calls, No Waiting
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              Chat with our AI Assistant on WhatsApp anytime. Tell it what you need,
              pick a date and time, and it books you instantly. It also sends reminders
              so you never miss your appointment.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5A93B] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base text-white">
                    Always Open on WhatsApp
                  </h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Book late at night, early morning, or between meetings in under a
                    minute.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#0E9A8B] flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base text-white">
                    Live Slot Confirmation
                  </h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    See open morning, afternoon, and Saturday slots immediately without
                    waiting on hold.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5A93B] flex items-center justify-center shrink-0">
                  <BellRing className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base text-white">
                    Automatic Visit Reminders
                  </h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Helpful WhatsApp reminders before your visit plus easy rescheduling if
                    plans change.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={tryAiWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 rounded-xl bg-[#E5A93B] hover:bg-[#D49626] text-[#0A2A43] font-heading font-semibold text-sm sm:text-base shadow-[0_8px_24px_rgba(229,169,59,0.28)] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Try the AI Booking on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive WhatsApp Chat Mockup */}
          <div className="lg:col-span-6">
            {/* Interactive scenario switcher */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs text-slate-300 mr-1">Preview chat:</span>
              {AI_BOOKING_SCENARIOS.map((scenario) => {
                const isSelected =
                  !customMessages && scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleSelectScenario(scenario.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0E9A8B] text-white'
                        : 'bg-white/10 text-slate-200 hover:bg-white/15'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            {/* Phone Chat Frame */}
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] bg-[#ECE5DD]">
              {/* WhatsApp Header */}
              <div className="bg-[#075E54] text-white px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0E9A8B] border border-white/25 flex items-center justify-center font-heading font-bold text-sm shrink-0">
                    ED
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm leading-tight">
                      Elim Dental AI Assistant
                    </p>
                    <p className="text-xs text-emerald-100/90 mt-0.5">
                      Instant WhatsApp Booking · Macjo Arcade
                    </p>
                  </div>
                </div>
                <span className="text-xs text-emerald-100/80 font-medium tabular-nums">
                  +254 720 736 400
                </span>
              </div>

              {/* Chat Thread */}
              <div className="p-4 sm:p-6 space-y-3.5 bg-[#EFEAE2] max-h-[380px] overflow-y-auto">
                <div className="text-center">
                  <span className="inline-block bg-white/80 text-[#0A2A43]/70 text-[11px] font-medium px-3 py-1 rounded-lg">
                    Today
                  </span>
                </div>

                {displayedMessages.map((msg, index) => {
                  const isPatient = msg.sender === 'patient';
                  return (
                    <div
                      key={`${activeScenario.id}-${index}`}
                      className={`flex ${isPatient ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.08)] text-sm leading-relaxed ${
                          isPatient
                            ? 'bg-[#D9FDD3] text-[#111B21] rounded-tr-xs'
                            : 'bg-white text-[#111B21] rounded-tl-xs'
                        }`}
                      >
                        <p className="text-[11px] font-semibold text-[#075E54] mb-0.5">
                          {isPatient ? 'Patient' : 'AI Agent'}
                        </p>
                        <p>{msg.text}</p>
                        <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500 tabular-nums">
                          <span>{msg.time}</span>
                          {isPatient && (
                            <CheckCheck
                              className="w-3.5 h-3.5 text-[#53BDEB]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Chat Footer Bar */}
              <form
                onSubmit={handleTryMessage}
                className="bg-[#F0F2F5] px-3 sm:px-4 py-3 border-t border-slate-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Type a message (e.g. Cleaning Friday 9am)..."
                  aria-label="Test WhatsApp booking message"
                  className="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#111B21] placeholder:text-slate-400 focus:outline-none focus:border-[#0E9A8B]"
                />
                {draftText.trim() && (
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0E9A8B] hover:bg-[#0A7D70] text-white transition-colors shrink-0 cursor-pointer"
                    aria-label="Preview reply"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <a
                  href={tryAiWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
