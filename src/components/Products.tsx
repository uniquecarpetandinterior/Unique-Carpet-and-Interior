import { useState, useMemo } from 'react';
import { Search, ShoppingBag, Eye, X, MessageCircle, Info, Layers } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProductsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Products({ searchQuery, onSearchChange }: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const categories = useMemo(() => {
    const list = new Set(PRODUCTS.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.longDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="products" className="py-24 bg-transparent text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Our Premium Catalog
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Exclusive Floorings & <span className="text-[#D4AF37] font-serif italic">Interior Materials</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            Sourced globally and installed professionally. Explore our collection of premium Wall to Wall Carpet, Laminate Wooden Flooring, Waterproof Vinyl Flooring (SPC), and customized Curtains in Lahore.
          </p>
        </div>

        {/* Live Controls: Category Filters + Search Bar */}
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-white/40 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-sm mb-12">
          
          {/* Custom Styled Filter Tabs */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4B3621] text-[#D4AF37] shadow-md'
                    : 'bg-white/60 hover:bg-white/90 text-[#4B3621] border border-white/50 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Inline Local Search Input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#4B3621]/70" />
            <input
              type="text"
              placeholder="Search carpets, wooden floor, SPC, drapes..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/70 border border-stone-200 focus:border-[#D4AF37] rounded-xl text-[#2D241E] text-sm placeholder-stone-400 focus:outline-none transition-colors shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Search Results count indicator */}
        {searchQuery && (
          <div className="text-sm text-[#5D554E] mb-8 font-light italic">
            Found {filteredProducts.length} results matching "{searchQuery}"
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                whileHover={{ y: -6 }}
                className="bg-white/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/60 shadow-md hover:shadow-xl hover:bg-white/60 transition-all duration-300 flex flex-col h-full group"
              >
                {/* Image Container with Hover zoom */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Accent Badge */}
                  <span className="absolute top-4 left-4 bg-[#4B3621]/90 backdrop-blur-sm text-[#D4AF37] text-[10px] uppercase font-bold tracking-wider px-2.5 py-1.5 rounded-lg border border-[#D4AF37]/20 shadow">
                    {product.category}
                  </span>

                  {/* Popular Indicator */}
                  {product.isPopular && (
                    <span className="absolute top-4 right-4 bg-[#D4AF37] text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1.5 rounded-lg shadow font-sans">
                      Best Seller
                    </span>
                  )}

                  {/* Quick Action Overlay on image */}
                  <div className="absolute inset-0 bg-[#4B3621]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setActiveProduct(product)}
                      className="bg-white hover:bg-[#F9F6F2] text-[#4B3621] px-4 py-2 rounded-xl shadow-lg transition-all scale-95 group-hover:scale-100 duration-300 flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#D4AF37]" />
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Card Info Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-sans text-xl font-bold text-[#4B3621] group-hover:text-[#D4AF37] transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-[#5D554E] text-sm font-light mt-2 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-stone-150 flex items-center justify-between text-xs font-semibold text-[#5D554E]">
                    <span>Est. Price Range</span>
                    <span className="text-[#D4AF37] font-extrabold text-sm">{product.priceRange}</span>
                  </div>

                  {/* Bullet features previews */}
                  <div className="mt-4 space-y-1.5 flex-grow">
                    {product.features.slice(0, 2).map((feat, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs text-[#5D554E] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Primary card button */}
                  <button
                    onClick={() => setActiveProduct(product)}
                    className="mt-6 w-full py-3 px-4 bg-[#4B3621] hover:bg-[#362718] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Info className="w-4 h-4 text-[#D4AF37]" />
                    Product Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty Search Fallback */
          <div className="bg-white/40 backdrop-blur-md border border-white/60 p-12 rounded-2xl text-center max-w-md mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12 text-[#4B3621]/40 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#4B3621] mb-1">No products found</h3>
            <p className="text-sm text-[#5D554E] font-light mb-6">
              We couldn't find any products matching your query. Try searching for "carpet", "flooring", or clear the query.
            </p>
            <button
              onClick={() => {
                onSearchChange('');
                setSelectedCategory('All');
              }}
              className="bg-[#4B3621] text-white text-xs font-semibold uppercase px-6 py-2.5 rounded-xl transition-all hover:bg-[#D4AF37]"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Interactive Detail Modal Overlays */}
      <AnimatePresence>
        {activeProduct && (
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
              className="bg-white/95 backdrop-blur-2xl text-[#2D241E] border border-white/85 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#4B3621] text-[#D4AF37] hover:bg-[#362718] transition-colors shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
                {/* Product Large Image & Badges */}
                <div className="relative rounded-xl overflow-hidden h-72 md:h-full min-h-[250px] bg-stone-100">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-[#4B3621] text-[#D4AF37] text-xs uppercase font-bold tracking-wider px-3 py-1.5 rounded-lg shadow">
                    {activeProduct.category}
                  </span>
                </div>

                {/* Product Details Description Panel */}
                <div className="flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-[#4B3621]">
                      {activeProduct.name}
                    </h3>
                    
                    <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/20 p-3 rounded-xl flex items-center justify-between">
                      <span className="text-xs text-[#5D554E] font-semibold">Estimated Budget Rate</span>
                      <strong className="text-[#D4AF37] text-sm md:text-base font-extrabold">{activeProduct.priceRange}</strong>
                    </div>

                    <p className="text-[#5D554E] text-xs md:text-sm leading-relaxed font-light">
                      {activeProduct.longDescription}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-wider text-[#4B3621]/60 font-bold font-sans">Premium Advantages</h4>
                      <div className="grid gap-2 text-xs text-[#2D241E]">
                        {activeProduct.features.map((feat, index) => (
                          <div key={index} className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 text-emerald-700 mt-0.5 font-bold">
                              ✓
                            </span>
                            <span className="font-semibold leading-relaxed text-[#5D554E]">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Order & Inquire CTA */}
                  <div className="pt-6 border-t border-stone-100 mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/923364524519?text=Hi%20Unique%20Carpet%2C%20I'd%20like%20to%20inquire%20about%20${encodeURIComponent(activeProduct.name)}.%20Price%3A%20${encodeURIComponent(activeProduct.priceRange)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-grow flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs md:text-sm shadow-md transition-colors text-center"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Inquire on WhatsApp
                    </a>
                    
                    <button
                      onClick={() => setActiveProduct(null)}
                      className="border border-stone-200 hover:bg-stone-50 text-stone-700 font-semibold py-3.5 px-6 rounded-xl text-xs md:text-sm transition-colors cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
