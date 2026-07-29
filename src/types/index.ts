export interface Product {
  id: string;
  name: string;
  category: 'cashew' | 'palm' | 'organic' | 'commodities';
  shortDesc: string;
  fullDesc: string;
  image: string;
  grade: string;
  moistureContent: string;
  kor?: string; // Kernel Output Ratio for cashews
  purity?: string;
  packagingOptions: string[];
  minOrderQuantity: string;
  origin: string;
  popular?: boolean;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  verifiedCommodity: string;
}

export interface FAQItem {
  id: string;
  category: 'Orders & Export' | 'Quality & Testing' | 'Logistics & Payment';
  question: string;
  answer: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  commodityOfInterest?: string;
}

export interface QuoteRequestData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  commodity: string;
  quantityMetricTons: number;
  destinationCountry: string;
  destinationPort: string;
  packagingPreference: string;
  additionalNotes: string;
}

export type PaymentMethod = 'bank_transfer_auto' | 'bank_transfer_manual' | 'online_card' | 'crypto_usdt' | 'swift_lc';

export interface PaymentTransaction {
  id: string;
  reference: string;
  quoteRef?: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: 'USD' | 'NGN';
  method: PaymentMethod;
  status: 'pending' | 'success' | 'failed' | 'processing';
  createdAt: string;
  commodityName?: string;
  virtualAccount?: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    expiresInMinutes: number;
  };
  proofFileUrl?: string;
}

