import { CheckCircle2, Award, Shield, Users, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Elite Quality Imports",
      desc: "We supply premium-grade flooring, wall-to-wall carpets, and drapery textiles imported directly from trusted global manufacturers."
    },
    {
      icon: Shield,
      title: "Trusted Warranty Protection",
      desc: "All wooden flooring, vinyl boards, and carpets are backed by commercial performance guarantees and solid warranties."
    },
    {
      icon: Users,
      title: "Experienced Craftsmen",
      desc: "Our in-house installation specialists have 15+ years of training in dust-free laying, seam-welding, and drapery mounting."
    },
    {
      icon: Clock,
      title: "Timely Project Handover",
      desc: "We respect your time. Whether it is a home bedroom or an 8,000 sq. ft. Mosque Saf carpet, we complete work within the agreed deadline."
    }
  ];

  return (
    <section id="about" className="py-24 bg-transparent text-[#2D241E] relative">
      {/* Decorative subtle background design elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4B3621]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Side: Editorial Typography & Layout */}
          <div className="md:col-span-1 lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase font-sans">Who We Are</span>
            </div>
            
            <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
              Trusted Supplier of <span className="text-[#D4AF37] font-serif italic">Premium Flooring</span> & Interior Solutions in Lahore
            </h2>
            
            <p className="text-[#5D554E] text-base leading-relaxed font-light">
              For over a decade, <strong className="text-[#4B3621] font-semibold">Unique Carpet & Interior</strong> has served as a cornerstone of high-end interior solutions in Lahore. Based at the prestigious Fortress Stadium, Askari I, we specialize in delivering high-density Wall to Wall Carpets, durable laminate Wooden Flooring, waterproof Luxury Vinyl tiles (SPC), custom stitched Curtains, modern Zebra Blinds, and high-thatch Artificial Grass.
            </p>

            <p className="text-[#5D554E] text-base leading-relaxed font-light">
              We bridge the gap between premium material quality and professional execution. Our team of certified technicians ensures every carpet seam is invisible, every wooden plank locks flawlessly, and every drape hangs with editorial precision.
            </p>

            {/* Quick check points list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {[
                "Lahore's Best Carpet Rates",
                "Free Catalog Doorstep Visits",
                "Seamless Dust-Free Installation",
                "15+ Years Commercial Trust",
                "Waterproof & Scratch-Proof Options",
                "Bespoke Custom Sizes Available"
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-[#2D241E] text-sm font-semibold">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Showcase Grid / Core Strengths */}
          <div className="md:col-span-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white/40 backdrop-blur-md border border-white/60 p-6 rounded-2xl shadow-sm transition-all duration-300 hover:bg-white/60"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-[#4B3621] mb-2">{val.title}</h3>
                  <p className="text-[#5D554E] text-xs leading-relaxed font-light">{val.desc}</p>
                </motion.div>
              );
            })}

            {/* Large Promo Accent Card */}
            <div className="sm:col-span-2 bg-gradient-to-r from-[#4B3621] to-[#2D241E] text-white p-6 rounded-2xl border border-[#D4AF37]/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg shadow-[#4B3621]/10">
              <div>
                <h4 className="font-serif text-lg font-bold italic text-[#D4AF37]">Want to see physical catalogs?</h4>
                <p className="text-xs text-[#E5E1DA] font-light mt-1">Our consultant will bring carpet & wooden floor samples to your doorstep anywhere in Lahore.</p>
              </div>
              <a
                href="https://wa.me/923364524519?text=Hi%20Unique%20Carpet%2C%20I'd%20like%20to%20schedule%20a%20free%20home%20visit%20with%20samples."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D4AF37] hover:bg-[#c09d30] text-white font-bold px-5 py-2.5 rounded-lg text-xs tracking-wider uppercase shadow-md transition-all self-stretch md:self-auto text-center"
              >
                Schedule Visit
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
