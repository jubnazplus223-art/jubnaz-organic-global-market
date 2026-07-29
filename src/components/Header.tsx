import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Phone, Mail, Globe, Search, ArrowRight, CreditCard } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  currency: 'USD' | 'NGN';
  setCurrency: (curr: 'USD' | 'NGN') => void;
  onOpenQuoteModal: (commodity?: string) => void;
  onOpenPaymentModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  isDarkMode,
  setIsDarkMode,
  currency,
  setCurrency,
  onOpenQuoteModal,
  onOpenPaymentModal,
  searchQuery,
  setSearchQuery
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products & Services' },
    { id: 'why-us', label: 'Why Choose Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top Banner Bar */}
      <div className="bg-[#040D1A] text-slate-300 text-xs py-2 px-3 sm:px-6 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-xs">
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-bold group"
              title="Click to open WhatsApp chat with +234 9166 806 226"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wide">
                WhatsApp
              </span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="hidden md:flex items-center gap-1.5 hover:text-[#C5A021] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#C5A021] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden lg:inline-block text-slate-500">|</span>
            <span className="hidden lg:inline-block text-slate-400">FCT Abuja, Nigeria • Direct Farm Sourcing</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto sm:ml-0">
            {/* Currency Selector */}
            <div className="flex items-center bg-slate-900/90 rounded-lg p-0.5 border border-slate-700/80 shadow-inner">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 px-1.5 hidden sm:inline-block">Currency:</span>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-black rounded-md transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#C5A021] text-[#0A1931] shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                aria-label="Set Currency to USD"
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('NGN')}
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-black rounded-md transition-all cursor-pointer ${
                  currency === 'NGN'
                    ? 'bg-[#C5A021] text-[#0A1931] shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                aria-label="Set Currency to NGN"
              >
                NGN (₦)
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-[#C5A021] hover:bg-slate-800 transition-colors cursor-pointer"
              title="Toggle theme mode"
              aria-label="Toggle theme mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#C5A021]" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <nav
        className={`px-3 sm:px-8 py-2.5 sm:py-3.5 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A1931]/95 backdrop-blur-md shadow-xl border-b border-[#C5A021]/30 text-white'
            : isDarkMode
            ? 'bg-[#060E1A] text-white border-b border-slate-800'
            : 'bg-white text-slate-900 border-b border-slate-100 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo with Geometric Emblem */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#0A1931] border-2 border-[#C5A021] rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <span className="text-[#C5A021] font-black text-lg sm:text-xl tracking-tighter">J</span>
            </div>
            <div>
              <span className={`font-black text-base sm:text-xl tracking-tight block leading-tight ${
                isScrolled || isDarkMode ? 'text-white' : 'text-[#0A1931]'
              }`}>
                JUBNAZ <span className="text-[#C5A021]">ORGANIC</span>
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-widest font-bold block text-slate-400">
                Global Market Ltd
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-semibold uppercase tracking-wider transition-all relative py-1 cursor-pointer ${
                    isActive
                      ? 'text-[#C5A021] font-bold'
                      : isScrolled || isDarkMode
                      ? 'text-slate-200 hover:text-[#C5A021]'
                      : 'text-slate-700 hover:text-[#0A1931]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C5A021] rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Search Input toggle */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-slate-800/80 rounded-full px-3 py-1.5 border border-[#C5A021]/50 text-xs">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search commodities..."
                    className="bg-transparent text-white placeholder-slate-400 focus:outline-none w-32 sm:w-44"
                    autoFocus
                  />
                  <button onClick={() => setShowSearchInput(false)} className="text-slate-400 hover:text-white p-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    isScrolled || isDarkMode ? 'bg-slate-800 text-slate-200 hover:text-[#C5A021]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  title="Search products"
                  aria-label="Search products"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Make Payment / Pay Invoice Button */}
            <button
              onClick={() => onOpenPaymentModal()}
              className="bg-slate-800 hover:bg-slate-700 text-[#C5A021] border border-[#C5A021]/60 px-4 py-2.5 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wide transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer"
            >
              <CreditCard className="w-4 h-4 text-[#C5A021]" />
              <span>Pay Invoice</span>
            </button>

            {/* Request a Quote Button */}
            <button
              onClick={() => onOpenQuoteModal()}
              className="bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] px-5 py-2.5 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wide transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenPaymentModal()}
              className="bg-slate-800 text-[#C5A021] border border-[#C5A021]/50 px-2.5 py-1.5 rounded-lg font-extrabold text-[11px] cursor-pointer shadow-sm active:scale-95 transition-transform flex items-center gap-1"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Pay</span>
            </button>
            <button
              onClick={() => onOpenQuoteModal()}
              className="bg-[#C5A021] text-[#0A1931] px-3 py-1.5 rounded-lg font-extrabold text-[11px] cursor-pointer shadow-sm active:scale-95 transition-transform"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                isScrolled || isDarkMode ? 'text-white hover:bg-slate-800' : 'text-[#0A1931] hover:bg-slate-100'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#C5A021]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Out Drawer & Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-50 lg:hidden bg-[#0A1931] text-white border-b border-[#C5A021]/30 px-5 py-5 space-y-4 shadow-2xl animate-in slide-in-from-top-4 duration-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center bg-slate-800/90 rounded-xl px-3.5 py-2.5 border border-slate-700">
              <Search className="w-4 h-4 text-[#C5A021] mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products & services..."
                className="bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none w-full"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-slate-400 p-1">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Currency Switcher */}
            <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#C5A021]" />
                <span>Preferred Currency:</span>
              </span>
              <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-1 border border-slate-700">
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 text-xs font-black rounded-md transition-all cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-[#C5A021] text-[#0A1931] shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('NGN')}
                  className={`px-3 py-1 text-xs font-black rounded-md transition-all cursor-pointer ${
                    currency === 'NGN'
                      ? 'bg-[#C5A021] text-[#0A1931] shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  NGN (₦)
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-sm font-extrabold uppercase tracking-wider py-3 px-3.5 rounded-xl transition-colors flex items-center justify-between cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#C5A021] text-[#0A1931]'
                      : 'text-slate-200 hover:bg-slate-800/80 active:bg-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full bg-[#C5A021] active:bg-[#D4AF28] text-[#0A1931] font-black py-3.5 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Chat on WhatsApp ({COMPANY_INFO.phone})</span>
              </a>

              <div className="text-xs text-slate-400 text-center pt-2 space-y-1">
                <p>📍 {COMPANY_INFO.location}</p>
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:underline inline-flex items-center gap-1">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
