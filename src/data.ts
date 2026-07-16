import { Product, Service, Project, BlogPost, FAQItem, Testimonial } from './types';

// Let's reference our custom generated images
export const IMAGES = {
  heroBg: '/src/assets/images/hero_background_1784223500559.jpg',
  woodenFlooring: '/src/assets/images/wooden_flooring_1784223521331.jpg',
  luxuryCurtains: '/src/assets/images/luxury_curtains_1784223538094.jpg',
  // Premium Curated Unsplash images for product items
  wallToWallCarpet: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
  areaRug: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=800&q=80',
  prayerRug: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80',
  artificialGrass: 'https://images.unsplash.com/photo-1533460004989-cef01064af7e?auto=format&fit=crop&w=800&q=80',
  vinylFlooring: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
  carpetTiles: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
  blinds: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
};

export const BUSINESS_INFO = {
  name: "Unique Carpet & Interior",
  slogan: "Exquisite flooring and interior solutions crafted for discerning tastes in Lahore.",
  address: "Shop No. 4, Jehlum Block, Fortress Stadium, Askari I, Lahore, Pakistan",
  phone: "+92 336 4524519",
  phoneFormatted: "+92 336 4524519",
  email: "uniquecarpetandinterior@gmail.com",
  whatsapp: "923364524519",
  whatsappLink: "https://wa.me/923364524519?text=Hi%20Unique%20Carpet%20%26%20Interior%2C%20I'd%20like%20to%20get%20a%20free%20quote%20for...",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.7350714774393!2d74.3644026!3d31.5314051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190500742f9fd1%3A0x6b876fc15c58611f!2sFortress%20Stadium!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk",
};

