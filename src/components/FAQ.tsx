import React, { useState, useMemo } from 'react';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const list = new Set(FAQS.map((f) => f.category));
    return ['All', ...Array.from(list)];
  }, []);

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return FAQS;
    return FAQS.filter((faq) => faq.category === selectedCategory);
  }, [selectedCategory]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-transparent text-[#2D241E] relative">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Frequently Asked Questions
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Clear Answers <span className="text-[#D4AF37] font-serif italic">to Your Queries</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            Everything you need to know about purchasing carpets, laminates, luxury vinyl (SPC), scheduling measurements, and professional installation in Lahore.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenFaqId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#4B3621] text-[#D4AF37] shadow-md shadow-stone-950/10'
                  : 'bg-white/40 backdrop-blur-md hover:bg-white/75 text-[#4B3621] border border-white/60 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = faq.id === openFaqId;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-[#D4AF37] bg-white/60 backdrop-blur-md shadow-md'
                    : 'border-white/50 bg-white/40 backdrop-blur-sm hover:bg-white/60'
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4.5 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-sans text-sm md:text-base font-bold text-[#4B3621] flex items-center gap-2.5">
                    <HelpCircle className={`w-4.5 h-4.5 flex-shrink-0 ${isOpen ? 'text-[#D4AF37]' : 'text-stone-400'}`} />
                    {faq.question}
                  </span>
                  <span className={`p-1 rounded-full transition-colors ${isOpen ? 'bg-[#D4AF37]/15 text-[#D4AF37]' : 'bg-stone-100 text-stone-400'}`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Animated Body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6 border-t border-stone-200/40 text-xs md:text-sm text-[#5D554E] font-medium leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick bottom callout */}
        <div className="text-center mt-12 p-6 bg-white/40 backdrop-blur-md border border-white/60 rounded-2xl max-w-xl mx-auto shadow-sm">
          <p className="text-xs text-[#5D554E] font-light">
            Still have an unanswered question about flooring sizes, specifications, or pricing estimates?
          </p>
          <a
            href="https://wa.me/923364524519?text=Hi%20Unique%20Carpet%2C%20I%20have%20some%20questions%20regarding%20installations."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:text-[#c09d30] font-bold tracking-wider uppercase font-sans mt-2.5"
          >
            Ask us on WhatsApp →
          </a>
        </div>

      </div>
    </section>
  );
}
