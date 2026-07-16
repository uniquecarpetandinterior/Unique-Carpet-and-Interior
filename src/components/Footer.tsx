import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data';
import { MapPin, Phone, Mail, ChevronRight, Send, CheckCircle } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setIsSubscribed(true);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-stone-950 text-stone-400 pt-20 pb-8 border-t border-amber-500/10 relative overflow-hidden">
      {/* Background radial accent flare */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer bento-grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-stone-900">
          
          {/* Col 1: Branding block */}
          <div className="md:col-span-1 lg:col-span-4 space-y-5">
            <div className="flex flex-col cursor-pointer" onClick={() => onNavClick('home')}>
              <span className="font-sans text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-1.5">
                UNIQUE <span className="text-amber-500 font-medium">CARPET</span>
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-amber-400 font-sans font-semibold -mt-1 uppercase">
                & Interior Solutions
              </span>
            </div>

            <p className="text-xs md:text-sm text-stone-400 leading-relaxed font-light">
              Lahore's premier hub for luxury carpets, drapes, laminates, and customizable interior designs. Sourced globally and fitted expertly in corporate hubs, masjids, and elite residential villas.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-stone-300 leading-normal">{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-stone-300 hover:text-amber-500 transition-colors font-bold">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-stone-300 hover:text-amber-500 transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation link lists */}
          <div className="md:col-span-1 lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-wider text-white font-bold font-mono">Quick Links</h4>
            <div className="flex flex-col space-y-2 text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About Company' },
                { id: 'products', label: 'Material Products' },
                { id: 'services', label: 'Custom Services' },
                { id: 'gallery', label: 'Inspiration Gallery' },
                { id: 'projects', label: 'Case Study Projects' },
                { id: 'faq', label: 'Help & FAQs' },
                { id: 'contact', label: 'Contact Details' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavClick(link.id)}
                  className="flex items-center gap-1 hover:text-amber-500 transition-colors text-left cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500/65" />
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: SEO Tag Categories */}
          <div className="md:col-span-1 lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-wider text-white font-bold font-mono">Our Specialties</h4>
            <div className="flex flex-col space-y-2 text-xs text-stone-400">
              <span className="hover:text-stone-300">• Carpet Shop Lahore</span>
              <span className="hover:text-stone-300">• Wall to Wall Carpet Lahore</span>
              <span className="hover:text-stone-300">• Wooden Flooring Lahore</span>
              <span className="hover:text-stone-300">• Vinyl Flooring Lahore</span>
              <span className="hover:text-stone-300">• Carpet Tiles Lahore</span>
              <span className="hover:text-stone-300">• Artificial Grass Lahore</span>
              <span className="hover:text-stone-300">• Curtains Lahore</span>
              <span className="hover:text-stone-300">• Interior Design Lahore</span>
            </div>
          </div>

          {/* Col 4: Newsletter Subscription */}
          <div className="md:col-span-1 lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-wider text-white font-bold font-mono">Newsletter Subscription</h4>
            <p className="text-xs text-stone-400 leading-normal font-light">
              Subscribe to get seasonal design catalogs and pricing drops on wall-to-wall carpets and laminates.
            </p>

            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex items-center bg-stone-900 border border-stone-850 rounded-xl px-2.5 py-1.5 focus-within:border-amber-500 transition-colors">
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-0 text-stone-200 placeholder-stone-550 focus:outline-none text-xs px-2.5"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-stone-950 p-2 rounded-lg transition-colors cursor-pointer"
                    title="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-xl flex items-center gap-2 text-xs text-amber-400">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>Subscription recorded! Thank you.</span>
              </div>
            )}
            
            <div className="pt-2 flex items-center gap-2.5">
              <span className="inline-flex items-center text-[10px] bg-amber-500/15 text-amber-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                <CheckCircle className="w-2.5 h-2.5 mr-1" /> ISO 9001 Sourced
              </span>
            </div>
          </div>

        </div>

        {/* Lower footer copyright details */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 font-mono gap-4">
          <p>© {currentYear} Unique Carpet & Interior, Lahore. All Rights Reserved.</p>
          <p className="text-stone-600">
            Showroom: Fortress Stadium Askari I, Lahore, Pakistan. Developed with absolute precision.
          </p>
        </div>

      </div>
    </footer>
  );
}
