import { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  // Helper to dynamically resolve Lucide icon components
  const renderIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <LucideIcons.Sparkles className="w-6 h-6" />;
  };

  return (
    <section id="services" className="py-24 bg-transparent text-[#2D241E] relative overflow-hidden">
      {/* Decorative vector meshes */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.03),transparent_50%)] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Professional Workmanship
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Our Installation & <span className="text-[#D4AF37] font-serif italic">Custom Services</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            We do not just sell materials; we build spaces. Our certified craftsmen ensure your carpet tiles, luxury artificial grass, and wooden flooring are laid down flawlessly with specialized tools.
          </p>
        </div>

        {/* Dynamic layout: Left side tabs, Right side focus details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left: Interactive List / Tabs of Services */}
          <div className="md:col-span-1 lg:col-span-5 space-y-3">
            {SERVICES.map((srv) => {
              const isActive = srv.id === activeServiceId;
              return (
                <div
                  key={srv.id}
                  onClick={() => setActiveServiceId(srv.id)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                    isActive
                      ? 'bg-[#4B3621] text-white border-[#4B3621] shadow-lg shadow-[#4B3621]/15'
                      : 'bg-white/40 backdrop-blur-md hover:bg-white/75 border-white/60 text-[#2D241E]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#D4AF37] text-white' : 'bg-[#D4AF37]/15 text-[#D4AF37]'
                    }`}>
                      {renderIcon(srv.icon)}
                    </div>
                    <div>
                      <h3 className="font-sans text-sm md:text-base font-bold">{srv.title}</h3>
                      <p className={`text-[11px] font-light truncate max-w-[200px] sm:max-w-xs ${
                        isActive ? 'text-[#E5E1DA]' : 'text-[#5D554E]'
                      }`}>
                        {srv.description}
                      </p>
                    </div>
                  </div>
                  <LucideIcons.ChevronRight className={`w-5 h-5 transition-transform ${
                    isActive ? 'translate-x-1 text-[#D4AF37]' : 'text-stone-500 group-hover:text-stone-700'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Right: Detailed layout showing process steps and description */}
          <div className="md:col-span-1 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/45 backdrop-blur-xl border border-white/70 rounded-2xl p-6 md:p-8 shadow-2xl relative"
              >
                {/* Decorative background star */}
                <div className="absolute top-4 right-6 text-8xl font-sans font-black text-[#D4AF37]/5 select-none pointer-events-none">
                  ★
                </div>

                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                    {renderIcon(activeService.icon)}
                  </div>
                  <h3 className="font-sans text-xl md:text-2xl font-extrabold text-[#4B3621]">
                    {activeService.title}
                  </h3>
                </div>

                <p className="text-[#5D554E] text-sm md:text-base leading-relaxed font-light mb-8">
                  {activeService.details}
                </p>

                {/* Installation / Execution Steps list */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold font-sans mb-4 flex items-center gap-1.5">
                    <LucideIcons.Activity className="w-4 h-4" />
                    Our Step-by-Step Execution Process
                  </h4>
                  <div className="space-y-3">
                    {activeService.processSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 bg-white/50 p-3.5 rounded-lg border border-white/75 shadow-sm"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs flex items-center justify-center flex-shrink-0 font-bold border border-[#D4AF37]/35">
                          {index + 1}
                        </span>
                        <span className="text-xs md:text-sm text-[#2D241E] font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct service inquiry CTA */}
                <div className="mt-8 pt-6 border-t border-stone-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-[#5D554E] font-light">Need bespoke adjustments or a customized site measurement visit?</span>
                  <a
                    href={`https://wa.me/923364524519?text=Hi%20Unique%20Carpet%20%26%20Interior%2C%20I'd%20like%20to%20schedule%20a%20visit%20for%3A%20${encodeURIComponent(activeService.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c09d30] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wide transition-all shadow-md w-full sm:w-auto text-center justify-center"
                  >
                    <LucideIcons.MessageSquareQuote className="w-4 h-4" />
                    Book Free Assessment
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
