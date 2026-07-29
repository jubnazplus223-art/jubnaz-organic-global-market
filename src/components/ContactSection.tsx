import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { ContactFormData } from '../types';
import { sendContactMessage } from '../services/emailService';
import { MapPin, Phone, Mail, Clock, Send, RotateCcw, CheckCircle2, AlertCircle, Building, MessageSquare } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  isDarkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ isDarkMode }) => {
  const initialForm: ContactFormData = {
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    commodityOfInterest: 'Cashew Nuts'
  };

  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errorMsg) setErrorMsg(null);
  };

  const handleClear = () => {
    setFormData(initialForm);
    setSubmitSuccess(null);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setErrorMsg(null);

    // Form Validation
    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (!formData.subject.trim()) {
      setErrorMsg('Please enter a subject.');
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg('Please enter your message.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await sendContactMessage(formData);
      if (res.success) {
        setSubmitSuccess(res.message);
        setFormData(initialForm);
      } else {
        setErrorMsg('Failed to send message. Please try again or call us directly.');
      }
    } catch (err) {
      setErrorMsg('An error occurred while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`py-16 sm:py-24 transition-colors ${
      isDarkMode ? 'bg-[#060E1A] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-block px-4 py-1.5 bg-[#C5A021]/15 text-[#C5A021] rounded-full text-xs font-extrabold uppercase tracking-widest border border-[#C5A021]/30">
            Get in Touch
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#0A1931]'
          }`}>
            Contact Our FCT Abuja Desk
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Whether you need bulk cashew nut supplies, palm kernel produce, or contract commodity sourcing, our trade experts are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details & Google Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#0A1931] border-2 border-[#C5A021]/40 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
              <h3 className="text-2xl font-black text-white flex items-center gap-2">
                <Building className="w-6 h-6 text-[#C5A021]" />
                <span>Corporate Headquarters</span>
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <MapPin className="w-5 h-5 text-[#C5A021] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block">Business Address</span>
                    <p className="text-white mt-0.5">{COMPANY_INFO.address}</p>
                    <p className="text-[#C5A021] text-[11px] mt-0.5 font-semibold">{COMPANY_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-300 block">Direct Mobile & WhatsApp</span>
                      <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2 py-0.5 rounded-full border border-emerald-500/30">
                        Online
                      </span>
                    </div>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C5A021] hover:text-emerald-400 font-extrabold text-base block mt-0.5 transition-colors flex items-center gap-1.5"
                    >
                      <span>{COMPANY_INFO.phone}</span>
                      <span className="text-xs text-slate-400 font-normal">(Click to chat)</span>
                    </a>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Direct WhatsApp trade desk line available 24/7 for export orders & inquiries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Mail className="w-5 h-5 text-[#C5A021] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block">Email Inquiry</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-[#C5A021] block mt-0.5">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Clock className="w-5 h-5 text-[#C5A021] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block">Business Hours</span>
                    <p className="text-slate-300 mt-0.5">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Interactive Google Map Placeholder */}
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-300 dark:border-slate-800 shadow-md relative bg-slate-900 h-52 sm:h-64">
              <iframe
                title="JUBNAZ Organic Global Market Ltd Location FCT Abuja"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126093.81882046892!2d7.382098007238214!3d9.057852332159074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0bac6d2c499d%3A0xe21d8b67f10b2a8f!2sAbuja%2C%20Federal%20Capital%20Territory%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-150 grayscale-20"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#0A1931]/95 border border-[#C5A021] text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A021] shrink-0" />
                <span className="truncate">Central Business District, FCT Abuja</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-10 rounded-3xl border shadow-xl relative ${
              isDarkMode ? 'bg-[#0B182E] border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="mb-8">
                <h3 className={`text-2xl font-black ${
                  isDarkMode ? 'text-white' : 'text-[#0A1931]'
                }`}>
                  Send Us a Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Fill out the form below for commodity inquiries, bulk export quotes, or partnerships.
                </p>
              </div>

              {/* Success Alert */}
              {submitSuccess && (
                <div className="mb-6 p-4 bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 rounded-2xl flex items-start gap-3 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                    <p className="text-xs mt-0.5">{submitSuccess}</p>
                  </div>
                </div>
              )}

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-6 p-4 bg-rose-500/10 border-2 border-rose-500/40 text-rose-700 dark:text-rose-300 rounded-2xl flex items-start gap-3 animate-in fade-in duration-300">
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Validation Error</h4>
                    <p className="text-xs mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. name@company.com"
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +234 800 000 0000"
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                      Product / Service of Interest
                    </label>
                    <select
                      name="commodityOfInterest"
                      value={formData.commodityOfInterest}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-700 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="Raw Cashew Nuts (RCN)">Supply of Cashew Nuts</option>
                      <option value="Palm Kernel Produce">Palm Kernel Produce & Oil</option>
                      <option value="Sesame Seeds">Organic Sesame Seeds</option>
                      <option value="Dried Split Ginger">Dried Split Ginger</option>
                      <option value="Bulk Agricultural Export">Bulk Agricultural Export</option>
                      <option value="Farm Sourcing">Contract Farm Sourcing</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Bulk Cashew Nut Supply Quote Request"
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide details about your required commodity specifications, destination port, or expected tonnage..."
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#C5A021] transition-colors ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                    required
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-extrabold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2 uppercase transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Clear Form</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-[#C5A021] hover:bg-[#D4AF28] text-[#0A1931] px-8 py-3.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-950/20 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
