import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/companyData';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

interface FAQSectionProps {
  isDarkMode: boolean;
  onOpenQuoteModal: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ isDarkMode, onOpenQuoteModal }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#040D1A] text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
            Common Questions
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Find quick answers regarding minimum order quantities, export certifications, quality testing, and shipping logistics.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isDarkMode
                    ? 'bg-[#0B182E] border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base cursor-pointer"
                >
                  <span className={`flex items-center gap-3 ${
                    isOpen ? 'text-[#C5A021]' : isDarkMode ? 'text-white' : 'text-[#0A1931]'
                  }`}>
                    <HelpCircle className="w-5 h-5 text-[#C5A021] shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#C5A021] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'transform rotate-180' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800/60 mt-1">
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-6 bg-[#0A1931] border border-[#C5A021]/40 rounded-3xl text-white">
          <p className="text-sm font-bold text-white mb-1">Have a specific trade or contract question?</p>
          <p className="text-xs text-slate-300 mb-4">Our FCT Abuja export desk is ready to provide customized commodity solutions.</p>
          <button
            onClick={onOpenQuoteModal}
            className="bg-[#C5A021] text-[#0A1931] font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-[#D4AF28]"
          >
            Speak with an Commodity Specialist
          </button>
        </div>

      </div>
    </section>
  );
};
