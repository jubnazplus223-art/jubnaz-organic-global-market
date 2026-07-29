import React from 'react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenQuoteModal: (commodity?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenQuoteModal }) => {
  return (
    <footer className="bg-[#040D1A] text-white border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Company Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0A1931] border-2 border-[#C5A021] rounded-xl flex items-center justify-center">
                <span className="text-[#C5A021] font-black text-xl">J</span>
              </div>
              <div>
                <span className="font-black text-xl tracking-tight text-white block leading-tight">
                  JUBNAZ <span className="text-[#C5A021]">ORGANIC</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                  Global Market Ltd
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Leading Nigerian exporter of premium raw cashew nuts, high-grade palm kernels, crude palm kernel oil, and certified organic commodities from FCT Abuja to global destinations.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenQuoteModal()}
                className="bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <span>Get Export Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#C5A021]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-300">
              <li>
                <button onClick={() => onNavigateSection('home')} className="hover:text-[#C5A021] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('about')} className="hover:text-[#C5A021] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#C5A021] transition-colors">
                  Products & Commodities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('why-us')} className="hover:text-[#C5A021] transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('contact')} className="hover:text-[#C5A021] transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#C5A021]">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {SERVICES_LIST.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onOpenQuoteModal(service.title)}
                    className="hover:text-[#C5A021] transition-colors text-left truncate block w-full"
                  >
                    • {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Socials */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#C5A021]">
              Headquarters Contact
            </h4>
            
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A021] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location} • {COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>{COMPANY_INFO.phone}</span>
                  <span className="text-[10px] text-emerald-400 border border-emerald-500/30 px-1 rounded">WhatsApp</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A021] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#C5A021]">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 block mb-2 uppercase tracking-wider">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={COMPANY_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-[#C5A021] hover:border-[#C5A021] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-[#C5A021] hover:border-[#C5A021] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-[#C5A021] hover:border-[#C5A021] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 JUBNAZ Organic Global Market Ltd. All Rights Reserved.</p>
          <div className="flex gap-6 text-slate-400">
            <span className="hover:text-white cursor-pointer">Organic Export Terms</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">FCT Abuja, Nigeria</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
