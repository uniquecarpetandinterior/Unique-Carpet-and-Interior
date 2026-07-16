import React, { useState, useMemo } from 'react';
import { X, Calculator, MessageSquareCode, Check, Info } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import { motion } from 'motion/react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Tier {
  id: string;
  name: string;
  multiplier: number;
  description: string;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [productType, setProductType] = useState<string>('wall-to-wall-carpet');
  const [width, setWidth] = useState<string>('');
  const [length, setLength] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<string>('premium');
  const [userName, setUserName] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');

  // Configured pricing multipliers per product type
  const productsConfig = useMemo(() => [
    {
      id: 'wall-to-wall-carpet',
      name: 'Wall-to-Wall Carpets',
      tiers: [
        { id: 'standard', name: 'Standard (Local)', multiplier: 120, description: 'Durable loop carpets, ideal for rental rooms and general areas.' },
        { id: 'premium', name: 'Premium (Heavy Duty)', multiplier: 240, description: 'Plush cut pile, superior thickness, perfect for luxury bedrooms and offices.' },
        { id: 'ultra-luxury', name: 'Ultra-Luxury (Imported)', multiplier: 450, description: 'Exclusive high-density yarn, timeless textures, ultimate sound damping.' }
      ]
    },
    {
      id: 'wooden-flooring',
      name: 'Luxury Wooden Flooring',
      tiers: [
        { id: 'standard', name: 'Standard HDF (8mm)', multiplier: 250, description: 'Standard laminate boards, reliable lock fitting, neat wood design.' },
        { id: 'premium', name: 'Premium AC4 (10mm)', multiplier: 380, description: 'Excellent wear resistance, ideal for heavy residential lounges and shops.' },
        { id: 'ultra-luxury', name: 'Ultra AC5 (12mm)', multiplier: 650, description: 'Moisture resistant core, deep texture wood grain, European imported.' }
      ]
    },
    {
      id: 'vinyl-flooring',
      name: 'Luxury Vinyl / SPC Flooring',
      tiers: [
        { id: 'standard', name: 'Standard Sheet Vinyl', multiplier: 95, description: 'Waterproof floor covering, swift cleaning, neat patterns.' },
        { id: 'premium', name: 'Premium LVT (2mm)', multiplier: 180, description: 'Individually laid wood grain tiles, high wear resistance.' },
        { id: 'ultra-luxury', name: 'Heavy Duty SPC (4mm)', multiplier: 280, description: 'Rigid core, 100% waterproof, heavy commercial scratch shield.' }
      ]
    },
    {
      id: 'carpet-tiles',
      name: 'Modular Carpet Tiles',
      tiers: [
        { id: 'standard', name: 'Standard 4.5mm', multiplier: 180, description: 'Reliable office tiles, bitumen back, ideal for small startups.' },
        { id: 'premium', name: 'Premium 6mm', multiplier: 280, description: 'Thicker nylon loops, PVC back, great sound absorption, commercial standard.' },
        { id: 'ultra-luxury', name: 'Heavy-Duty 8mm', multiplier: 380, description: 'Plush feel tiles, heavy-traffic backing, beautiful geometric blends.' }
      ]
    },
    {
      id: 'artificial-grass',
      name: 'Premium Artificial Grass',
      tiers: [
        { id: 'standard', name: 'Standard Turf (20mm)', multiplier: 85, description: 'Short neat fibers, perfect for wall installations or simple balcony borders.' },
        { id: 'premium', name: 'Premium Lush (30mm)', multiplier: 140, description: 'Thick, four-tone natural look, UV protected, ideal for active rooftops.' },
        { id: 'ultra-luxury', name: 'Ultra-Dense (40mm)', multiplier: 220, description: 'Super lush golf-course grade, incredibly soft underfoot, top durability.' }
      ]
    },
    {
      id: 'blinds',
      name: 'Modern Window Blinds',
      tiers: [
        { id: 'standard', name: 'Standard Zebra Blind', multiplier: 120, description: 'Dual fabric privacy control, durable mechanism, clean white/grey.' },
        { id: 'premium', name: 'Premium Zebra / Roller', multiplier: 260, description: 'High blackout capability, dust resistant textiles, sleek design.' },
        { id: 'ultra-luxury', name: 'Real Wooden Venetian', multiplier: 450, description: 'Premium basswood slats, exquisite natural look, luxury light controls.' }
      ]
    }
  ], []);

  const activeProductConfig = productsConfig.find(p => p.id === productType) || productsConfig[0];
  const activeTier = activeProductConfig.tiers.find(t => t.id === selectedTier) || activeProductConfig.tiers[0];

  // Dynamic calculations
  const parsedWidth = parseFloat(width) || 0;
  const parsedLength = parseFloat(length) || 0;
  const areaSqFt = parsedWidth * parsedLength;
  const estimatedCost = areaSqFt * activeTier.multiplier;

  const formattedCost = estimatedCost > 0
    ? `Rs. ${estimatedCost.toLocaleString()}`
    : 'Rs. 0';

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (areaSqFt <= 0) return;

    const message = `Hi Unique Carpet & Interior, I would like to get a free estimate quote:\n\n` +
      `👤 Name: ${userName || 'Valued Client'}\n` +
      `📞 Phone: ${userPhone || 'Not specified'}\n` +
      `🏢 Product Type: ${activeProductConfig.name}\n` +
      `📐 Dimensions: ${width} ft x ${length} ft\n` +
      `📐 Total Area: ${areaSqFt.toFixed(1)} sq. ft.\n` +
      `⭐ Quality Tier: ${activeTier.name}\n` +
      `💰 Est. Price: ${formattedCost}\n\n` +
      `Please contact me to arrange physical catalog checking and exact layout measurements.`;

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D241E]/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-white/45 backdrop-blur-xl border border-white/65 text-[#2D241E] rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/40 text-stone-500 hover:text-[#4B3621] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-3.5 mb-6 border-b border-stone-200/40 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-sans text-xl md:text-2xl font-extrabold text-[#4B3621]">Free Quote Estimator</h2>
            <p className="text-xs text-[#5D554E] font-light mt-0.5">Instant dynamic budget calculation for your room dimensions</p>
          </div>
        </div>

        <form onSubmit={handleWhatsAppSend} className="space-y-6">
          
          {/* Step 1: Material type selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#4B3621]/80 font-sans">1. Select Material Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {productsConfig.map((prod) => (
                <button
                  type="button"
                  key={prod.id}
                  onClick={() => {
                    setProductType(prod.id);
                    // Retain tier compatibility
                  }}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer truncate ${
                    productType === prod.id
                      ? 'bg-[#4B3621] text-[#D4AF37] border-[#4B3621] shadow-md'
                      : 'bg-white/40 text-[#2D241E] border-stone-200/40 hover:bg-white/60'
                  }`}
                >
                  {prod.name.split(' ')[0]} {prod.name.split(' ')[1] || ''}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Dimensions */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#4B3621]/80 font-sans">2. Enter Room Dimensions (Feet)</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-xs text-[#5D554E] mb-1 font-medium">Width (Feet)</span>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="e.g. 12"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full bg-white/50 border border-stone-200/50 rounded-xl px-4 py-3 text-[#2D241E] text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 shadow-inner"
                />
              </div>
              <div>
                <span className="block text-xs text-[#5D554E] mb-1 font-medium">Length (Feet)</span>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="e.g. 15"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full bg-white/50 border border-stone-200/50 rounded-xl px-4 py-3 text-[#2D241E] text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 shadow-inner"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Select Tier Quality */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#4B3621]/80 font-sans">3. Select Quality Tier</label>
            <div className="grid sm:grid-cols-3 gap-3">
              {activeProductConfig.tiers.map((tier) => (
                <button
                  type="button"
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                    selectedTier === tier.id
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-sm'
                      : 'bg-white/40 border-stone-200/50 hover:bg-white/60'
                  }`}
                >
                  {selectedTier === tier.id && (
                    <span className="absolute top-3 right-3 bg-[#D4AF37] text-[#4B3621] rounded-full w-4 h-4 flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </span>
                  )}
                  <div>
                    <span className={`block text-xs font-extrabold ${selectedTier === tier.id ? 'text-[#4B3621]' : 'text-stone-800'}`}>{tier.name}</span>
                    <span className="block text-[10px] text-[#5D554E] font-light mt-1 leading-normal">{tier.description}</span>
                  </div>
                  <span className="block text-xs font-mono text-[#4B3621] font-bold mt-3 border-t border-dashed border-stone-200/60 pt-2">
                    Rs. {tier.multiplier} / sqft
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Calculated Output Box */}
          <div className="bg-[#4B3621] text-white rounded-2xl p-5 border border-[#D4AF37]/20 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-bold flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Real-time Estimate Calculation
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-white">{formattedCost}</span>
                <span className="text-xs text-stone-300 font-light">PKR</span>
              </div>
              {areaSqFt > 0 && (
                <span className="text-xs text-stone-300 font-light mt-0.5 block">
                  Based on {areaSqFt.toFixed(1)} sq. ft. area @ Rs. {activeTier.multiplier}/sqft
                </span>
              )}
            </div>
            <div className="text-stone-300 text-xs sm:text-right flex flex-col justify-center border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0">
              <span className="font-semibold text-[#D4AF37]">Includes Underlayment</span>
              <span className="text-[10px] text-stone-400 font-light">Estimate excludes local taxes & edge profile trims.</span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3.5 border-t border-stone-200/40 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#4B3621]/80 font-sans">4. Your Details (To forward quotation)</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Full Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-white/50 border border-stone-200/50 rounded-xl px-4 py-3 text-[#2D241E] text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="w-full bg-white/50 border border-stone-200/50 rounded-xl px-4 py-3 text-[#2D241E] text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20"
              />
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-200/40">
            <button
              type="submit"
              disabled={areaSqFt <= 0}
              className={`flex-grow flex items-center justify-center gap-2 font-bold py-4 px-6 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 ${
                areaSqFt > 0
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg cursor-pointer'
                  : 'bg-stone-300/40 text-stone-400 cursor-not-allowed'
              }`}
            >
              <MessageSquareCode className="w-5 h-5" />
              Forward Quote to WhatsApp
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-stone-200/80 hover:bg-white/40 text-[#4B3621] font-bold py-4 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
