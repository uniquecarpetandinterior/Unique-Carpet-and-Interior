import { Phone, MessageCircle, ArrowRight, ShieldCheck, Award, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenQuote: () => void;
  onExploreProducts: () => void;
}

export default function Hero({ onOpenQuote, onExploreProducts }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#F9F6F2]"
    >
      {/* Background Image with elegant luxury light ivory overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroBg}
          alt="Luxury Carpet and Interior Lahore Lounge"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6F2] via-[#F9F6F2]/90 to-[#F9F6F2]/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9F6F2] via-transparent to-[#F9F6F2]/40 z-10" />
      </div>

      {/* Decorative Warm Golden Light Glows */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-[#D4AF37]/10 blur-[130px] pointer-events-none z-10" />
      <div className="absolute bottom-10 right-10 w-[45vw] h-[45vw] rounded-full bg-[#4B3621]/5 blur-[160px] pointer-events-none z-10" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 z-20 w-full">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Hero text content */}
          <div className="md:col-span-1 lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8">
            
            {/* Elegant luxury tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-xs text-[#D4AF37] font-bold tracking-widest uppercase font-sans"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Lahore's Premier Interior Studio
            </motion.div>

            {/* Main Premium Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-[#2D241E] leading-[1.1] md:leading-[1.15]"
            >
              Premium <span className="font-serif italic font-semibold text-[#4B3621]">Carpets</span> & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4B3621] via-[#D4AF37] to-[#4B3621]">
                Interior Solutions
              </span> <br />
              in Lahore
            </motion.h1>

            {/* Descriptive subhead */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#5D554E] text-base sm:text-lg md:text-xl max-w-xl font-light leading-relaxed"
            >
              Transform your home, office, hotel, or commercial space with premium wall-to-wall carpets, SPC flooring, luxury rugs, curtains, and custom blinds. Crafting excellence in Lahore since 1998.
            </motion.p>

            {/* Dual CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onOpenQuote}
                className="flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#c09d30] text-white font-bold px-10 py-4 rounded-xl text-sm md:text-base shadow-xl shadow-[#D4AF37]/25 hover:scale-105 transition-all duration-300 cursor-pointer uppercase tracking-widest"
              >
                Get Free Quote
                <ArrowRight className="w-4.5 h-4.5" />
              </button>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/60 backdrop-blur-md border border-white/80 hover:bg-white/80 text-[#4B3621] font-bold px-10 py-4 rounded-xl text-sm md:text-base shadow-lg shadow-stone-900/5 transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600 fill-emerald-600/10" />
                WhatsApp Now
              </a>
            </motion.div>

            {/* Fast Value Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#4B3621]/15 w-full text-xs font-semibold text-[#5D554E]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                <span>Genuine Imported Products</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                <span>Professional Installation Included</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                <span>Free Doorstep Consultation</span>
              </div>
            </motion.div>
          </div>

          {/* Quick interactive visual element / highlight side panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:col-span-1 lg:col-span-5 hidden md:flex flex-col space-y-4"
          >
            <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-6 rounded-2xl shadow-xl shadow-stone-900/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl -mr-16 -mt-16" />
              
              <h3 className="font-serif text-xl font-bold italic text-[#4B3621] mb-1">Our Core Specialties</h3>
              <p className="text-xs text-[#5D554E] mb-4 font-medium">Providing the highest quality materials in Punjab</p>

              <div className="space-y-2.5">
                {[
                  { name: "Wall-to-Wall Carpets", count: "150+ designs" },
                  { name: "Wooden Flooring Lahore", count: "Imported AC4/AC5 grade" },
                  { name: "Vinyl Flooring Lahore", count: "100% Waterproof SPC & LVT" },
                  { name: "Curtains & Zebra Blinds", count: "Fully Customized Fabrics" },
                  { name: "Artificial Grass Lahore", count: "Four-tone realistic thatch" }
                ].map((spec, index) => (
                  <div
                    key={index}
                    onClick={onExploreProducts}
                    className="flex justify-between items-center p-3 rounded-xl bg-white/50 hover:bg-white/80 border border-white/60 hover:border-[#D4AF37]/25 transition-all cursor-pointer text-xs text-[#2D241E] shadow-sm font-semibold"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      {spec.name}
                    </span>
                    <span className="text-[#D4AF37] font-mono text-[10px] uppercase font-bold bg-[#D4AF37]/10 px-2 py-0.5 rounded-full">{spec.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro banner for quick trust metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-4 rounded-2xl text-center shadow-md shadow-stone-900/5">
                <span className="block text-2xl font-serif italic font-bold text-[#D4AF37]">25+</span>
                <span className="text-[10px] text-[#4B3621] uppercase tracking-wider font-bold font-sans">Years Experience</span>
              </div>
              <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-4 rounded-2xl text-center shadow-md shadow-stone-900/5">
                <span className="block text-2xl font-serif italic font-bold text-[#D4AF37]">2,500+</span>
                <span className="text-[10px] text-[#4B3621] uppercase tracking-wider font-bold font-sans">Happy Clients</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
