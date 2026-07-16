import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Smooth scroll handler to scroll to section
  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset by header height
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll spy to detect active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'products', 'services', 'gallery', 'projects', 'blog', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 120; // Include header offset bias

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="app-root" className="min-h-screen bg-[#F9F6F2] font-sans text-[#2D241E] antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-white relative">
      
      {/* Decorative ambient background flares */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[1200px] left-[-100px] w-[500px] h-[500px] bg-[#4B3621]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[800px] right-[-200px] w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Premium Header Sticky Nav */}
      <Header
        onNavClick={handleScrollToSection}
        activeSection={activeSection}
        onOpenQuote={() => setQuoteOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main id="app-content" className="relative z-10">
        <Hero
          onOpenQuote={() => setQuoteOpen(true)}
          onExploreProducts={() => handleScrollToSection('products')}
        />
        
        <About />
        
        <Products
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <Services />
        
        <Gallery />
        
        <Projects />
        
        <Blog />
        
        <FAQ />
        
        <Contact />
      </main>

      {/* Premium Footer */}
      <Footer onNavClick={handleScrollToSection} />

      {/* Interactive Quotation Calculator Modal */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
      
    </div>
  );
}
