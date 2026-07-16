import { useState, useMemo } from 'react';
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data';
import { Eye, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ image: string; title: string; location: string } | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="py-24 bg-transparent text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Visual Showroom
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Installation <span className="text-[#D4AF37] font-serif italic">Inspiration Gallery</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            Real photos from our premium project archives in Lahore. Browse actual setups of luxurious wall-to-wall carpets, clean wooden boards, modern curtains, and beautiful mosque layouts.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#4B3621] text-[#D4AF37] shadow-md'
                  : 'bg-white/40 backdrop-blur-md hover:bg-white/75 text-[#4B3621] border border-white/60 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-stone-100 border border-white/60 shadow-sm cursor-pointer"
                onClick={() => setLightboxImage({ image: item.image, title: item.title, location: item.location })}
              >
                {/* Image Element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5" />

                {/* Always-on subtle info card on mobile / hover overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#4B3621]/90 backdrop-blur-md border border-[#D4AF37]/20 p-4 rounded-xl text-white transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] uppercase tracking-wider font-sans text-[#D4AF37] font-bold">
                    {item.category}
                  </span>
                  <h3 className="font-sans text-sm font-bold text-white mt-1 truncate">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#E5E1DA] mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Quick view floating eye icon */}
                <div className="absolute top-4 right-4 bg-white/95 text-stone-900 p-2.5 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#D4AF37] hover:text-white">
                  <Eye className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-md p-4 flex items-center justify-center cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#4B3621] text-[#D4AF37] hover:bg-[#362718] cursor-pointer shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Wrapper */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col space-y-4"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-stone-900">
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-[#4B3621]/95 backdrop-blur-md border border-[#D4AF37]/20 p-4 rounded-xl text-white text-left shadow-xl">
                <h3 className="font-sans text-lg md:text-xl font-bold text-[#D4AF37]">{lightboxImage.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-[#E5E1DA] mt-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>{lightboxImage.location}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
