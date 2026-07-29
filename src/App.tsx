import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PaymentModal } from './components/PaymentModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { Product } from './types';
import { Sparkles, Loader2 } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('USD');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [quoteCommodity, setQuoteCommodity] = useState<string | undefined>(undefined);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Initial page load transition
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenQuoteModal = (commodity?: string) => {
    setQuoteCommodity(commodity);
    setIsQuoteModalOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0A1931] flex flex-col items-center justify-center text-white z-50">
        <div className="w-16 h-16 bg-[#0A1931] border-2 border-[#C5A021] rounded-2xl flex items-center justify-center mb-4 shadow-xl animate-bounce">
          <span className="text-[#C5A021] font-black text-3xl">J</span>
        </div>
        <h1 className="text-xl font-black tracking-tight mb-2">JUBNAZ <span className="text-[#C5A021]">ORGANIC</span></h1>
        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest flex items-center gap-2">
          <Loader2 className="w-3.5 h-3.5 text-[#C5A021] animate-spin" />
          <span>Loading Global Market Portal...</span>
        </p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      isDarkMode ? 'dark bg-[#060E1A] text-white' : 'bg-white text-slate-900'
    }`}>
      {/* Sticky Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currency={currency}
        setCurrency={setCurrency}
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main>
        {/* Hero Section */}
        <Hero
          onOpenQuoteModal={handleOpenQuoteModal}
          onNavigateSection={handleNavigateSection}
        />

        {/* Services Section */}
        <ServicesSection
          onOpenQuoteModal={handleOpenQuoteModal}
          isDarkMode={isDarkMode}
        />

        {/* Products & Commodities Section */}
        <ProductsSection
          onOpenQuoteModal={handleOpenQuoteModal}
          onSelectProduct={setSelectedProduct}
          currency={currency}
          setCurrency={setCurrency}
          isDarkMode={isDarkMode}
          searchQuery={searchQuery}
        />

        {/* Why Choose Us Section */}
        <WhyChooseUs isDarkMode={isDarkMode} />

        {/* About Company Profile */}
        <AboutSection
          isDarkMode={isDarkMode}
          onOpenQuoteModal={() => handleOpenQuoteModal()}
        />

        {/* Animated Statistics */}
        <StatsSection onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Testimonials */}
        <TestimonialsSection isDarkMode={isDarkMode} />

        {/* FAQ Accordion */}
        <FAQSection
          isDarkMode={isDarkMode}
          onOpenQuoteModal={() => handleOpenQuoteModal()}
        />

        {/* Contact Page & Google Map */}
        <ContactSection isDarkMode={isDarkMode} />
      </main>

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Floating Action Elements */}
      <FloatingWhatsApp />
      <ScrollToTop />

      {/* Modals */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedCommodity={quoteCommodity}
        isDarkMode={isDarkMode}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenQuoteModal={handleOpenQuoteModal}
        isDarkMode={isDarkMode}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        currency={currency}
        setCurrency={setCurrency}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}
