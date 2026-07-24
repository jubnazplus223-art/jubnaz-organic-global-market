import React, { useState } from 'react';
import { QuoteRequestData } from '../types';
import { PRODUCTS_LIST } from '../data/companyData';
import { sendQuoteRequest } from '../services/emailService';
import { X, Calculator, Ship, CheckCircle2, AlertCircle, Send, Package } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCommodity?: string;
  isDarkMode: boolean;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedCommodity,
  isDarkMode
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState<QuoteRequestData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    commodity: preselectedCommodity || 'Raw Cashew Nuts (RCN)',
    quantityMetricTons: 18,
    destinationCountry: 'China',
    destinationPort: 'Qingdao Port',
    packagingPreference: '80kg Jute Export Bags',
    additionalNotes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const commodities = [
    ...PRODUCTS_LIST.map(p => p.name),
    'Crude Palm Kernel Oil (CPKO)',
    'Palm Kernel Cake (PKC)',
    'General Agricultural Export Inquiry'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMessage('Please complete all required contact fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await sendQuoteRequest(formData);
      if (res.success) {
        setSuccessMessage(res.message);
      } else {
        setErrorMessage('Unable to process quote request. Please retry.');
      }
    } catch (err) {
      setErrorMessage('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`max-w-2xl w-full rounded-2xl sm:rounded-3xl border p-4 sm:p-8 max-h-[92vh] overflow-y-auto relative shadow-2xl ${
        isDarkMode ? 'bg-[#0B182E] border-[#C5A021]/50 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6 pr-8">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0A1931] border border-[#C5A021] rounded-2xl flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-[#C5A021]" />
          </div>
          <div>
            <span className="text-[10px] sm:text-xs font-black text-[#C5A021] uppercase tracking-widest block">
              JUBNAZ Organic Global Market Ltd
            </span>
            <h3 className="text-xl sm:text-2xl font-black">Request an Export Quote</h3>
          </div>
        </div>

        {successMessage ? (
          <div className="p-8 text-center space-y-4 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
            <h4 className="text-xl font-bold text-emerald-400">Quote Request Submitted</h4>
            <p className="text-xs sm:text-sm text-slate-300">{successMessage}</p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-[#C5A021] text-[#0A1931] font-extrabold rounded-xl uppercase text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {errorMessage && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Your Name"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Company / Trading Firm"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@domain.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+234..."
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Commodity Required
                </label>
                <select
                  value={formData.commodity}
                  onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {commodities.map((item, i) => (
                    <option key={i} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Quantity (Metric Tons - MT)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={formData.quantityMetricTons}
                  onChange={(e) => setFormData({ ...formData, quantityMetricTons: Number(e.target.value) })}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Destination Country
                </label>
                <input
                  type="text"
                  value={formData.destinationCountry}
                  onChange={(e) => setFormData({ ...formData, destinationCountry: e.target.value })}
                  placeholder="e.g. India, Vietnam, Netherlands, USA"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Destination Seaport
                </label>
                <input
                  type="text"
                  value={formData.destinationPort}
                  onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
                  placeholder="e.g. Haiphong, Ho Chi Minh, Rotterdam"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                Additional Order Notes / Quality Requirements
              </label>
              <textarea
                rows={2}
                value={formData.additionalNotes}
                onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                placeholder="Mention specific KOR, moisture limit, or target FOB/CIF price..."
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <div className="pt-3 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-700 text-xs font-bold uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-[#C5A021] text-[#0A1931] hover:bg-[#D4AF28] px-7 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Calculating...' : 'Submit Quotation Request'}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
