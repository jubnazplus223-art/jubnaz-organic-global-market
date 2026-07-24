import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Target, Compass, HeartHandshake, ShieldCheck, Award, MapPin, Users, Globe2, Building2 } from 'lucide-react';

interface AboutSectionProps {
  isDarkMode: boolean;
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isDarkMode, onOpenQuoteModal }) => {
  const coreValues = [
    {
      title: "Uncompromising Integrity",
      desc: "Honest weight measurements, transparent contract fulfillment, and clear pricing across all raw commodity deals."
    },
    {
      title: "Quality Assurance",
      desc: "Rigorous moisture analysis, KOR evaluation, and zero-chemical contamination checks before any shipment leaves our depots."
    },
    {
      title: "Sustainability & Farmer Welfare",
      desc: "Empowering smallholder farming communities across Nigeria through fair price contracts and agricultural best practices."
    },
    {
      title: "Global Export Compliance",
      desc: "Full NEPC export documentation, phytosanitary clearance, and seamless coordination with international port authorities."
    }
  ];

  return (
    <section id="about" className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#040D1A] text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
            About Our Enterprise
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            About {COMPANY_INFO.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Headquartered in FCT Abuja, Nigeria, we are a premier agricultural sourcing, commodity trading, and bulk export firm committed to organic excellence.
          </p>
        </div>

        {/* Corporate Profile Split Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className={`text-2xl sm:text-3xl font-extrabold leading-snug ${
              isDarkMode ? 'text-white' : 'text-[#0A1931]'
            }`}>
              Bridging Nigerian Farmlands with Global Markets Since 2020
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              JUBNAZ Organic Global Market Ltd specializes in sourcing, processing, and supplying high-grade agricultural products. From our central aggregation facility in FCT Abuja, we manage contract procurement across Nigeria's richest agrarian belts in Kogi, Kwara, Benue, Oyo, Kaduna, and Taraba states.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Whether supplying raw cashew nuts (RCN) with top KOR ratings, premium palm kernels and crude palm kernel oil (CPKO), or machine-cleaned sesame seeds, our operation is built on three pillars: <strong className="text-[#C5A021]">Integrity, Reliability, and Customer Satisfaction</strong>.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800">
                <MapPin className="w-5 h-5 text-[#C5A021] mb-1" />
                <p className="font-bold text-xs sm:text-sm">{COMPANY_INFO.location}</p>
                <p className="text-[11px] text-slate-500">Corporate Headquarters</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800">
                <Globe2 className="w-5 h-5 text-[#C5A021] mb-1" />
                <p className="font-bold text-xs sm:text-sm">NEPC Licensed Exporter</p>
                <p className="text-[11px] text-slate-500">Full Phytosanitary Clearance</p>
              </div>
            </div>
          </div>

          {/* Visual Profile Highlight Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0A1931] border-2 border-[#C5A021]/40 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A021]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#C5A021] text-[#0A1931] rounded-2xl flex items-center justify-center font-black text-2xl">
                  J
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white">JUBNAZ Organic Global Market Ltd</h4>
                  <p className="text-xs text-[#C5A021]">Registered in Nigeria • RC-1784920</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#C5A021] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Lab-Tested Quality Standard</span>
                    <p className="text-xs text-slate-400 mt-0.5">Every consignment is tested for moisture levels, foreign matter, and aflatoxin residue prior to dispatch.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <Users className="w-5 h-5 text-[#C5A021] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Direct Farmer Cooperative Network</span>
                    <p className="text-xs text-slate-400 mt-0.5">Over 450 agricultural cooperative partners supplying ethically grown non-GMO commodities.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenQuoteModal}
                className="mt-6 w-full bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] font-black py-3 rounded-xl uppercase tracking-wider text-xs shadow-lg transition-colors"
              >
                Request Corporate Trade Profile & Quote
              </button>
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className={`p-8 rounded-3xl border ${
            isDarkMode ? 'bg-[#0B182E] border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="w-12 h-12 bg-[#0A1931] border border-[#C5A021] rounded-2xl flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-[#C5A021]" />
            </div>
            <h4 className="text-xl font-extrabold mb-3 text-[#C5A021]">Our Mission</h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To reliably source, process, and supply premium organic agricultural products from Nigeria to local and global markets, guaranteeing high quality standards, ethical farmer empowerment, and timely delivery.
            </p>
          </div>

          <div className={`p-8 rounded-3xl border ${
            isDarkMode ? 'bg-[#0B182E] border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="w-12 h-12 bg-[#0A1931] border border-[#C5A021] rounded-2xl flex items-center justify-center mb-5">
              <Compass className="w-6 h-6 text-[#C5A021]" />
            </div>
            <h4 className="text-xl font-extrabold mb-3 text-[#C5A021]">Our Vision</h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To be Africa's most trusted global partner in organic commodity trading, recognized internationally for unmatched produce quality, supply chain integrity, and sustainable agricultural innovation.
            </p>
          </div>
        </div>

        {/* Core Values Grid */}
        <div>
          <h4 className="text-2xl font-black text-center mb-8 text-[#0A1931] dark:text-white">
            Our Core Values
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition-colors ${
                  isDarkMode ? 'bg-[#0B182E] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <span className="text-xs font-black text-[#C5A021] block mb-2 uppercase tracking-widest">
                  Value 0{idx + 1}
                </span>
                <h5 className="font-extrabold text-base mb-2">{val.title}</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
