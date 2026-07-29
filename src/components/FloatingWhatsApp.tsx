import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2.5 group border-2 border-white/20"
      title={`Chat with JUBNAZ Organic on WhatsApp (${COMPANY_INFO.phone})`}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6 text-white shrink-0" />
      <div className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-black pr-1 flex flex-col text-left">
        <span className="leading-tight">WhatsApp Trade Desk</span>
        <span className="text-[10px] text-white/90 font-mono font-normal">{COMPANY_INFO.phone}</span>
      </div>
    </a>
  );
};
