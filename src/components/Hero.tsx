import React from 'react';
import { ArrowRight, ShieldCheck, Award, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeroProps {
  onOpenQuoteModal: (commodity?: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onNavigateSection }) => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-[#0A1931] via-[#060E1A] to-[#040D1A] text-white py-12 lg:py-20 border-b border-slate-800">
      {/* Background Geometric Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A021]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-64 h-64 border border-[#C5A021]/20 rounded-3xl transform rotate-12 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Geometric Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#C5A021]/15 border border-[#C5A021]/30 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A021] animate-pulse" />
              <span>Global Agricultural Export Partners • FCT Abuja</span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.15] sm:leading-[1.12] tracking-tight">
              Premium <span className="text-[#C5A021]">Organic</span> Agricultural Products You Can Trust
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              {COMPANY_INFO.subheadline}
            </p>

            {/* Key Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C5A021] shrink-0" />
                <span>Cashew Nuts (RCN & WW320)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C5A021] shrink-0" />
                <span>Palm Kernel Produce & CPKO</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C5A021] shrink-0" />
                <span>Sesame Seeds & Split Ginger</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C5A021] shrink-0" />
                <span>Full NEPC Export Certification</span>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-3">
              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto bg-[#C5A021] hover:bg-[#D4AF28] active:scale-[0.98] text-[#0A1931] px-7 py-3.5 sm:py-4 rounded-xl font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-xl shadow-amber-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigateSection('contact')}
                className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 hover:border-[#C5A021]/60 px-7 py-3.5 sm:py-4 rounded-xl font-extrabold text-sm sm:text-base tracking-wider transition-all flex items-center justify-center cursor-pointer"
              >
                Contact Us
              </button>

              <button
                onClick={() => onNavigateSection('products')}
                className="w-full sm:w-auto text-slate-300 hover:text-[#C5A021] px-4 py-3 font-semibold text-sm transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                Explore Products →
              </button>
            </div>
          </div>

          {/* Right Geometric Stats & Quality Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Primary Dark Navy Card */}
            <div className="bg-[#0A172C] border border-[#C5A021]/30 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-2xl group hover:border-[#C5A021]/60 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A021]/10 rounded-bl-full pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#C5A021] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#C5A021]" />
                    QUICK STATS
                  </span>
                  <span className="bg-[#C5A021]/20 text-[#C5A021] text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-[#C5A021]/40 uppercase">
                    Verified
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black mb-6 text-white leading-tight">
                  Leading Nigerian Agricultural Exporter
                </h3>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                  <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
                    <p className="text-2xl sm:text-3xl font-black text-[#C5A021]">15k+</p>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-1">
                      Tons Exported
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
                    <p className="text-2xl sm:text-3xl font-black text-[#C5A021]">100%</p>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-1">
                      Organic Certified
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
                    <p className="text-2xl sm:text-3xl font-black text-white">450+</p>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-1">
                      Partner Farmers
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
                    <p className="text-2xl sm:text-3xl font-black text-white">18+</p>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-1">
                      Global Ports
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Light Accent Card */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex items-center gap-5 shadow-lg">
              <div className="w-14 h-14 bg-[#0A1931] border border-[#C5A021]/40 rounded-2xl flex items-center justify-center shrink-0 text-[#C5A021] shadow-inner">
                <ShieldCheck className="w-7 h-7 text-[#C5A021]" />
              </div>
              <div>
                <p className="text-white font-extrabold text-lg flex items-center gap-2">
                  <span>Premium Quality Assurance</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5 leading-snug">
                  Rigorous direct farm-gate sourcing, moisture testing, and lab-certified export standards.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
