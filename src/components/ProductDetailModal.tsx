import React from 'react';
import { Product } from '../types';
import { X, ShieldCheck, CheckCircle2, Package, MapPin, Scale, ArrowRight } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenQuoteModal: (commodityName?: string) => void;
  isDarkMode: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenQuoteModal,
  isDarkMode
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`max-w-3xl w-full rounded-2xl sm:rounded-3xl border p-4 sm:p-8 max-h-[92vh] overflow-y-auto relative shadow-2xl ${
        isDarkMode ? 'bg-[#0B182E] border-[#C5A021]/50 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
          
          {/* Image Thumbnail */}
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-slate-700 h-52 sm:h-64 md:h-full bg-slate-900 relative">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="bg-[#C5A021] text-[#0A1931] font-black text-[10px] uppercase px-2.5 py-1 rounded">
                100% Certified Organic
              </span>
              <p className="text-xs font-semibold mt-1">Sourced: {product.origin}</p>
            </div>
          </div>

          {/* Details Content */}
          <div className="md:col-span-7 space-y-4 text-left">
            <div>
              <span className="text-xs font-bold text-[#C5A021] uppercase tracking-widest block">
                Technical Specification Sheet
              </span>
              <h3 className="text-xl sm:text-2xl font-black">{product.name}</h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed">
              {product.fullDesc}
            </p>

            <div className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                <span className="text-slate-400 font-medium">Quality Grade:</span>
                <span className="font-bold">{product.grade}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                <span className="text-slate-400 font-medium">Moisture Content:</span>
                <span className="font-bold text-[#C5A021]">{product.moistureContent}</span>
              </div>
              {product.kor && (
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  <span className="text-slate-400 font-medium">Kernel Output Ratio (KOR):</span>
                  <span className="font-bold text-[#C5A021]">{product.kor}</span>
                </div>
              )}
              {product.purity && (
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  <span className="text-slate-400 font-medium">Purity Rating:</span>
                  <span className="font-bold">{product.purity}</span>
                </div>
              )}
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                <span className="text-slate-400 font-medium">Min Order Quantity:</span>
                <span className="font-bold">{product.minOrderQuantity}</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block mb-1">
                Available Packaging Options
              </span>
              <div className="flex flex-wrap gap-2">
                {product.packagingOptions.map((opt, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px] font-semibold flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-[#C5A021]" />
                    <span>{opt}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-700 text-xs font-bold uppercase cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const name = product.name;
                  onClose();
                  onOpenQuoteModal(name);
                }}
                className="w-full sm:w-auto bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
