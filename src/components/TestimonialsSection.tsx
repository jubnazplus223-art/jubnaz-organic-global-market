import React from 'react';
import { TESTIMONIALS } from '../data/companyData';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

interface TestimonialsSectionProps {
  isDarkMode: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ isDarkMode }) => {
  return (
    <section className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#060E1A] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
            Client Success & Trade Feedback
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            Trusted by Processors & Global Buyers
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Read how our commitment to quality, exact metric weights, and reliable export fulfillment powers manufacturing and food processing businesses worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className={`p-8 rounded-3xl border relative flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl ${
                isDarkMode
                  ? 'bg-[#0B182E] border-slate-800'
                  : 'bg-white border-slate-200'
              }`}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#C5A021]/20 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#C5A021]">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A021] text-[#C5A021]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{test.quote}"
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#C5A021]/10 text-[#C5A021] rounded-lg text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3 text-[#C5A021]" />
                    Verified Sourced: {test.verifiedCommodity}
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <img
                  src={test.avatar}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A021]"
                />
                <div>
                  <h4 className="font-extrabold text-sm">{test.name}</h4>
                  <p className="text-xs text-[#C5A021] font-semibold">{test.role}</p>
                  <p className="text-[11px] text-slate-400">{test.company} • {test.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
