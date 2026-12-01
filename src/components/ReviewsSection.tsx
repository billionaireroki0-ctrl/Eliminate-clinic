import { Star, Quote } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-20 bg-[#F0F7FA] border-y border-[#E2F1F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E9A8B] mb-2">
              Patient Stories
            </p>
            <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Loved by Families Across Rongai, Langata & Karen
            </h2>
          </div>

          {/* Google 5.0 Stars Rating Block */}
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-5 py-4 border border-slate-200/90 shadow-[0_6px_20px_rgba(10,42,67,0.04)] self-start md:self-auto">
            <div>
              <p className="font-heading font-bold text-2xl text-[#0A2A43] tabular-nums leading-none">
                5.0 Stars
              </p>
              <p className="text-xs text-slate-600 mt-1">Google Rating</p>
            </div>
            <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars on Google">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-[#E5A93B] text-[#E5A93B]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        {/* 3 Patient Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-[0_6px_24px_rgba(10,42,67,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1" aria-label="5 star review">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#0E9A8B]/30" aria-hidden="true" />
                </div>

                <blockquote className="text-[#0A2A43] text-base leading-relaxed font-medium">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="font-heading font-semibold text-sm text-[#0A2A43]">
                  {review.author}, {review.location}
                </span>
                <span>{review.service}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
