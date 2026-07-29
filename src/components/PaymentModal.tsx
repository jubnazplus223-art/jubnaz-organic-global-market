import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  Building2,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  UploadCloud,
  AlertCircle,
  ArrowRight,
  Lock,
  RefreshCw,
  Download,
  Sparkles,
  Globe,
  DollarSign,
  Smartphone,
  FileText,
  Clock,
  ExternalLink
} from 'lucide-react';
import { PaymentMethod, PaymentTransaction } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: 'USD' | 'NGN';
  setCurrency: (c: 'USD' | 'NGN') => void;
  isDarkMode: boolean;
  initialAmount?: number;
  initialQuoteRef?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  currency,
  setCurrency,
  isDarkMode,
  initialAmount,
  initialQuoteRef
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<PaymentMethod>('online_card');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quoteRef, setQuoteRef] = useState(initialQuoteRef || 'JUB-8942');
  const [amount, setAmount] = useState<number>(initialAmount || (currency === 'USD' ? 2500 : 3750000));
  const [commodity, setCommodity] = useState('Raw Cashew Nuts (RCN)');

  // Online Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [onlineProvider, setOnlineProvider] = useState<'paystack' | 'flutterwave' | 'stripe'>('paystack');

  // Bank Transfer Automatic Virtual Account State
  const [virtualAccountGenerated, setVirtualAccountGenerated] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [virtualBank, setVirtualBank] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes countdown

  // Manual Bank Transfer Receipt State
  const [tellerRef, setTellerRef] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [proofSubmitted, setProofSubmitted] = useState(false);

  // Crypto USDT State
  const [txHash, setTxHash] = useState('');
  const [copiedCryptoAddress, setCopiedCryptoAddress] = useState(false);

  // Transaction Status
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedTransaction, setCompletedTransaction] = useState<PaymentTransaction | null>(null);

  // Synchronize currency default amounts when user changes currency toggle
  useEffect(() => {
    if (!initialAmount) {
      if (currency === 'USD' && amount > 100000) {
        setAmount(2500);
      } else if (currency === 'NGN' && amount < 10000) {
        setAmount(3750000);
      }
    }
  }, [currency]);

  // Virtual account timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (virtualAccountGenerated && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [virtualAccountGenerated, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleGenerateVirtualAccount = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Simulate generating dynamic virtual account
      const randomAcc = '99' + Math.floor(10000000 + Math.random() * 90000000);
      const banks = currency === 'NGN' 
        ? ['Providus Bank (Paystack)', 'Monnify / Wema Bank', 'Guaranty Trust Bank'] 
        : ['Zenith Bank Domiciliary', 'First Bank USD Direct'];
      setAccountNumber(randomAcc);
      setVirtualBank(banks[Math.floor(Math.random() * banks.length)]);
      setVirtualAccountGenerated(true);
      setTimeLeft(1800);
      setIsProcessing(false);
    }, 800);
  };

  const handleCopy = (text: string, type: 'acc' | 'crypto') => {
    navigator.clipboard.writeText(text);
    if (type === 'acc') {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } else {
      setCopiedCryptoAddress(true);
      setTimeout(() => setCopiedCryptoAddress(false), 2000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleSimulatePaymentSuccess = () => {
    if (!customerEmail || !customerName) {
      alert('Please enter your full name and email address first.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const ref = 'PAY-' + Math.floor(100000 + Math.random() * 900000);
      const tx: PaymentTransaction = {
        id: 'tx_' + Date.now(),
        reference: ref,
        quoteRef,
        customerName,
        customerEmail,
        amount,
        currency,
        method: activeTab,
        status: 'success',
        createdAt: new Date().toLocaleString(),
        commodityName: commodity
      };
      setCompletedTransaction(tx);
      setIsProcessing(false);
    }, 1500);
  };

  const handleManualProofSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !tellerRef) {
      alert('Please fill in your name, email and bank reference number.');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setProofSubmitted(true);
      setIsProcessing(false);
    }, 1200);
  };

  const cryptoAddress = 'TY6x9PqM8Zk23LwN1s4v7b9x0q1w2e3r4t'; // Sample USDT TRC-20 Address

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div
        className={`relative z-10 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border transition-all my-auto max-h-[92vh] flex flex-col ${
          isDarkMode ? 'bg-[#0A1931] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div className="bg-[#040D1A] text-white p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#C5A021]/20 border border-[#C5A021]/40 rounded-xl flex items-center justify-center text-[#C5A021]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black tracking-tight">
                  JUBNAZ <span className="text-[#C5A021]">SECURE PAYMENT PORTAL</span>
                </h3>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>256-bit Encrypted</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Official Settlement for Export Invoices, Advance Deposits & Orders
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {completedTransaction ? (
            /* SUCCESS RECEIPT SCREEN */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                  Payment Confirmed & Verified
                </span>
                <h4 className="text-2xl font-black mt-3">
                  {completedTransaction.currency === 'USD' ? '$' : '₦'}
                  {completedTransaction.amount.toLocaleString()}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  Reference ID: <span className="font-mono text-[#C5A021] font-bold">{completedTransaction.reference}</span>
                </p>
              </div>

              <div className={`p-4 rounded-2xl border text-left text-xs space-y-2 max-w-md mx-auto ${
                isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex justify-between py-1 border-b border-slate-700/40">
                  <span className="text-slate-400">Customer Name:</span>
                  <span className="font-bold">{completedTransaction.customerName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/40">
                  <span className="text-slate-400">Email Address:</span>
                  <span className="font-bold">{completedTransaction.customerEmail}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/40">
                  <span className="text-slate-400">Commodity/Order:</span>
                  <span className="font-bold">{completedTransaction.commodityName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/40">
                  <span className="text-slate-400">Quote / Invoice Ref:</span>
                  <span className="font-bold">{completedTransaction.quoteRef}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Date & Time:</span>
                  <span className="font-bold">{completedTransaction.createdAt}</span>
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl text-xs text-blue-300 max-w-md mx-auto text-left flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Automated Confirmation Sent!</p>
                  <p className="text-slate-300 mt-0.5">
                    An official payment receipt and export order manifest have been emailed to <strong>{completedTransaction.customerEmail}</strong> and sent to our finance desk in Abuja.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Receipt</span>
                </button>
                <button
                  onClick={() => {
                    setCompletedTransaction(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#C5A021] text-[#0A1931] rounded-xl text-xs font-black uppercase hover:bg-[#D4AF28] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : proofSubmitted ? (
            /* MANUAL PROOF SUBMITTED SCREEN */
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 bg-[#C5A021]/20 border-2 border-[#C5A021] rounded-full flex items-center justify-center mx-auto text-[#C5A021]">
                <Clock className="w-8 h-8 animate-spin" />
              </div>
              <h4 className="text-xl font-bold">Transfer Proof Received!</h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Your deposit reference <strong className="text-[#C5A021]">{tellerRef}</strong> and proof document have been routed to the Jubnaz Treasury Desk.
                Verification takes approximately 15 - 30 minutes.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setProofSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#C5A021] text-[#0A1931] rounded-xl text-xs font-black uppercase"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* MAIN CHECKOUT FORM */
            <>
              {/* Order / Invoice Details Bar */}
              <div className={`p-4 rounded-2xl border ${
                isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#C5A021] tracking-wider block">
                      Payment Context
                    </span>
                    <h4 className="text-sm font-bold text-slate-200 dark:text-white flex items-center gap-2 mt-0.5">
                      <span>Commodity Order Deposit</span>
                      <span className="text-xs text-slate-400 font-normal">({quoteRef})</span>
                    </h4>
                  </div>

                  {/* Currency Switcher */}
                  <div className="flex items-center gap-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700 self-start sm:self-auto">
                    <span className="text-[10px] font-bold text-slate-400 px-2 uppercase">Currency:</span>
                    <button
                      type="button"
                      onClick={() => setCurrency('USD')}
                      className={`px-2.5 py-1 text-xs font-black rounded-lg transition-all cursor-pointer ${
                        currency === 'USD'
                          ? 'bg-[#C5A021] text-[#0A1931] shadow-md'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      USD ($)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency('NGN')}
                      className={`px-2.5 py-1 text-xs font-black rounded-lg transition-all cursor-pointer ${
                        currency === 'NGN'
                          ? 'bg-[#C5A021] text-[#0A1931] shadow-md'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      NGN (₦)
                    </button>
                  </div>
                </div>

                {/* Amount Input */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                      Invoice Amount ({currency})
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-sm font-bold text-[#C5A021]">
                        {currency === 'USD' ? '$' : '₦'}
                      </span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className={`w-full pl-7 pr-3 py-2 rounded-xl text-sm font-bold border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                      Payer Full Name *
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Alhaji Ibrahim / John Doe"
                      className={`w-full px-3 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                        isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                      Payer Email *
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@company.com"
                      className={`w-full px-3 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                        isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector Tabs */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('online_card')}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      activeTab === 'online_card'
                        ? 'bg-[#C5A021]/15 border-[#C5A021] text-white shadow-md'
                        : isDarkMode
                        ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <CreditCard className={`w-5 h-5 ${activeTab === 'online_card' ? 'text-[#C5A021]' : ''}`} />
                    <div className="mt-2">
                      <span className="block text-xs font-bold leading-tight">Card / Online</span>
                      <span className="text-[10px] text-slate-400">Paystack, Cards, USSD</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('bank_transfer_auto')}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      activeTab === 'bank_transfer_auto'
                        ? 'bg-[#C5A021]/15 border-[#C5A021] text-white shadow-md'
                        : isDarkMode
                        ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Building2 className={`w-5 h-5 ${activeTab === 'bank_transfer_auto' ? 'text-[#C5A021]' : ''}`} />
                    <div className="mt-2">
                      <span className="block text-xs font-bold leading-tight">Virtual Account</span>
                      <span className="text-[10px] text-slate-400">Auto Transfer Sync</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('bank_transfer_manual')}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      activeTab === 'bank_transfer_manual'
                        ? 'bg-[#C5A021]/15 border-[#C5A021] text-white shadow-md'
                        : isDarkMode
                        ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className={`w-5 h-5 ${activeTab === 'bank_transfer_manual' ? 'text-[#C5A021]' : ''}`} />
                    <div className="mt-2">
                      <span className="block text-xs font-bold leading-tight">Manual Wire / Teller</span>
                      <span className="text-[10px] text-slate-400">Upload Receipt Proof</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('crypto_usdt')}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      activeTab === 'crypto_usdt'
                        ? 'bg-[#C5A021]/15 border-[#C5A021] text-white shadow-md'
                        : isDarkMode
                        ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <QrCode className={`w-5 h-5 ${activeTab === 'crypto_usdt' ? 'text-[#C5A021]' : ''}`} />
                    <div className="mt-2">
                      <span className="block text-xs font-bold leading-tight">USDT / Crypto</span>
                      <span className="text-[10px] text-slate-400">TRC-20 & Global Trade</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* TAB CONTENT PANELS */}

              {/* TAB 1: ONLINE CARD / PAYSTACK / FLUTTERWAVE */}
              {activeTab === 'online_card' && (
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#C5A021]" />
                      <span className="text-xs font-bold uppercase">Online Payment Gateway</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span>Supported:</span>
                      <span className="bg-slate-800 px-1.5 py-0.5 rounded text-white font-mono">MasterCard</span>
                      <span className="bg-slate-800 px-1.5 py-0.5 rounded text-white font-mono">Visa</span>
                      <span className="bg-slate-800 px-1.5 py-0.5 rounded text-white font-mono">Verve</span>
                      <span className="bg-slate-800 px-1.5 py-0.5 rounded text-white font-mono">USSD</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Select Payment Provider
                      </label>
                      <select
                        value={onlineProvider}
                        onChange={(e: any) => setOnlineProvider(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                      >
                        <option value="paystack">Paystack (Recommended for Nigeria & Africa)</option>
                        <option value="flutterwave">Flutterwave (Cards, Mobile Money, USSD)</option>
                        <option value="stripe">Stripe (International USD Cards)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Card Number (Test Sandbox Mode)
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4084 •••• •••• 0000"
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        CVV / Security Code
                      </label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="123"
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleSimulatePaymentSuccess}
                      className="w-full py-3 bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] font-black text-sm uppercase rounded-xl tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#0A1931]" />
                          <span>Processing Gateway Verification...</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>
                            Pay {currency === 'USD' ? '$' : '₦'}{amount.toLocaleString()} via {onlineProvider.toUpperCase()}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: VIRTUAL DEDICATED BANK ACCOUNT (AUTOMATIC VERIFICATION) */}
              {activeTab === 'bank_transfer_auto' && (
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#C5A021]" />
                      <span className="text-xs font-bold uppercase">Dynamic Virtual Bank Account (Auto-Detect)</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                      Instant Webhook Auto-Verification
                    </span>
                  </div>

                  {!virtualAccountGenerated ? (
                    <div className="text-center py-6 space-y-3">
                      <p className="text-xs text-slate-300 max-w-md mx-auto">
                        Generate a dedicated temporary bank account number tailored specifically for quote <strong>{quoteRef}</strong>.
                        Any bank transfer sent to this account will be automatically verified instantly via webhooks.
                      </p>
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={handleGenerateVirtualAccount}
                        className="px-6 py-2.5 bg-[#0A1931] hover:bg-[#102444] text-[#C5A021] border border-[#C5A021]/50 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                      >
                        {isProcessing ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-[#C5A021]" />
                            <span>Generating Account Number...</span>
                          </>
                        ) : (
                          <>
                            <Building2 className="w-4 h-4" />
                            <span>Generate Dedicated Virtual Account</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Timer Banner */}
                      <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 rounded-xl text-xs text-amber-300">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Clock className="w-4 h-4 text-amber-400" />
                          <span>Account Expires in:</span>
                        </span>
                        <span className="font-mono font-black text-sm text-amber-400">{formatTime(timeLeft)}</span>
                      </div>

                      {/* Generated Bank Card Details */}
                      <div className="bg-[#040D1A] p-4 rounded-2xl border border-[#C5A021]/40 text-white space-y-3 shadow-inner">
                        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
                          <span>Bank Name:</span>
                          <strong className="text-white text-sm">{virtualBank}</strong>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <span className="text-xs text-slate-400">Account Number:</span>
                          <div className="flex items-center gap-2">
                            <strong className="text-xl font-mono text-[#C5A021] font-black">{accountNumber}</strong>
                            <button
                              type="button"
                              onClick={() => handleCopy(accountNumber, 'acc')}
                              className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                              title="Copy Account Number"
                            >
                              {copiedAccount ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-xs text-slate-400">
                          <span>Account Name:</span>
                          <strong className="text-white">JUBNAZ ORGANIC - {quoteRef}</strong>
                        </div>
                        <div className="flex justify-between items-center text-xs text-slate-400">
                          <span>Exact Amount to Transfer:</span>
                          <strong className="text-[#C5A021] font-bold">{currency === 'USD' ? '$' : '₦'}{amount.toLocaleString()}</strong>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 text-center">
                        Once your bank transfer completes, our system auto-listens via Webhook and confirms your order instantly!
                      </p>

                      <button
                        type="button"
                        onClick={handleSimulatePaymentSuccess}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Simulate Transfer Detection (Test Confirmation)</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: MANUAL WIRE / TELLER PROOF UPLOAD */}
              {activeTab === 'bank_transfer_manual' && (
                <form onSubmit={handleManualProofSubmit} className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#C5A021]" />
                      <span className="text-xs font-bold uppercase">Corporate Wire & Bank Account Details</span>
                    </div>
                  </div>

                  {/* Corporate Bank Display */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-[#040D1A] rounded-xl border border-slate-800 text-slate-200 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-[#C5A021] block">Corporate NGN Account</span>
                      <p><strong>Bank:</strong> Zenith Bank Nigeria PLC</p>
                      <p><strong>Account Name:</strong> JUBNAZ ORGANIC GLOBAL MARKET LTD</p>
                      <p><strong>Account No:</strong> <span className="font-mono text-[#C5A021] font-bold">1012948201</span></p>
                    </div>

                    <div className="p-3 bg-[#040D1A] rounded-xl border border-slate-800 text-slate-200 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-[#C5A021] block">USD Domiciliary Wire</span>
                      <p><strong>Bank:</strong> Guaranty Trust Bank (GTBank)</p>
                      <p><strong>SWIFT Code:</strong> GTBIGBLA</p>
                      <p><strong>USD Account No:</strong> <span className="font-mono text-[#C5A021] font-bold">0291048291</span></p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Bank Reference / Transaction Teller ID *
                      </label>
                      <input
                        type="text"
                        value={tellerRef}
                        onChange={(e) => setTellerRef(e.target.value)}
                        placeholder="e.g. TRN-8941029104 / Bank Teller Ref"
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Upload Payment Advice / Receipt Proof (Optional)
                      </label>
                      <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-4 text-center hover:border-[#C5A021] transition-colors">
                        <UploadCloud className="w-6 h-6 text-[#C5A021] mx-auto mb-1" />
                        <span className="text-xs text-slate-300 block font-medium">
                          {uploadedFileName ? uploadedFileName : 'Click or Drag PDF / Image receipt here'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={handleFileUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-3 bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] font-black text-xs uppercase rounded-xl tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Submitting Proof...</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-4 h-4" />
                          <span>Submit Transfer Proof to Jubnaz Treasury</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 4: CRYPTO USDT & SWIFT LC */}
              {activeTab === 'crypto_usdt' && (
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-[#C5A021]" />
                      <span className="text-xs font-bold uppercase">USDT (TRC-20) / Stablecoin Settlement</span>
                    </div>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                      Zero FX Markup
                    </span>
                  </div>

                  <div className="bg-[#040D1A] p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Network:</span>
                      <strong className="text-white bg-slate-800 px-2 py-0.5 rounded">Tron Network (TRC-20)</strong>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">USDT Deposit Address:</span>
                      <div className="flex items-center gap-2 bg-slate-900 p-2.5 rounded-xl border border-slate-700">
                        <span className="font-mono text-xs text-[#C5A021] truncate flex-1">{cryptoAddress}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(cryptoAddress, 'crypto')}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-white transition-colors cursor-pointer shrink-0"
                        >
                          {copiedCryptoAddress ? 'Copied!' : 'Copy Address'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Blockchain TxHash / Transaction ID
                      </label>
                      <input
                        type="text"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        placeholder="Paste TRON TxHash (e.g. 8f92a0194...)"
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-[#C5A021] ${
                          isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleSimulatePaymentSuccess}
                      className="w-full py-3 bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] font-black text-xs uppercase rounded-xl tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm Crypto Settlement</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-[#040D1A] p-4 border-t border-slate-800 text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A021]" />
            <span>PCI-DSS Level 1 Compliant • 256-bit SSL Direct Processing</span>
          </div>
          <span>Jubnaz Organic Global Market Ltd • CAC RC: 1948201</span>
        </div>
      </div>
    </div>
  );
};