export const PRODUCTS: Product[] = [
  {
    id: "wall-to-wall-carpet",
    name: "Wall-to-Wall Carpets",
    category: "Carpets",
    description: "Premium plush and loop carpets for complete, seamless floor coverage across offices, bedrooms, and commercial centers.",
    longDescription: "Transform your floors with our high-density Wall to Wall Carpet Lahore collection. Specially designed for both residential luxury and high-traffic commercial use, these carpets offer superior noise dampening, thermal insulation, and an ultra-soft underfoot experience. Ideal for creating an integrated, opulent look.",
    image: IMAGES.wallToWallCarpet,
    priceRange: "Rs. 120 - 450 per sq. ft.",
    features: ["Stain-resistant fiber protection", "Heavy-duty commercial and residential grades", "Excellent sound absorption", "Available in plush, loop pile, and cut-pile styles"],
    isPopular: true
  },
  {
    id: "area-rugs",
    name: "Premium Area Rugs",
    category: "Rugs",
    description: "Handcrafted and machine-woven centerpieces that anchor your rooms with timeless designs, modern geometries, and rich colors.",
    longDescription: "Our custom Area Rugs are sourced from leading artisans to deliver unique visual statements. Whether you desire traditional Persian motifs or contemporary abstract designs, these rugs act as perfect focus elements for your living rooms, drawing rooms, and executive offices in Lahore.",
    image: IMAGES.areaRug,
    priceRange: "Rs. 15,000 - 85,000+ each",
    features: ["100% premium wool & silk blends", "Anti-skid backing technology", "Stain and shed-resistant yarn", "Custom sizing available"],
    isPopular: true
  },
  {
    id: "prayer-rugs",
    name: "Prayer Rugs (Saf & Musallah)",
    category: "Mosque",
    description: "High-density, exceptionally soft prayer carpets designed for Masjids and home prayer areas to ensure comfort and durability.",
    longDescription: "We provide specialized high-quality prayer carpets (Saf/Musallah) for mosques and private residential prayer rooms. Features durable, high-density pile structure designed to support thousands of worshipers daily while maintaining perfect softness and alignment lines.",
    image: IMAGES.prayerRug,
    priceRange: "Rs. 180 - 450 per sq. ft.",
    features: ["Pre-aligned continuous Saf layout design", "Ultra-soft padding for joint comfort", "Anti-bacterial and easy-to-clean weave", "Rich Islamic motifs and vibrant colors"],
    isPopular: false
  },
  {
    id: "artificial-grass",
    name: "Premium Artificial Grass",
    category: "Flooring",
    description: "All-weather evergreen artificial grass for lush balconies, modern rooftops, patios, lawns, and creative indoor wall installations.",
    longDescription: "Get the best Artificial Grass Lahore has to offer. Our premium synthetic turf delivers a maintenance-free, lush green look 365 days a year. Built with advanced UV-protection and superior drainage holes, it is perfect for transforming barren rooftops, balconies, lawns, and office common areas into lively nature spots.",
    image: IMAGES.artificialGrass,
    priceRange: "Rs. 85 - 220 per sq. ft.",
    features: ["UV-stabilized (no fading under Lahori sun)", "High-density natural four-tone thatch look", "Eco-friendly, non-toxic, pet-safe", "Excellent built-in drainage holes"],
    isPopular: true
  },
  {
    id: "wooden-flooring",
    name: "Luxury Wooden Flooring",
    category: "Flooring",
    description: "Elegant engineered and laminate wooden floors with realistic grain textures, delivering natural warmth and timeless durability.",
    longDescription: "Upgrade your living space with our premium Wooden Flooring Lahore collection. Sourced from world-class European and Asian manufacturers, our laminate and engineered wood planks boast highly realistic grain designs, high AC rating wear-resistance, and click-lock systems for flawless dust-free installation.",
    image: IMAGES.woodenFlooring,
    priceRange: "Rs. 250 - 650 per sq. ft.",
    features: ["AC4 & AC5 high wear-resistance ratings", "Moisture-resistant HDF core board", "Easy click-lock system for fast setup", "Elegant realistic hand-scraped finishes"],
    isPopular: true
  },
  {
    id: "vinyl-flooring",
    name: "Luxury Vinyl Flooring & LVT",
    category: "Flooring",
    description: "100% waterproof sheet vinyl and luxury tiles in rich wood-plank, stone, and marble textures for highly demanding areas.",
    longDescription: "Explore our incredibly versatile and durable Vinyl Flooring Lahore series. Fully waterproof and scratch-resistant, our Luxury Vinyl Tiles (LVT) are the ultimate choice for modern kitchens, bathrooms, commercial shops, and high-footfall corridors where moisture resistance and effortless cleaning are essential.",
    image: IMAGES.vinylFlooring,
    priceRange: "Rs. 95 - 280 per sq. ft.",
    features: ["100% waterproof and moisture proof", "Excellent scratch & dent protection layer", "Quiet, warm underfoot padding", "Stunning stone, marble, and oak textures"],
    isPopular: false
  },
  {
    id: "carpet-tiles",
    name: "Modular Carpet Tiles",
    category: "Carpets",
    description: "Modern, easy-to-replace square tiles perfect for corporate offices, banks, institutes, and dynamic co-working zones.",
    longDescription: "Specially curated Carpet Tiles Lahore collection for modern office spaces. Our 50x50cm modular tiles allow you to create gorgeous custom geometric floor designs, mix colors, and easily replace individual stained tiles without having to redo the entire room floor. Highly functional, modern, and cost-effective.",
    image: IMAGES.carpetTiles,
    priceRange: "Rs. 180 - 380 per sq. ft.",
    features: ["Modular 50cm x 50cm block structure", "Heavy PVC or fiberglass bitumen backing", "Super-fast, dust-free installation", "Easy individual tile replacement"],
    isPopular: true
  },
  {
    id: "curtains",
    name: "Bespoke Curtains & Drapes",
    category: "Interior",
    description: "Tailored drapes ranging from sheer linen to heavy blackout velvets with high-quality eyelet, pinch pleat, or motorized tracking.",
    longDescription: "Make your windows magnificent with our custom Curtains Lahore service. From sheer, breezy white linens that channel soft daylight to deep, heavy royal velvet blackouts that insulate your room, we design, stitch, and professionally install curtains that elevate your interior architectural design.",
    image: IMAGES.luxuryCurtains,
    priceRange: "Rs. 1,500 - 8,000 per window meter",
    features: ["Custom tailoring and professional measurement", "Wide range of imported premium fabrics", "Motorized automated smart track options", "Blackout, thermal, and sound insulating properties"],
    isPopular: true
  },
  {
    id: "blinds",
    name: "Modern Window Blinds",
    category: "Interior",
    description: "Minimalist roller, zebra, vertical, and wooden Venetian blinds for perfect privacy, light control, and office environments.",
    longDescription: "Our premium window blinds combine utility and clean aesthetic design. Choose from Roller blinds, Zebra dual-action fabrics, vertical options, or rich natural Basswood Venetians. Ideal for executive meeting rooms, home offices, study areas, and minimalist apartments in Lahore.",
    image: IMAGES.blinds,
    priceRange: "Rs. 120 - 450 per sq. ft.",
    features: ["Dual-control Zebra light filtering", "100% moisture-resistant PVC and real wooden slats", "Cordless, safe, and motorized lift designs", "Ultra-sleek profile with dust-repellant coating"],
    isPopular: false
  }
];

