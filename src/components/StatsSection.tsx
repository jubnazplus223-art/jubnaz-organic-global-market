import React from 'react';
import { STATS } from '../data/companyData';
import { Globe, Shield, Award, Users, ArrowUpRight } from 'lucide-react';

interface StatsSectionProps {
  onOpenQuoteModal: () => void;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="bg-gradient-to-r from-[#0A1931] via-[#060E1A] to-[#040D1A] text-white py-16 border-y border-[#C5A021]/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A021]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-[#C5A021]/50 transition-all hover:-translate-y-1"
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#C5A021] tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider mt-2">
                {stat.label}
              </p>
              <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                Verified {stat.suffix}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Banner strip inside stats */}
        <div className="mt-12 p-6 sm:p-8 bg-gradient-to-r from-[#C5A021] to-[#D4AF28] text-[#0A1931] rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-slate-900 block mb-1">
              Ready to Source Premium Produce?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Partner with JUBNAZ Organic Global Market Ltd Today
            </h3>
            <p className="text-xs sm:text-sm font-semibold opacity-90 mt-1">
              Guaranteed KOR cashews, high-yield palm kernels, and certified organic commodities from FCT Abuja, Nigeria.
            </p>
          </div>

          <button
            onClick={onOpenQuoteModal}
            className="bg-[#0A1931] text-white hover:bg-slate-900 px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider shrink-0 shadow-xl transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Request Instant Quote</span>
            <ArrowUpRight className="w-4 h-4 text-[#C5A021]" />
          </button>
        </div>
      </div>
    </section>
  );
};
