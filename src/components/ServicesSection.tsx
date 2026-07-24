import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/companyData';
import { Service } from '../types';
import { Nut, Trees, Sprout, TrendingUp, Ship, Tractor, ShieldCheck, ArrowRight, CheckCircle2, X } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuoteModal: (commodity?: string) => void;
  isDarkMode: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuoteModal, isDarkMode }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Nut': return <Nut className="w-6 h-6 text-[#C5A021]" />;
      case 'Trees': return <Trees className="w-6 h-6 text-[#C5A021]" />;
      case 'Sprout': return <Sprout className="w-6 h-6 text-[#C5A021]" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-[#C5A021]" />;
      case 'Ship': return <Ship className="w-6 h-6 text-[#C5A021]" />;
      case 'Tractor': return <Tractor className="w-6 h-6 text-[#C5A021]" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#C5A021]" />;
    }
  };

  return (
    <section id="services" className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#060E1A] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-bold uppercase tracking-widest border border-[#C5A021]/30">
            Our Core Competencies
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            Comprehensive Agricultural Services
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            From local farmgate aggregation in FCT Abuja to containerized seaport shipping worldwide, JUBNAZ Organic offers seamless, reliable commodity solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-sm hover:shadow-xl ${
                isDarkMode
                  ? 'bg-[#0B182E] border-slate-800 hover:border-[#C5A021]/60'
                  : 'bg-white border-slate-200 hover:border-[#C5A021]'
              }`}
            >
              <div>
                <div className="w-14 h-14 bg-[#0A1931] border border-[#C5A021]/40 rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:bg-[#C5A021] transition-colors">
                  <div className="group-hover:text-[#0A1931]">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                <h3 className={`text-xl font-bold mb-3 ${
                  isDarkMode ? 'text-white' : 'text-[#0A1931]'
                }`}>
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A021] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-[#C5A021] hover:text-[#D4AF28] flex items-center gap-1.5 uppercase tracking-wide cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenQuoteModal(service.title)}
                  className="text-[11px] font-semibold px-3 py-1.5 bg-[#0A1931] text-white rounded-lg hover:bg-[#C5A021] hover:text-[#0A1931] transition-colors cursor-pointer"
                >
                  Quote
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className={`max-w-2xl w-full rounded-2xl sm:rounded-3xl border p-4 sm:p-8 max-h-[92vh] overflow-y-auto relative shadow-2xl ${
            isDarkMode ? 'bg-[#0B182E] border-[#C5A021]/40 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-black dark:hover:text-white cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-5 pr-8">
              <div className="w-12 h-12 bg-[#0A1931] border border-[#C5A021] rounded-2xl flex items-center justify-center shrink-0">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-extrabold text-[#C5A021] uppercase tracking-wider block">
                  JUBNAZ Organic Service Profile
                </span>
                <h3 className="text-xl sm:text-2xl font-black">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {selectedService.fullDesc}
            </p>

            <div className="space-y-3 mb-6 bg-slate-50 dark:bg-slate-900/80 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A021]">
                Service Capabilities & Standards
              </h4>
              <ul className="space-y-2">
                {selectedService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A021] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold uppercase cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenQuoteModal(title);
                }}
                className="w-full sm:w-auto bg-[#C5A021] text-[#0A1931] px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-[#D4AF28] cursor-pointer"
              >
                Request Quote for this Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
