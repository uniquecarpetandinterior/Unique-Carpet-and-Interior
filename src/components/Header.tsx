import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Search, Calculator } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onOpenQuote: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  onNavClick,
  activeSection,
  onOpenQuote,
  searchQuery,
  onSearchChange
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/45 backdrop-blur-xl border-b border-white/40 py-3 shadow-md shadow-stone-900/5'
          : 'bg-[#F9F6F2]/40 backdrop-blur-md border-b border-white/20 py-4.5'
      }`}
    >
      {/* Upper bar with quick contact info */}
      <div className={`max-w-7xl mx-auto px-4 md:px-6 lg:px-8 justify-between items-center text-xs text-[#4B3621]/85 border-b border-white/25 pb-2 mb-2.5 ${isScrolled ? 'hidden' : 'flex'}`}>
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 font-medium">
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-[#D4AF37] transition-colors">{BUSINESS_INFO.phoneFormatted}</a>
          </span>
          <span className="hidden sm:inline text-[#2D241E]/20">|</span>
          <span className="hidden sm:inline font-light">Shop No. 4, Fortress Stadium, Lahore</span>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-700 hover:text-emerald-800 transition-colors font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Chat
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div
            id="header-brand"
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleItemClick('home')}
          >
            <div className="w-10 h-10 bg-[#4B3621] flex items-center justify-center rounded-lg shadow-sm">
              <span className="text-[#D4AF37] font-serif font-bold text-xl">U</span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg md:text-xl font-black tracking-tight text-[#4B3621] flex items-center gap-1 uppercase">
                UNIQUE <span className="text-[#D4AF37] font-serif italic lowercase font-semibold">carpet</span>
              </span>
              <span className="text-[8px] md:text-[9px] tracking-[0.22em] text-[#4B3621]/80 font-sans font-bold -mt-1 uppercase">
                & Interior Solutions
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1.5 xl:space-x-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/25'
                    : 'text-[#4B3621]/85 hover:text-[#4B3621] hover:bg-white/45'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 md:space-x-3">
            {/* Search Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="p-2 rounded-full hover:bg-white/50 text-[#4B3621] hover:text-[#D4AF37] transition-all cursor-pointer"
                title="Search Products"
              >
                <Search className="w-4 h-4 md:w-5 h-5" />
              </button>
              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl border border-white/60 p-2.5 rounded-xl shadow-xl"
                  >
                    <input
                      type="text"
                      placeholder="Search carpets, flooring..."
                      value={searchQuery}
                      onChange={(e) => {
                        onSearchChange(e.target.value);
                        onNavClick('products');
                      }}
                      className="w-full bg-[#F9F6F2]/80 text-[#2D241E] text-xs px-3 py-2 rounded-lg border border-stone-200 focus:outline-none focus:border-[#D4AF37]"
                      autoFocus
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quote Calculator trigger */}
            <button
              onClick={onOpenQuote}
              className="hidden sm:flex items-center gap-1.5 bg-[#4B3621] hover:bg-[#362718] text-white font-bold px-4 py-2 rounded-full text-xs uppercase tracking-wider shadow-md shadow-[#4B3621]/15 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-[#D4AF37]" />
              Free Quote
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-[#4B3621] hover:bg-white/45 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-stone-200 mt-2 py-4 px-4 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col space-y-1.5 pb-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left w-full px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                    activeSection === item.id
                      ? 'text-[#D4AF37] bg-[#D4AF37]/10 border-l-2 border-[#D4AF37]'
                      : 'text-[#4B3621]/80 hover:text-[#4B3621] hover:bg-stone-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-stone-100 pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  onOpenQuote();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-[#4B3621] hover:bg-[#362718] text-white font-bold py-3 rounded-full text-xs uppercase tracking-widest transition-all"
              >
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                Free Quote
              </button>
              <div className="text-center text-xs text-[#4B3621]/70">
                Call us: <a href={`tel:${BUSINESS_INFO.phone}`} className="text-[#D4AF37] font-bold">{BUSINESS_INFO.phoneFormatted}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
