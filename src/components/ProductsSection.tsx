import React, { useState } from 'react';
import { PRODUCTS_LIST } from '../data/companyData';
import { Product } from '../types';
import { Filter, Eye, ShoppingCart, CheckCircle2, ShieldCheck, Tag, ArrowUpRight, Scale, Globe } from 'lucide-react';

interface ProductsSectionProps {
  onOpenQuoteModal: (commodityName?: string) => void;
  onSelectProduct: (product: Product) => void;
  currency: 'USD' | 'NGN';
  setCurrency?: (curr: 'USD' | 'NGN') => void;
  isDarkMode: boolean;
  searchQuery: string;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenQuoteModal,
  onSelectProduct,
  currency,
  setCurrency,
  isDarkMode,
  searchQuery
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'cashew', label: 'Cashew Nuts' },
    { id: 'palm', label: 'Palm Kernel Produce' },
    { id: 'organic', label: 'Organic Crops' },
    { id: 'commodities', label: 'Bulk Commodities' }
  ];

  const filteredProducts = PRODUCTS_LIST.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.grade.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#040D1A] text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
              <Tag className="w-3.5 h-3.5 text-[#C5A021]" />
              <span>Certified Organic Agricultural Commodities</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#0A1931]'
            }`}>
              Products & Commodities
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
              Lab-tested agricultural produce harvested directly from verified Nigerian farmlands and processed for domestic distribution and global export.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 sm:p-2 rounded-2xl border border-slate-200 dark:border-slate-800 w-full sm:w-auto shadow-sm">
            <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 px-2 flex items-center gap-1.5 shrink-0">
              <Globe className="w-3.5 h-3.5 text-[#C5A021]" />
              <span>Currency:</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrency && setCurrency('USD')}
                className={`px-3 py-1.5 text-xs font-black rounded-xl transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#0A1931] text-[#C5A021] border border-[#C5A021]/60 shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Set Currency USD"
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency && setCurrency('NGN')}
                className={`px-3 py-1.5 text-xs font-black rounded-xl transition-all cursor-pointer ${
                  currency === 'NGN'
                    ? 'bg-[#0A1931] text-[#C5A021] border border-[#C5A021]/60 shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Set Currency NGN"
              >
                NGN (₦)
              </button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex overflow-x-auto pb-3 mb-8 border-b border-slate-100 dark:border-slate-800 gap-2 sm:gap-2.5 sm:flex-wrap no-scrollbar">
          <Filter className="w-4 h-4 text-[#C5A021] mr-1 hidden sm:inline-block shrink-0 self-center" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all uppercase tracking-wide shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0A1931] text-[#C5A021] border border-[#C5A021] shadow-md'
                  : isDarkMode
                  ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-lg font-bold text-slate-600 dark:text-slate-300">
              No products found matching "{searchQuery}"
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Try searching for "cashew", "palm", "sesame", or select another category tab.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`rounded-3xl border overflow-hidden transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl ${
                  isDarkMode
                    ? 'bg-[#0B182E] border-slate-800 hover:border-[#C5A021]/60'
                    : 'bg-white border-slate-200 hover:border-[#C5A021]'
                }`}
              >
                <div>
                  {/* Product Thumbnail Banner */}
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {product.popular && (
                      <span className="absolute top-3 left-3 bg-[#C5A021] text-[#0A1931] text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                        Top Export Choice
                      </span>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                      <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-[11px]">
                        📍 {product.origin.split(',')[0]}
                      </span>
                      <span className="bg-[#0A1931]/80 border border-[#C5A021]/50 text-[#C5A021] text-[10px] font-bold px-2 py-0.5 rounded">
                        Moisture: {product.moistureContent.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 space-y-3">
                    <h3 className={`font-extrabold text-base line-clamp-1 group-hover:text-[#C5A021] transition-colors ${
                      isDarkMode ? 'text-white' : 'text-[#0A1931]'
                    }`}>
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    <div className="pt-2 space-y-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                      <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                        <span className="text-slate-400">Grade:</span>
                        <span className="font-bold">{product.grade}</span>
                      </div>
                      {product.kor && (
                        <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                          <span className="text-slate-400">KOR Index:</span>
                          <span className="font-bold text-[#C5A021]">{product.kor}</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-0.5">
                        <span className="text-slate-400">Min Order:</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{product.minOrderQuantity}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#C5A021] text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#C5A021]" />
                    <span>View Specs</span>
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(product.name)}
                    className="py-2.5 px-3 rounded-xl bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] text-xs font-extrabold flex items-center justify-center gap-1 transition-colors uppercase tracking-wider cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
