import { useState } from 'react';
import { BLOGS } from '../data';
import { BlogPost } from '../types';
import { Calendar, User, Clock, ArrowRight, X, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Blog() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-transparent text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Interior Insights
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Styling Tips & <span className="text-[#D4AF37] font-serif italic">Flooring Guides</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            Written by experts. Read the latest trends in Wooden Flooring Lahore, drapery styling secrets, and loop carpets to keep your spaces modern, warm, and highly functional.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOGS.map((blog) => (
            <motion.article
              key={blog.id}
              whileHover={{ y: -6 }}
              className="bg-white/40 backdrop-blur-xl border border-white/60 shadow-md hover:shadow-xl hover:bg-white/60 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col h-full group"
            >
              {/* Blog Thumbnail */}
              <div className="relative h-56 overflow-hidden bg-stone-100">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-[#4B3621]/95 text-[#D4AF37] text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg border border-[#D4AF37]/15 shadow">
                  {blog.category}
                </span>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta details line */}
                <div className="flex items-center gap-4 text-[11px] text-[#5D554E] font-bold font-sans mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {blog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {blog.readTime}
                  </span>
                </div>

                <h3 className="font-sans text-lg font-bold text-[#4B3621] leading-snug group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-[#5D554E] text-xs md:text-sm font-light mt-3 line-clamp-3 leading-relaxed flex-grow">
                  {blog.excerpt}
                </p>

                {/* Arrow CTA */}
                <button
                  onClick={() => setActivePost(blog)}
                  className="mt-6 border-t border-stone-150 pt-4 w-full flex items-center justify-between text-xs font-bold text-[#2D241E] group-hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <span className="uppercase tracking-wider">Read Full Article</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform text-[#D4AF37]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      {/* Blog Detail Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-md p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white/95 backdrop-blur-2xl text-[#2D241E] border border-white/85 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#4B3621] text-[#D4AF37] hover:bg-[#362718] transition-colors shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Large Image Header */}
              <div className="relative h-64 sm:h-80 overflow-hidden bg-stone-100">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-[#4B3621] text-[#D4AF37] text-xs uppercase font-sans px-3 py-1.5 rounded-lg font-bold border border-[#D4AF37]/20 shadow">
                  {activePost.category}
                </span>
              </div>

              {/* Content Body Layout */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#5D554E] font-semibold border-b border-stone-100 pb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                    By {activePost.author}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {activePost.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {activePost.readTime}
                  </span>
                </div>

                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#4B3621] leading-tight">
                  {activePost.title}
                </h3>

                {/* Substantive text reading */}
                <div className="text-[#5D554E] text-sm sm:text-base leading-relaxed font-light space-y-4">
                  <p className="font-semibold text-[#4B3621] italic">
                    "{activePost.excerpt}"
                  </p>
                  <p>
                    {activePost.content}
                  </p>
                  <p>
                    Designing elegant homes in Lahore means coordinating patterns and texture density with local conditions. High dust levels during dry seasons require carpet materials that trap debris without staining, while high heat demands flooring panels that do not warp or fade. Our collections are fully customized to deliver top insulation values, robust click locks, and deep luxury weave.
                  </p>
                </div>

                {/* Action Footer */}
                <div className="pt-6 border-t border-stone-150 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#4B3621] font-bold">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    Need direct consultation?
                  </div>
                  <a
                    href={`https://wa.me/923364524519?text=Hi%20Unique%20Carpet%2C%20I'd%20like%20to%20get%20more%20details%20and%20consultation%20related%20to%20your%20article%3A%20${encodeURIComponent(activePost.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-[#4B3621] hover:bg-[#362718] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wide transition-all shadow border border-[#D4AF37]/15"
                  >
                    Discuss With Zahid Ahmed
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </a>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
