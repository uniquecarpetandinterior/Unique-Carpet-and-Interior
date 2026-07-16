import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, Clock, Map } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: 'wall-to-wall-carpet',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const errors = { name: '', phone: '', message: '' };

    if (!formData.name.trim()) {
      errors.name = 'Please provide your name';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Please provide a contact phone number';
      isValid = false;
    } else if (!/^[0-9+-\s]{10,15}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = 'Please write a brief query message';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);

    // Simulate sending progress
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleWhatsAppRedirect = () => {
    const text = `Hi Unique Carpet & Interior,\n` +
      `My Name: ${formData.name}\n` +
      `My Phone: ${formData.phone}\n` +
      `Product Interest: ${formData.product}\n` +
      `Message: ${formData.message}`;
    const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-transparent text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Get in touch
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Visit Our Lahore Showroom <span className="text-[#D4AF37] font-serif italic">or Contact Us</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            Ready to redesign your flooring, carpets, or curtains? Reach out to our customer care team or submit your details to schedule a free doorstep visit.
          </p>
        </div>

        {/* Bento-grid layouts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Contact Info Parameters & Map */}
          <div className="md:col-span-1 lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Business info Card */}
            <div className="bg-[#4B3621] text-white rounded-3xl p-6 md:p-8 border border-[#D4AF37]/20 shadow-xl relative overflow-hidden flex flex-col justify-between h-full">
              {/* Background amber flare */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl" />

              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold tracking-tight text-[#D4AF37] uppercase">{BUSINESS_INFO.name}</h3>
                  <p className="text-[10px] text-[#D4AF37]/80 font-mono uppercase tracking-widest mt-1">Fortress Stadium Askari I, Lahore</p>
                </div>

                <div className="space-y-4 text-xs md:text-sm">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[#D4AF37]/75 font-mono text-[10px] uppercase tracking-wider">Address</span>
                      <p className="text-stone-200 leading-normal mt-0.5">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[#D4AF37]/75 font-mono text-[10px] uppercase tracking-wider">Phone Calls</span>
                      <a href={`tel:${BUSINESS_INFO.phone}`} className="text-stone-200 font-bold hover:text-[#D4AF37] transition-colors mt-0.5 block">
                        {BUSINESS_INFO.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <MessageCircle className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[#D4AF37]/75 font-mono text-[10px] uppercase tracking-wider">WhatsApp</span>
                      <a href={BUSINESS_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors mt-0.5 block">
                        Send instant message
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[#D4AF37]/75 font-mono text-[10px] uppercase tracking-wider">Email Address</span>
                      <a href={`mailto:${BUSINESS_INFO.email}`} className="text-stone-200 hover:text-[#D4AF37] transition-colors mt-0.5 block truncate">
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Timings */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                      <Clock className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[#D4AF37]/75 font-mono text-[10px] uppercase tracking-wider">Showroom Timings</span>
                      <p className="text-stone-200 mt-0.5">11:00 AM - 9:00 PM <span className="text-stone-400 font-light">(Mon - Sat)</span></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Little Footer message */}
              <div className="border-t border-white/10 pt-5 mt-6 text-[11px] text-stone-300 font-light leading-relaxed">
                We also arrange customized site inspection visits in neighboring cities of Lahore like Sheikhupura, Kasur, and Gujranwala.
              </div>

            </div>

          </div>

          {/* Right: Dynamic Interactive Form & Embed Map */}
          <div className="md:col-span-1 lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Interactive form panel */}
            <div className="bg-white/40 backdrop-blur-xl border border-white/60 rounded-3xl p-6 md:p-8 shadow-sm h-full flex flex-col justify-between">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4.5">
                  <h3 className="font-sans text-xl font-bold text-[#4B3621] mb-1">Send a Message</h3>
                  <p className="text-xs text-[#5D554E] font-light mb-4">We will revert with quotes and catalogs within 2 hours.</p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <span className="block text-xs font-semibold text-[#4B3621] mb-1">Your Full Name *</span>
                      <input
                        type="text"
                        placeholder="e.g. Mian Ahmed"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-white/50 border rounded-xl px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-1 ${
                          formErrors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-stone-200/60 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20'
                        }`}
                      />
                      {formErrors.name && <p className="text-red-500 text-[10px] font-semibold mt-1 font-mono">{formErrors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <span className="block text-xs font-semibold text-[#4B3621] mb-1">Phone / WhatsApp *</span>
                      <input
                        type="text"
                        placeholder="e.g. +92 336 4524519"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full bg-white/50 border rounded-xl px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-1 ${
                          formErrors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-stone-200/60 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20'
                        }`}
                      />
                      {formErrors.phone && <p className="text-red-500 text-[10px] font-semibold mt-1 font-mono">{formErrors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <span className="block text-xs font-semibold text-[#4B3621] mb-1">Email Address</span>
                      <input
                        type="email"
                        placeholder="e.g. email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/50 border border-stone-200/60 rounded-xl px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/20"
                      />
                    </div>

                    {/* Product Selection */}
                    <div>
                      <span className="block text-xs font-semibold text-[#4B3621] mb-1">Product Interested In *</span>
                      <select
                        value={formData.product}
                        onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                        className="w-full bg-white/50 border border-stone-200/60 rounded-xl px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/20 font-medium"
                      >
                        <option value="wall-to-wall-carpet">Wall-to-Wall Carpets</option>
                        <option value="area-rugs">Premium Area Rugs</option>
                        <option value="prayer-rugs">Prayer Rugs (Saf)</option>
                        <option value="artificial-grass">Artificial Grass Turf</option>
                        <option value="wooden-flooring">Wooden Flooring</option>
                        <option value="vinyl-flooring">Vinyl Flooring</option>
                        <option value="carpet-tiles">Carpet Tiles</option>
                        <option value="curtains">Bespoke Curtains</option>
                        <option value="blinds">Modern Window Blinds</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <span className="block text-xs font-semibold text-[#4B3621] mb-1">Your Message / Query *</span>
                    <textarea
                      rows={3}
                      placeholder="Please specify approximate sizes or your design requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full bg-white/50 border rounded-xl px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-1 ${
                        formErrors.message ? 'border-red-500 focus:ring-red-500/20' : 'border-stone-200/60 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20'
                      }`}
                    />
                    {formErrors.message && <p className="text-red-500 text-[10px] font-semibold mt-1 font-mono">{formErrors.message}</p>}
                  </div>

                  {/* Submit buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="flex-grow flex items-center justify-center gap-2 bg-[#4B3621] hover:bg-[#362718] disabled:bg-stone-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer border border-[#D4AF37]/20"
                    >
                      <Send className="w-4 h-4 text-[#D4AF37]" />
                      {isSending ? 'Sending Inquiry...' : 'Submit Contact Inquiry'}
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-white/10" />
                      Inquire on WhatsApp
                    </button>
                  </div>
                </form>
              ) : (
                /* Submission success state */
                <div className="flex flex-col items-center justify-center text-center p-8 space-y-5 h-full">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-bold text-[#4B3621]">Inquiry Submitted Successfully!</h3>
                    <p className="text-xs text-[#5D554E] font-light max-w-sm mt-1.5 leading-relaxed">
                      Thank you, <strong className="text-[#2D241E] font-semibold">{formData.name}</strong>. Your interest in <strong className="text-[#2D241E] font-semibold">{formData.product.replace(/-/g, ' ')}</strong> has been registered. Our representative Zahid Ahmed will call you shortly.
                    </p>
                  </div>
                  <div className="w-full max-w-sm bg-white/50 p-4 border border-stone-200/60 rounded-2xl space-y-2 text-left">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">Inquiry Recap</span>
                    <div className="text-xs text-[#5D554E] space-y-1 font-light">
                      <p>• Category: <strong className="text-[#4B3621] font-semibold capitalize">{formData.product.replace(/-/g, ' ')}</strong></p>
                      <p>• Phone: <strong className="text-[#4B3621] font-semibold">{formData.phone}</strong></p>
                      <p>• Message: <span className="italic">"{formData.message}"</span></p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
                    <button
                      onClick={handleWhatsAppRedirect}
                      className="flex-grow flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wide transition-colors"
                    >
                      <MessageCircle className="w-4.5 h-4.5" />
                      Forward to WhatsApp for instant catalogs
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', product: 'wall-to-wall-carpet', message: '' });
                      }}
                      className="border border-stone-200 hover:bg-stone-50 text-[#5D554E] font-semibold py-3 px-5 rounded-xl text-xs transition-colors"
                    >
                      Send another query
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Embedded Map Section Card */}
        <div className="mt-8 bg-white/40 backdrop-blur-xl border border-white/60 p-4 rounded-3xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-2 pb-3 border-b border-stone-200/40 mb-3">
            <Map className="w-5 h-5 text-[#D4AF37]" />
            <h4 className="font-sans text-xs uppercase tracking-widest font-bold text-[#4B3621]">Interactive Location Map</h4>
          </div>
          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-stone-200/40 relative">
            <iframe
              src={BUSINESS_INFO.mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Unique Carpet & Interior Fortress Stadium Showroom Map"
            />
          </div>
        </div>

      </div>

      {/* Floating WhatsApp Action Button */}
      <a
        href={BUSINESS_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 group transition-all duration-300 hover:scale-105"
        title="WhatsApp Unique Carpet"
      >
        <MessageCircle className="w-6 h-6 fill-white/10" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs tracking-wide uppercase font-sans whitespace-nowrap">
          WhatsApp Chat
        </span>
      </a>
    </section>
  );
}