export const SERVICES: Service[] = [
  {
    id: "carpet-installation",
    title: "Professional Carpet Installation",
    description: "Precision wall-to-wall carpet and tile laying with underlayment padding, edge-stretching, and invisible seam welding.",
    icon: "Layers",
    details: "A great carpet deserves flawless installation. Our highly experienced team ensures smooth subfloor preparation, premium thermal underlay installation, edge tack-strip mounting, heavy-duty carpet stretching, and perfectly welded invisible seams to prevent wrinkles or future loosening.",
    processSteps: [
      "Site measurement and subfloor inspection",
      "Dust-free floor cleaning and leveling",
      "Placement of premium foam underlayment cushion",
      "Tackless strip installation and carpet stretching",
      "Precision seam-welding and perimeter edge tucking"
    ]
  },
  {
    id: "flooring-installation",
    title: "Wooden & Vinyl Flooring Installation",
    description: "Professional laying of premium laminate, engineered wood, and luxury vinyl tiles with moisture vapor barriers and matching skirtings.",
    icon: "Hammer",
    details: "We provide high-precision installation for Wooden Flooring Lahore and vinyl planks. We lay down high-grade acoustic moisture-proof underlays, maintain correct expansion gaps along walls, construct interlocking click connections, and finish off with beautiful matching wooden profiles, T-molding, and sleek wall skirtings.",
    processSteps: [
      "Subfloor moisture and flatness checks",
      "Acoustic and vapor barrier underlayment layout",
      "Staggered board pattern layout planning",
      "Precision cutting and click-lock board fitting",
      "Matching wall skirting and transition profile mounting"
    ]
  },
  {
    id: "grass-installation",
    title: "Artificial Grass Turf Installation",
    description: "Professional synthetic turf laying on concrete or raw soil with base aggregate leveling, weed control, seam bonding, and silica sand infill.",
    icon: "Sparkles",
    details: "Transforming raw soil, patio slabs, or concrete balconies with Artificial Grass Lahore. Our installation involves building a robust drainage-aggregate base, weed-control membrane laying, custom grass roll shaping, commercial-grade seam joining tape, and heavy-duty infill brushing for durable vertical grass blades.",
    processSteps: [
      "Area clearing, base excavations, and sub-base leveling",
      "Geotextile weed-suppression membrane application",
      "Surgical cutting of synthetic grass rolls around pillars",
      "Joining seams with specialized outdoor polyurethane adhesives",
      "Perimeter securing and deep sand-infill turf brushing"
    ]
  },
  {
    id: "interior-consultation",
    title: "Premium Interior Consultation",
    description: "At-your-doorstep interior design consultation with physical material catalogs, color matching, and design recommendations.",
    icon: "Palette",
    details: "We bring the showroom directly to your home or commercial office in Lahore. Our senior consultants visit with large physical fabric catalogs, real wood samples, carpet swatch books, and wallpapers, giving you perfect recommendations that harmonize with your room's existing lightning and architecture.",
    processSteps: [
      "Schedule custom booking and share initial design ideas",
      "On-site visit with physical samples and laser measurements",
      "Color harmony analysis and architectural recommendations",
      "Detailed quote formulation with transparent pricing",
      "Material selection sign-off and installation schedule"
    ]
  },
  {
    id: "custom-carpets",
    title: "Bespoke Carpet & Area Rug Solutions",
    description: "Design custom-sized rugs with specialized shapes, borders, hand-carved textures, and tailored color tones matching your furniture.",
    icon: "Layout",
    details: "If standard sizes do not fit, we design custom-sized carpets and rugs. Select your desired pile density, custom shape (oval, octagon, extra-large corridors), custom borders, and beautiful 3D hand-carved textures that outline visual patterns specifically designed to match your premium couches and furniture.",
    processSteps: [
      "Initial concept design sketching and dimension modeling",
      "Color matching from our extensive 200+ yarn dye set",
      "Texture specification (loop, cut, pile height, 3D carving)",
      "Premium weaving with hand-finished edges",
      "Doorstep delivery and matching positioning"
    ]
  }
];

