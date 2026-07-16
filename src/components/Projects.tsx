import React, { useState } from 'react';
import { PROJECTS } from '../data';
import { Calendar, Layers, MapPin, Sparkles, ChevronsLeftRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Projects() {
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const activeProject = PROJECTS[activeProjectIdx];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="projects" className="py-24 bg-transparent text-[#2D241E] relative">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-12 left-10 w-96 h-96 bg-[#4B3621]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full text-xs text-[#D4AF37] font-bold uppercase tracking-widest font-sans">
            Featured Projects
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-[#4B3621]">
            Landmark Installations <span className="text-[#D4AF37] font-serif italic">in Lahore</span>
          </h2>
          <p className="text-[#5D554E] text-sm md:text-base font-light leading-relaxed">
            From luxury residential villas in DHA to large mosques in Askari and corporate offices on MM Alam Road, we deliver premium floorings and custom interior solutions.
          </p>
        </div>

        {/* Dynamic Project Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          
          {/* Left: Text Description & Selector Buttons */}
          <div className="md:col-span-1 lg:col-span-5 space-y-6">
            {/* Project Quick Selector Tabs */}
            <div className="flex flex-wrap gap-2.5">
              {PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  onClick={() => {
                    setActiveProjectIdx(idx);
                    setSliderPosition(50); // Reset slider
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeProjectIdx === idx
                      ? 'bg-[#4B3621] text-[#D4AF37] shadow-md'
                      : 'bg-white/40 backdrop-blur-md hover:bg-white/75 text-[#4B3621] border border-white/60 shadow-sm'
                  }`}
                >
                  {proj.category}
                </button>
              ))}
            </div>

            {/* Title & Metadata */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold font-sans">
                {activeProject.category} Case Study
              </span>
              <h3 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-[#4B3621]">
                {activeProject.title}
              </h3>

              <p className="text-[#5D554E] text-xs md:text-sm leading-relaxed font-light">
                {activeProject.description}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-white/45 backdrop-blur-md border border-white/70">
              <div className="text-center">
                <MapPin className="w-4 h-4 text-[#D4AF37] mx-auto mb-1.5" />
                <span className="block text-[10px] uppercase text-[#5D554E] font-bold">Location</span>
                <span className="text-xs font-bold text-[#4B3621] block mt-0.5 truncate">{activeProject.location.split(',')[0]}</span>
              </div>
              <div className="text-center border-x border-stone-200/60">
                <Calendar className="w-4 h-4 text-[#D4AF37] mx-auto mb-1.5" />
                <span className="block text-[10px] uppercase text-[#5D554E] font-bold">Date</span>
                <span className="text-xs font-bold text-[#4B3621] block mt-0.5">{activeProject.date}</span>
              </div>
              <div className="text-center">
                <Layers className="w-4 h-4 text-[#D4AF37] mx-auto mb-1.5" />
                <span className="block text-[10px] uppercase text-[#5D554E] font-bold">Scale</span>
                <span className="text-xs font-bold text-[#4B3621] block mt-0.5">{activeProject.scale}</span>
              </div>
            </div>

            {/* Direct inquiry for similar projects */}
            <div className="pt-4 border-t border-stone-200/60">
              <a
                href={`https://wa.me/923364524519?text=Hi%20Unique%20Carpet%2C%20I%20saw%20your%20project%20${encodeURIComponent(activeProject.title)}%20and%20want%20to%20get%20a%2520quote%2520for%2520a%2520similar%2520layout.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:text-[#c09d30] font-bold tracking-wider uppercase font-sans"
              >
                Inquire about similar layout →
              </a>
            </div>
          </div>

          {/* Right: The Interactive Before-and-After Slider OR Showcase Image */}
          <div className="md:col-span-1 lg:col-span-7 flex flex-col items-center">
            {activeProject.beforeImage ? (
              /* Before-and-After Slider Module */
              <div className="w-full space-y-4">
                <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-white/60 shadow-2xl bg-stone-900 select-none">
                  
                  {/* After Image (Full background) */}
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} After Finished`}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600/90 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-md z-20">
                    Finished Installation
                  </div>

                  {/* Before Image (Overlayed and clipped) */}
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                  >
                    <img
                      src={activeProject.beforeImage}
                      alt={`${activeProject.title} Before installation`}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-[#4B3621]/95 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-md z-20 border border-[#D4AF37]/20">
                      Raw Subfloor / Before
                    </div>
                  </div>

                  {/* Slider Line Indicator */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] z-30 cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-white border-2 border-white shadow-xl flex items-center justify-center -ml-0.5">
                      <ChevronsLeftRight className="w-3.5 h-3.5 font-black" />
                    </div>
                  </div>

                  {/* Stretched Invisible Range Input for Drag Control */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={handleSliderChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                  />

                </div>
                <div className="flex justify-between text-[11px] text-[#5D554E] font-sans px-1">
                  <span>← Drag left to see finished details</span>
                  <span>Drag right to see raw subfloor →</span>
                </div>
              </div>
            ) : (
              /* Simple single image showcase for projects without before images */
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-white/60 shadow-2xl bg-stone-900 w-full">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-emerald-600/90 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-md z-20">
                  Completed Installation
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
