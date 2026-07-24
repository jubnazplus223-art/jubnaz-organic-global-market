import React from 'react';
import { WHY_CHOOSE_US } from '../data/companyData';
import { Award, Truck, DollarSign, ShieldCheck, ThumbsUp, Briefcase, CheckCircle } from 'lucide-react';

interface WhyChooseUsProps {
  isDarkMode: boolean;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ isDarkMode }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-7 h-7 text-[#C5A021]" />;
      case 'Truck': return <Truck className="w-7 h-7 text-[#C5A021]" />;
      case 'DollarSign': return <DollarSign className="w-7 h-7 text-[#C5A021]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-[#C5A021]" />;
      case 'ThumbsUp': return <ThumbsUp className="w-7 h-7 text-[#C5A021]" />;
      default: return <Briefcase className="w-7 h-7 text-[#C5A021]" />;
    }
  };

  return (
    <section id="why-us" className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#060E1A] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
            The JUBNAZ Advantage
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            Why Choose JUBNAZ Organic
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            We prioritize strict quality benchmarks, direct farmer relationships, and unyielding business integrity across every agricultural transaction.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className={`p-8 rounded-3xl border transition-all duration-300 relative overflow-hidden group hover:-translate-y-1 shadow-sm hover:shadow-xl ${
                isDarkMode
                  ? 'bg-[#0B182E] border-slate-800 hover:border-[#C5A021]/60'
                  : 'bg-white border-slate-200 hover:border-[#C5A021]'
              }`}
            >
              {/* Subtle top background gradient pill */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} rounded-bl-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity`} />

              <div className="relative z-10 space-y-4">
                <div className="w-14 h-14 bg-[#0A1931] border border-[#C5A021]/40 rounded-2xl flex items-center justify-center shadow-md">
                  {getIcon(item.iconName)}
                </div>

                <h3 className={`text-xl font-extrabold ${
                  isDarkMode ? 'text-white' : 'text-[#0A1931]'
                }`}>
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-3 flex items-center gap-2 text-xs font-bold text-[#C5A021]">
                  <CheckCircle className="w-4 h-4 text-[#C5A021]" />
                  <span>100% Guaranteed Standard</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