export const GALLERY_CATEGORIES = ["All", "Carpets", "Flooring", "Curtains", "Mosque", "Commercial"];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    title: "Luxury Lounge Wall-to-Wall Carpet",
    category: "Carpets",
    location: "DHA Phase 6, Lahore"
  },
  {
    id: "g2",
    image: IMAGES.woodenFlooring,
    title: "Premium Oak Wooden Bedroom Flooring",
    category: "Flooring",
    location: "Gulberg III, Lahore"
  },
  {
    id: "g3",
    image: IMAGES.luxuryCurtains,
    title: "Double-Layer Velvet & Sheer Curtains",
    category: "Curtains",
    location: "Model Town, Lahore"
  },
  {
    id: "g4",
    image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80",
    title: "Grand Masjid Continuous Prayer Carpet Saf",
    category: "Mosque",
    location: "Johar Town Masjid, Lahore"
  },
  {
    id: "g5",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    title: "Corporate Executive Office Carpet Tiles",
    category: "Commercial",
    location: "MM Alam Road Corporate Office, Lahore"
  },
  {
    id: "g6",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
    title: "Anti-Scratch Vinyl Flooring in Commercial Showroom",
    category: "Flooring",
    location: "Fortress Stadium Shop, Lahore"
  },
  {
    id: "g7",
    image: "https://images.unsplash.com/photo-1533460004989-cef01064af7e?auto=format&fit=crop&w=800&q=80",
    title: "Rooftop Artificial Grass Terrace Layout",
    category: "Flooring",
    location: "Cavalry Ground, Lahore"
  },
  {
    id: "g8",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    title: "Sleek Dual-Action Zebra Privacy Blinds",
    category: "Curtains",
    location: "Defense Raya Penthouse, Lahore"
  },
  {
    id: "g9",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    title: "Luxury Drawing Room Center Rug",
    category: "Carpets",
    location: "Bahria Town, Lahore"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Luxury DHA Villa Flooring & Curtains",
    category: "Residential",
    location: "DHA Phase 8, Lahore",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", // raw grey dusty concrete
    description: "A complete home transformation where we provided luxury European oak wooden flooring in bedrooms, hand-crafted premium wool area rugs in the drawing rooms, and heavy beige royal velvet curtains with smart motorized drapery tracks in the lounge. The project speaks of extreme modern sophistication and cozy luxury.",
    date: "June 2026",
    scale: "6,500 sq. ft."
  },
  {
    id: "p2",
    title: "MM Alam Tech-Corporate HQ Carpet Tiles",
    category: "Commercial",
    location: "MM Alam Road, Gulberg, Lahore",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80", // bare concrete under construction
    description: "Unique Carpet & Interior designed and executed the modular flooring layout for an 80-seat modern corporate software agency. We utilized high-density sound-absorbing charcoal carpet tiles in workspace areas, heavy-duty vinyl planks in the lunchroom, and Zebra privacy blinds on glass-paned conference rooms.",
    date: "March 2026",
    scale: "4,200 sq. ft."
  },
  {
    id: "p3",
    title: "Jamia Mosque Prayer Saf Continuous Layout",
    category: "Mosque",
    location: "Askari V, Lahore",
    image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80",
    description: "An incredibly spiritual project where we installed premium high-density plush Mosque carpets. Features heavy-duty continuous prayer lines (Saf) with exquisite floral designs, rich golden-yellow and royal-green color contrast, and 12mm extra cushion padding to support comfortable prostrations during long congregational prayers.",
    date: "January 2026",
    scale: "8,000 sq. ft."
  },
  {
    id: "p4",
    title: "Boutique Hotel Lobby Wall-to-Wall Luxury",
    category: "Hotel",
    location: "Fortress Stadium Area, Lahore",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "A commercial-grade high-pile loop custom patterned carpet installation designed to handle extremely high tourist footfalls while matching the classic vintage furniture of a high-end boutique hotel. We completed the installation overnight to ensure zero hotel business disruption.",
    date: "May 2026",
    scale: "3,500 sq. ft."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Kamran Malik",
    role: "Villa Owner",
    location: "DHA Phase 6, Lahore",
    content: "Absolutely brilliant experience with Unique Carpet & Interior. We bought Wall to Wall Carpet Lahore from them and their team completed the laying in just one afternoon. The soft cushion underlay they recommended feels like walking on clouds! Incredible quality and professional attitude.",
    rating: 5,
    date: "May 24, 2026",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: "t2",
    name: "Ayesha Shah",
    role: "Lead Interior Designer",
    location: "Gulberg, Lahore",
    content: "As an interior designer, I demand perfect detail. Unique Carpet & Interior has been my go-to choice for curtains, blinds, and Wooden Flooring Lahore. Sourcing premium European oak and custom drapery textiles from them is always a seamless experience. Highly recommended to all luxury designers!",
    rating: 5,
    date: "April 12, 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: "t3",
    name: "Mohammad Harris",
    role: "Operations Manager",
    location: "MM Alam Road, Lahore",
    content: "We hired them to lay down Carpet Tiles Lahore and artificial grass for our corporate office's open balcony. The crew was extremely professional, completing the dust-free installation perfectly. Clean edges, beautiful seams, and very reasonable rates.",
    rating: 5,
    date: "February 18, 2026",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: "t4",
    name: "Mian Sajid",
    role: "Mosque Committee President",
    location: "Askari I, Lahore",
    content: "The prayer rugs (saf) they installed at our local Mosque are of excellent high-density weave. Worshipers have continuously praised the comfortable soft cushion and the neat continuous alignment. May Allah bless them for their high-quality workmanship.",
    rating: 5,
    date: "January 10, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "How to Choose the Perfect Wall to Wall Carpet in Lahore",
    excerpt: "A comprehensive buyer guide covering fiber material types, high-traffic pile durability, and local climate factors for Lahori homes.",
    content: "When shopping at any carpet shop Lahore, choosing the right fiber is crucial. Our local weather can fluctuate from dry dusty heat to humid monsoons, meaning carpets need high resilient fibers. This post guides you through nylon, wool, and polypropylene carpets, helping you select the perfect texture, loops, pile densities, and underpad cushions for your drawing rooms and cozy bedrooms.",
    category: "Buying Guide",
    date: "July 02, 2026",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
    author: "Zahid Ahmed",
    readTime: "5 min read"
  },
  {
    id: "b2",
    title: "Wooden Flooring vs. Vinyl Planks: Which fits your Lahore Home?",
    excerpt: "We compare installation costs, moisture-proof features, and scratch durability of premium laminate wooden floors vs Luxury Vinyl Tiles (LVT).",
    content: "Deciding between Wooden Flooring Lahore and high-performance Vinyl Flooring Lahore? We compare both option classes objectively. Laminate flooring delivers unparalleled organic warmth and high prestige values, while modern stone-plastic composite (SPC) luxury vinyl is 100% waterproof, making it the perfect durable choice for modern high-humidity kitchens, basements, and pet-friendly spaces.",
    category: "Flooring Tips",
    date: "June 14, 2026",
    image: IMAGES.woodenFlooring,
    author: "Zahid Ahmed",
    readTime: "6 min read"
  },
  {
    id: "b3",
    title: "Modern Window Curtains & Blinds styling trends of 2026",
    excerpt: "Discover how minimal brass hardware, sheer floor-to-ceiling drapes, and dual-layer Zebra blinds are redefining Lahore’s penthouse views.",
    content: "Window treatments are no longer an afterthought. Modern Lahori villas are adopting architectural minimalist luxury. This article showcases the beautiful styling of double-layered sheer and heavy velvet drapes, elegant zebra roller blinds for executive study rooms, and the rapid growth of smart home automated curtains synchronized with your morning sunlight.",
    category: "Interior Design",
    date: "May 28, 2026",
    image: IMAGES.luxuryCurtains,
    author: "Ayesha Shah",
    readTime: "4 min read"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "Do you offer free measurements and design visits in Lahore?",
    answer: "Yes, absolutely! We provide free at-your-doorstep measurement, layout consultation, and physical catalog display visits anywhere in Lahore (DHA, Gulberg, Johar Town, Bahria Town, Askari, etc.). Our consultants will bring physical samples so you can see the colors and feel the materials in your own room lighting.",
    category: "Services"
  },
  {
    id: "faq2",
    question: "What is the average installation time for wall-to-wall carpets or wooden flooring?",
    answer: "Most standard residential installations (single bedroom, drawing room, or lounge) are completed in 1 day (4 to 8 hours). Larger projects like multi-floor corporate offices, hotels, or large mosques are carefully scheduled and typically take 2 to 5 days. We work quickly, cleanly, and silently to avoid any household or business disruptions.",
    category: "Installation"
  },
  {
    id: "faq3",
    question: "Where is your carpet shop Lahore located, and can we visit?",
    answer: "Our showroom is located at Shop No. 4, Jehlum Block, Fortress Stadium, Askari I, Lahore, Pakistan. We are open from 11:00 AM to 9:00 PM (Monday to Saturday) where you can explore our complete collection of carpets, luxury area rugs, curtains, wooden and vinyl flooring, blinds, and wall paneling.",
    category: "General"
  },
  {
    id: "faq4",
    question: "Are your vinyl flooring and luxury vinyl tiles (LVT) waterproof?",
    answer: "Yes! Our Luxury Vinyl Flooring and SPC planks are 100% waterproof and moisture-resistant. This makes them ideal for moisture-heavy areas like kitchens, washrooms, dining zones, or basement rooms where real wood or carpets might trap dampness.",
    category: "Products"
  },
  {
    id: "faq5",
    question: "Can we order customized size area rugs and prayer rugs?",
    answer: "Yes, we specialize in custom carpets and rugs. You can specify custom sizes (e.g. for long odd-shaped corridors or giant luxury dining areas), choose exact yarn color palettes, pick from loop or cut pile heights, and request custom hand-carved textures to outline geometric pattern outlines.",
    category: "Products"
  },
  {
    id: "faq6",
    question: "How do I maintain and clean my artificial grass turf?",
    answer: "Our premium Artificial Grass requires very low maintenance. It features built-in drainage holes, so rainwater or dust-washing drains easily. For regular cleaning, simply brush the turf in the opposite direction of the thatch to keep the grass blades standing tall, and rinse down any dirt or pet mess with a normal garden water hose.",
    category: "Maintenance"
  }
];
