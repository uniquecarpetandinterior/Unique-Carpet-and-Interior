import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeTestimonial = TESTIMONIALS[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-transparent text-[#2D241E] relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[30vw] h-[30vw] rounded-full bg-[#E5E1DA]/40 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Client Reviews
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            What Lahore Says <span className="text-[#D4AF37] font-serif italic">About Us</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            From mosque committee presidents to leading interior designers in Gulberg, our clients rely on us for elite imported materials and seamless, timely installations.
          </p>
        </div>

        {/* Carousel/Focus Testimonial Layout */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/45 backdrop-blur-xl border border-white/65 p-8 md:p-12 rounded-3xl shadow-xl relative flex flex-col justify-between"
            >
              {/* Giant quote decorator */}
              <div className="absolute top-6 right-8 text-[#D4AF37]/10 select-none pointer-events-none">
                <Quote className="w-16 h-16 transform rotate-180" />
              </div>

              {/* Star Ratings Row */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < activeTestimonial.rating
                        ? 'text-[#D4AF37] fill-[#D4AF37]'
                        : 'text-stone-300'
                    }`}
                  />
                ))}
              </div>

              {/* Content Body */}
              <blockquote className="text-[#2D241E] text-base md:text-lg lg:text-xl font-light italic leading-relaxed mb-8">
                "{activeTestimonial.content}"
              </blockquote>

              {/* User Bio and details */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 border-t border-stone-200/40">
                <div className="flex items-center gap-4">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-sans text-base font-bold text-[#4B3621] flex items-center gap-1.5">
                      {activeTestimonial.name}
                      <span className="inline-flex items-center text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono border border-emerald-100">
                        <CheckCircle className="w-2.5 h-2.5 mr-0.5" /> Verified
                      </span>
                    </h4>
                    <span className="text-xs text-[#5D554E] font-light block mt-0.5">
                      {activeTestimonial.role} • <strong className="text-[#4B3621] font-semibold">{activeTestimonial.location}</strong>
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-[#5D554E] font-mono font-medium sm:text-right">
                  Transaction Date: {activeTestimonial.date}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Slider Navigation Buttons */}
          <div className="flex justify-center sm:justify-between items-center gap-4 mt-8 sm:mt-0 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:left-0 sm:right-0 sm:px-2 z-20">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-stone-200/50 bg-white/60 hover:bg-white/90 text-[#2D241E] hover:border-[#D4AF37] shadow-md transition-all sm:-ml-6 cursor-pointer"
              title="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-stone-200/50 bg-white/60 hover:bg-white/90 text-[#2D241E] hover:border-[#D4AF37] shadow-md transition-all sm:-mr-6 cursor-pointer"
              title="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Dots indicators */}
        <div className="flex justify-center gap-2.5 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
