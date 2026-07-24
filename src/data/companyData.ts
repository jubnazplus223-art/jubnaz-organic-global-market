import { Product, Service, Testimonial, FAQItem } from '../types';

export const COMPANY_INFO = {
  name: "JUBNAZ Organic Global Market Ltd",
  shortName: "JUBNAZ ORGANIC",
  tagline: "Premium Organic Agricultural Products You Can Trust",
  subheadline: "JUBNAZ Organic Global Market Ltd supplies quality cashew nuts, palm kernel produce, agricultural commodities, and other organic products to customers across Nigeria and beyond.",
  location: "FCT Abuja, Nigeria",
  address: "Plot 1422, Central Business District, FCT Abuja, Nigeria",
  phone: "+234 9166 806 226",
  email: "jubnazplus223@gmail.com",
  whatsapp: "+2349166806226",
  whatsappFormatted: "+234 9166 806 226",
  whatsappUrl: "https://wa.me/2349166806226?text=Hello%20JUBNAZ%20Organic%20Global%20Market%20Ltd,%20I%20would%20like%20to%20inquire%20about%20your%20organic%20agricultural%20products.",
  hours: "Monday - Saturday: 8:00 AM - 6:00 PM (WAT)",
  yearEstablished: "2020",
  regNumber: "RC-1784920",
  exportLicense: "NEPC/EX/FCT/2022/849",
  socials: {
    facebook: "https://facebook.com/jubnazorganic",
    instagram: "https://instagram.com/jubnazorganic",
    whatsapp: "https://wa.me/2349166806226",
    linkedin: "https://linkedin.com/company/jubnaz-organic-global-market"
  }
};

export const SERVICES_LIST: Service[] = [
  {
    id: "cashew-supply",
    title: "Supply of Cashew Nuts",
    iconName: "Nut",
    shortDesc: "Sourcing and bulk supply of premium raw cashew nuts (RCN) and processed cashew kernels with optimal KOR ratings.",
    fullDesc: "We specialize in direct sourcing of raw cashew nuts (RCN) from top farming regions in Nigeria. Our cashew nuts undergo thorough drying, moisture testing, and grading to meet international buyer specifications with minimum KOR of 48-52 lbs.",
    features: [
      "High Kernel Output Ratio (KOR 48-52+ lbs)",
      "Moisture level below 8%-10%",
      "Nut count 180 - 200 per kg",
      "Direct farmgate sourcing & quality control",
      "Jute bag packaging for export"
    ]
  },
  {
    id: "palm-kernel",
    title: "Supply of Palm Kernel Produce",
    iconName: "Trees",
    shortDesc: "High-grade palm kernels, crude palm kernel oil (CPKO), and high-protein palm kernel cake (PKC).",
    fullDesc: "JUBNAZ Organic supplies top-quality palm kernels processed for optimal oil extraction and animal feed production. We supply both crushed kernels and crude palm kernel oil directly to industrial processors and international markets.",
    features: [
      "Cleaned, well-dried palm kernels",
      "Low Free Fatty Acid (FFA) content",
      "Crude Palm Kernel Oil (CPKO) supply",
      "Palm Kernel Cake (PKC) for livestock feed",
      "Bulk tanker or containerized loading"
    ]
  },
  {
    id: "agric-produce",
    title: "Agricultural Produce Supply",
    iconName: "Sprout",
    shortDesc: "Reliable bulk supply of organic food grains, oilseeds, legumes, and industrial agricultural crops.",
    fullDesc: "We bridge the gap between rural Nigerian farmers and commercial processors. Our supply covers non-GMO soybeans, sesame seeds, sorghum, yellow corn, and dried split ginger.",
    features: [
      "Strict organic & non-GMO standards",
      "Thorough cleaning and machine sorting",
      "Custom bulk quantity fulfillments",
      "Year-round supply stability",
      "Competitive farm-gate pricing"
    ]
  },
  {
    id: "commodity-trading",
    title: "Organic Commodity Trading",
    iconName: "TrendingUp",
    shortDesc: "Domestic and international trading of certified organic cash crops and specialty commodities.",
    fullDesc: "Our trading division connects international buyers with premium Nigerian organic commodities. We navigate trade agreements, phytosanitary certifications, and export logistics seamlessly.",
    features: [
      "Full export documentation compliance",
      "Transparent market pricing",
      "SGS / Bureau Veritas quality inspection",
      "Hedging & flexible contract terms",
      "Ethical fair-trade farmer partnerships"
    ]
  },
  {
    id: "bulk-export",
    title: "Bulk Agricultural Export",
    iconName: "Ship",
    shortDesc: "End-to-end export logistics, port clearing, shipping container loading, and international freight coordination.",
    fullDesc: "With established logistics channels at Apapa and Onne ports, we manage containerization, phytosanitary inspections, NEPC export clearance, and FOB/CIF shipping to ports in Asia, Europe, Middle East, and the Americas.",
    features: [
      "FOB and CIF delivery options",
      "Container stuffing with moisture absorbers",
      "Phytosanitary & Fumigation certification",
      "Letter of Credit (L/C) payment options",
      "Real-time shipment tracking"
    ]
  },
  {
    id: "farm-sourcing",
    title: "Sourcing of Farm Produce",
    iconName: "Tractor",
    shortDesc: "Direct contract farming and cooperative sourcing networks across 12+ agricultural states in Nigeria.",
    fullDesc: "We partner directly with over 450 agricultural cooperatives in Kogi, Oyo, Kwara, Benue, Taraba, and Kaduna. This eliminates middlemen and guarantees fresh, traceable, pesticide-free produce.",
    features: [
      "100% Traceable supply chain",
      "Empowerment of local smallholder farmers",
      "Zero chemical residue standard",
      "Aggregate storage hubs in FCT Abuja",
      "Contract cultivation on request"
    ]
  },
  {
    id: "quality-testing",
    title: "Quality Control & Lab Testing",
    iconName: "ShieldCheck",
    shortDesc: "Rigorous quality inspection, moisture analysis, KOR evaluation, and organic purity verification.",
    fullDesc: "Every batch of agricultural produce handled by JUBNAZ Organic undergoes strict laboratory testing before packaging and dispatch to guarantee zero contamination and exact client specifications.",
    features: [
      "In-house and third-party laboratory testing",
      "Aflatoxin and pesticide residue checks",
      "Moisture meter certification",
      "Quality assurance certificate with each lot"
    ]
  }
];

export const PRODUCTS_LIST: Product[] = [
  {
    id: "raw-cashew-nuts",
    name: "Premium Raw Cashew Nuts (RCN)",
    category: "cashew",
    shortDesc: "High KOR raw cashew nuts sourced from top Nigerian cashew belts, well-dried and sun-cured.",
    fullDesc: "Our Raw Cashew Nuts (RCN) are collected from mature orchards in Kogi, Kwara, and Oyo states. Thoroughly sun-dried to maintain low moisture levels, our cashews yield excellent kernel output ratios preferred by international processing plants.",
    image: "https://imgur.com/Sj0juSi.png",
    grade: "Grade A Export Quality",
    moistureContent: "8.0% - 9.5% max",
    kor: "48 - 52 lbs / 80kg",
    packagingOptions: ["80kg Jute Bags", "100kg Burlap Bags", "Custom Bulk Container"],
    minOrderQuantity: "18 Metric Tons (1 x 20ft Container)",
    origin: "Kogi / Kwara / Oyo, Nigeria",
    popular: true
  },
  {
    id: "cashew-kernels-ww320",
    name: "Organic Cashew Nuts",
    category: "cashew",
    shortDesc: "Premium grade organic cashew nuts, naturally processed, crisp and rich in natural oils and nutrients.",
    fullDesc: "Our Organic Cashew Nuts are carefully harvested and sorted to maintain the highest purity, crisp texture, and rich natural flavor. Nitrogen-flushed vacuum packed to retain ultimate freshness for international export and premium snack consumption.",
    image: "https://imgur.com/I3ZJ2Tf.png",
    grade: "Organic Whole Export Grade",
    moistureContent: "4.5% - 5.0% max",
    purity: "99.5% Clean",
    packagingOptions: ["25 lbs Vacuum Tins (2 x 25lbs per carton)", "50 lbs Flexi Vacuum Bags"],
    minOrderQuantity: "1 Metric Ton",
    origin: "FCT Abuja Processing Facility, Nigeria",
    popular: true
  },
  {
    id: "raw-palm-kernels",
    name: "Organic Palm Fruits",
    category: "palm",
    shortDesc: "Freshly harvested organic oil palm fruits rich in natural palm oil, lauric content, and nutrients.",
    fullDesc: "Harvested directly from prime organic palm plantations in Nigeria. Our fresh oil palm fruits are meticulously sorted and handled under strict quality standards to ensure maximum oil yield and freshness for processing.",
    image: "https://imgur.com/0N4s45y.png",
    grade: "Fresh Organic Harvest Grade",
    moistureContent: "Optimal Fresh Harvest",
    purity: "100% Organic & Fresh",
    packagingOptions: ["Ventilated Export Crates", "Bulk Container Transport", "50kg PP Woven Bags"],
    minOrderQuantity: "5 Metric Tons",
    origin: "South-Central Oil Palm Belt, Nigeria",
    popular: true
  },
  {
    id: "palm-kernel-oil-cake",
    name: "Jubnaz Organic Palm Oil",
    category: "palm",
    shortDesc: "100% pure, unrefined organic red palm oil rich in carotenes, vitamin E, and natural antioxidants.",
    fullDesc: "Sourced from fresh organic oil palm fruit bunches, Jubnaz Organic Palm Oil is cold-pressed and filtered without synthetic chemicals, additives, or preservatives. Renowned for its rich golden-red color, authentic aroma, and superior nutritional value for culinary, dietary, and cosmetic applications worldwide.",
    image: "https://imgur.com/1y897t5.png",
    grade: "Grade A Extra Virgin Organic Red Palm Oil",
    moistureContent: "0.1% - 0.25% max",
    purity: "100% Pure Organic & Unrefined",
    packagingOptions: ["1L / 4L / 5L Food-Grade Bottles", "25L Jerry Cans", "200L Steel Drums", "Flexitank Containers"],
    minOrderQuantity: "2 Metric Tons",
    origin: "Abuja & Southern Agricultural Belt, Nigeria",
    popular: true
  },
  {
    id: "organic-sesame-seeds",
    name: "Natural Organic Sesame Seeds (Beniseed)",
    category: "organic",
    shortDesc: "Cleaned natural white and hulled sesame seeds with oil content above 50%.",
    fullDesc: "Premium Nigerian sesame seeds (Beniseed) known worldwide for rich aroma and high oil content. Machine cleaned and optical sorted to achieve 99.9% purity for bakery and oil pressing industries.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    grade: "First Grade Natural White / Hulled",
    moistureContent: "6.0% max",
    purity: "99.9% Machine Cleaned",
    packagingOptions: ["50kg PP Bags", "25kg Paper Bags"],
    minOrderQuantity: "19 Metric Tons (1 x 20ft Container)",
    origin: "Benue & Jigawa State Farm Networks, Nigeria",
    popular: true
  },
  {
    id: "dried-split-ginger",
    name: "Fresh and Dehydrated Split Ginger",
    category: "organic",
    shortDesc: "Cleaned fresh and dehydrated split ginger with intense pungency, rich oleoresin content, and low moisture.",
    fullDesc: "Our Fresh and Dehydrated Split Ginger is harvested from prime Nigerian ginger belts, thoroughly washed, split, and dehydrated under controlled hygienic conditions. Renowned globally for high essential oil content, intense aroma, and superior pungency for culinary spices, herbal tea blends, and pharmaceutical extraction.",
    image: "https://imgur.com/KUNenZZ.png",
    grade: "Export Grade Fresh & Dehydrated Split",
    moistureContent: "8.0% - 10.0% max",
    purity: "98.5% Clean, Low Dust",
    packagingOptions: ["40kg Jute Bags", "50kg Polypropylene Bags", "Custom Sealed Export Packaging"],
    minOrderQuantity: "14 Metric Tons",
    origin: "Kaduna & Nasarawa States, Nigeria",
    popular: true
  },
  {
    id: "dried-organic-cocoa",
    name: "Dried Organic Cocoa",
    category: "organic",
    shortDesc: "Sustainably harvested dried organic cocoa beans rich in deep chocolate flavor, natural aroma, and cocoa butter.",
    fullDesc: "Our Dried Organic Cocoa beans are harvested from certified organic cocoa farms in Nigeria, naturally fermented, and sun-dried under controlled conditions. High in cocoa butter content and rich in antioxidants, they are ideal for chocolate manufacturing, cocoa powder production, and gourmet confectionery.",
    image: "https://imgur.com/MCtNc0T.png",
    grade: "Grade 1 Export Organic Quality",
    moistureContent: "7.0% - 8.0% max",
    purity: "99% Clean & Well-Fermented",
    packagingOptions: ["64kg Export Jute Bags", "Custom Sealed Bulk Containers"],
    minOrderQuantity: "10 Metric Tons",
    origin: "Ondo, Osun & Cross River Cocoa Belts, Nigeria"
  },
  {
    id: "fresh-and-dried-organic-cocoa",
    name: "Fresh and Dried Organic Cocoa",
    category: "organic",
    shortDesc: "Premium fresh and dried organic cocoa beans rich in deep flavor, aroma, and natural cocoa butter.",
    fullDesc: "Our Fresh and Dried Organic Cocoa beans are sustainably harvested and meticulously processed in prime Nigerian cocoa belts. Well-fermented and sun-dried to ensure optimal moisture levels, rich aromatic flavor profiles, and high cocoa butter yield preferred by global chocolatiers and beverage manufacturers.",
    image: "https://imgur.com/LcxMkeL.png",
    grade: "Grade 1 Export Organic Quality",
    moistureContent: "7.0% - 8.0% max",
    purity: "99% Clean & Well-Fermented",
    packagingOptions: ["64kg Export Jute Bags", "Custom Sealed Bulk Containers"],
    minOrderQuantity: "12 Metric Tons",
    origin: "Ondo, Osun & Cross River Cocoa Belts, Nigeria",
    popular: true
  },
  {
    id: "plantain-farm",
    name: "Plantain Farm",
    category: "organic",
    shortDesc: "Fresh, naturally grown organic plantains and high-yield suckers directly from prime plantations.",
    fullDesc: "Our Plantain Farm produces premium fresh organic plantains and high-yielding plantain suckers. Cultivated using sustainable, chemical-free organic farming practices in fertile Nigerian soil to ensure nutrient-rich, top-quality yield for fresh markets, food processing, and export.",
    image: "https://imgur.com/PyoW0iw.png",
    grade: "Grade A Fresh Organic Produce",
    moistureContent: "Optimal Fresh Harvest",
    purity: "100% Organic & Chemical-Free",
    packagingOptions: ["Ventilated Export Crates", "Custom Bulk Packaging", "Rigid Shipping Cartons"],
    minOrderQuantity: "5 Metric Tons",
    origin: "Ondo, Edo & Ogun Plantain Belts, Nigeria",
    popular: true
  },
  {
    id: "organic-kola-nut",
    name: "Organic Kola Nut (Cola Nitida & Cola Acuminata)",
    category: "organic",
    shortDesc: "Premium organic red and white kola nuts rich in caffeine, natural antioxidants, and cultural significance.",
    fullDesc: "Organically grown and harvested from mature Cola trees in Western and Southern Nigeria. Our fresh and dried Organic Kola Nuts (Cola Nitida / Cola Acuminata) are carefully selected, cleaned, and sorted. Renowned globally as a vital raw material for pharmaceutical extraction, beverage formulation, energy supplements, and traditional ceremonies.",
    image: "https://imgur.com/9LkJQMA.png",
    grade: "Export Grade Fresh / Dehydrated Whole",
    moistureContent: "10.0% - 12.0% max (Dehydrated)",
    purity: "100% Organic & Chemical-Free",
    packagingOptions: ["25kg / 50kg Jute Sacks", "Ventilated Export Crates", "Custom Sealed Bags"],
    minOrderQuantity: "1 Metric Ton",
    origin: "Oyo, Ogun, Osun & Ondo States, Nigeria",
    popular: true
  },
  {
    id: "dried-cayenne-pepper",
    name: "Organic Dried Cayenne Pepper (African Red Pepper)",
    category: "organic",
    shortDesc: "Sun-dried whole and crushed red cayenne peppers known for high heat (SHU 30,000-50,000) and rich aroma.",
    fullDesc: "Pungent, sun-cured organic red cayenne peppers cultivated by indigenous Nigerian pepper farmers. Free from synthetic coloring, aflatoxins, or artificial preservatives. Ideal for spice blenders, culinary seasoning, and industrial food sauce formulations.",
    image: "https://imgur.com/Z3a4kM9.png",
    grade: "Export Grade Whole / Crushed Flakes",
    moistureContent: "9.0% - 10.5% max",
    purity: "99% Clean, Aflatoxin Free",
    packagingOptions: ["25kg Jute Sacks", "50kg PP Woven Bags", "Vacuum Sealed Pouches"],
    minOrderQuantity: "5 Metric Tons",
    origin: "Kano, Kaduna & Oyo States, Nigeria"
  },
  {
    id: "fermented-locust-beans",
    name: "Organic Processed Locust Beans (Iru / Dawadawa)",
    category: "organic",
    shortDesc: "Nutrient-rich fermented African locust bean seasoning (Iru) produced under hygienic processing standards.",
    fullDesc: "Rich in natural plant protein, essential vitamins, and deep umami savory flavor, our processed organic locust beans (Parkia biglobosa) are thoroughly fermented, solar-dried, and packaged for domestic food service and international diaspora markets.",
    image: "https://imgur.com/ZNS8XzM.png",
    grade: "Dehydrated Export Grade Whole / Paste",
    moistureContent: "7.0% - 9.0% max",
    purity: "100% Organic & Preservative-Free",
    packagingOptions: ["1kg / 5kg Sealed Air-Tight Buckets", "25kg Foil Food Bags", "100g Retail Pouches"],
    minOrderQuantity: "500 Kg",
    origin: "Kwara, Oyo & Benue States, Nigeria"
  },
  {
    id: "dried-powdered-bean-flour",
    name: "Dried Powdered Bean Flour",
    category: "organic",
    shortDesc: "Finely milled 100% pure organic peeled bean flour for quick, effortless preparation of akara, moi-moi, and soups.",
    fullDesc: "Made from carefully selected, stone-free organic Nigerian beans. Washed, peeled, dehydrated, and finely milled under strict hygienic conditions. 100% natural and preservative-free, preserving high protein content and natural flavor for instant preparation of delicious akara, moi-moi, and gourmet recipes.",
    image: "https://imgur.com/mUWSzwo.png",
    grade: "Superfine Export Grade Powder",
    moistureContent: "6.0% - 8.0% max",
    purity: "100% Pure, Stone & Grit Free",
    packagingOptions: ["1kg / 5kg / 10kg Moisture-Proof Sealed Bags", "25kg Master Export Sacks"],
    minOrderQuantity: "1 Metric Ton",
    origin: "Kano, Niger & Benue States, Nigeria",
    popular: true
  },
  {
    id: "unrefined-shea-butter",
    name: "Unrefined Organic Raw Shea Butter",
    category: "organic",
    shortDesc: "Grade A 100% natural unrefined ivory/yellow shea butter cold-extracted for cosmetic and food industries.",
    fullDesc: "Handcrafted by women cooperative networks in central Nigeria using traditional cold-pressing and clean filtration methods. Deeply moisturizing, rich in vitamins A, E, and cinnamic acid. Preferred by global skincare, cosmetics, and confectionery makers.",
    image: "https://imgur.com/QxM7dzG.png",
    grade: "Grade A Raw Unrefined (Ivory / Yellow)",
    moistureContent: "0.05% max",
    purity: "100% Pure Chemical-Free",
    packagingOptions: ["25kg Food-Grade Plastic Containers", "200kg Steel Drums", "Bulk Box Liners"],
    minOrderQuantity: "1 Metric Ton",
    origin: "Niger, Kwara & Kebbi States, Nigeria",
    popular: true
  },
  {
    id: "palm-kernel-shell",
    name: "Industrial Palm Kernel Shells (PKS)",
    category: "palm",
    shortDesc: "High-calorific eco-friendly biomass fuel and industrial raw material derived from palm kernel processing.",
    fullDesc: "Palm Kernel Shell (PKS) is a high-density agricultural byproduct widely utilized as a green biomass fuel for industrial boilers, cement kilns, and power stations. Offers high calorific heat value (over 4,000 kcal/kg) with minimal ash and sulfur emissions.",
    image: "https://imgur.com/1I4JCdO.png",
    grade: "Industrial Biomass Energy Grade",
    moistureContent: "12.0% - 15.0% max",
    purity: "Low Dust & Foreign Matter",
    packagingOptions: ["Jumbo Tonne Bags (1,000kg)", "Bulk Vessel Container Loading"],
    minOrderQuantity: "25 Metric Tons (1 x 20ft Container)",
    origin: "Southern Oil Palm Region, Nigeria"
  },
  {
    id: "dried-pumpkin-leaves",
    name: "Dried Organic Pumpkin Leaves (Ugu Leaves)",
    category: "organic",
    shortDesc: "Dehydrated Telfairia occidentalis (Ugu) leaves solar-dried to preserve deep green color and high iron content.",
    fullDesc: "Rich in iron, folic acid, and essential dietary fiber, our dried pumpkin (Ugu) leaves are grown organically without artificial pesticides. Gently dehydrated to retain their vibrant green color, delicate aroma, and nutritional density for long shelf-life global export.",
    image: "https://imgur.com/ftyrfAH.png",
    grade: "Grade A Solar-Dried Whole Leaf",
    moistureContent: "6.0% - 8.0% max",
    purity: "100% Pesticide Free",
    packagingOptions: ["100g / 250g / 500g Vacuum Zip Pouches", "10kg Master Cartons"],
    minOrderQuantity: "200 Kg",
    origin: "Imo, Anambra & Cross River States, Nigeria"
  },
  {
    id: "organic-crayfish",
    name: "Organic Crayfish",
    category: "organic",
    shortDesc: "Hygienically sun-dried and smoked organic crayfish rich in protein, essential minerals, and rich savory flavor.",
    fullDesc: "Sourced directly from pristine coastal waterways in Southern Nigeria. Our Organic Crayfish is sustainably harvested, thoroughly sorted to eliminate sand and grit, and solar-dried or gently smoked under hygienic conditions to lock in authentic aroma, rich umami taste, and high nutritional density for culinary and export markets.",
    image: "https://imgur.com/cslK8vK.png",
    grade: "Export Grade Sun-Dried & Smoked",
    moistureContent: "8.0% - 10.0% max",
    purity: "99% Sand & Grit-Free Purity",
    packagingOptions: ["25kg Polypropylene Sacks", "500g / 1kg Stand-Up Sealed Pouches", "Master Export Cartons"],
    minOrderQuantity: "500 Kg",
    origin: "Akwa Ibom, Cross River & Bayelsa Coastal Belts, Nigeria",
    popular: true
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "quality",
    title: "Quality Products",
    iconName: "Award",
    description: "Every shipment undergoes rigorous laboratory testing, moisture control, and KOR verification to guarantee export-grade purity.",
    color: "from-amber-500/20 to-yellow-600/10"
  },
  {
    id: "delivery",
    title: "Reliable Delivery",
    iconName: "Truck",
    description: "Strong logistics network connecting Abuja and seaport hubs for timely domestic distribution and international container shipping.",
    color: "from-blue-600/20 to-indigo-800/10"
  },
  {
    id: "pricing",
    title: "Competitive Pricing",
    iconName: "DollarSign",
    description: "Direct farmgate sourcing eliminates middleman markups, giving our clients maximum value for bulk commodity orders.",
    color: "from-emerald-600/20 to-teal-800/10"
  },
  {
    id: "trusted",
    title: "Trusted Business",
    iconName: "ShieldCheck",
    description: "Fully registered in FCT Abuja, Nigeria with official export licenses and NEPC certification for transparent global trading.",
    color: "from-purple-600/20 to-indigo-900/10"
  },
  {
    id: "satisfaction",
    title: "Customer Satisfaction",
    iconName: "ThumbsUp",
    description: "Dedicated account managers, real-time order tracking, flexible payment terms, and personalized export assistance.",
    color: "from-amber-600/20 to-orange-700/10"
  },
  {
    id: "service",
    title: "Professional Service",
    iconName: "Briefcase",
    description: "Decades of combined expertise in commodity inspection, phytosanitary clearance, custom packaging, and international trade law.",
    color: "from-cyan-600/20 to-blue-800/10"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Alhaji Ibrahim Usman",
    role: "Procurement Director",
    company: "SunAgro Processing Plants Ltd",
    location: "Kano, Nigeria",
    quote: "JUBNAZ Organic has been our primary raw cashew nut supplier for over 3 years. Their KOR consistency and zero-moisture spoilage rate have drastically boosted our factory's processing output.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    verifiedCommodity: "Raw Cashew Nuts (RCN)"
  },
  {
    id: "t2",
    name: "Dr. Chen Wei",
    role: "International Grain & Commodity Trader",
    company: "Sino-Global Agri Import Corp",
    location: "Guangzhou, China",
    quote: "Exemplary export logistics! JUBNAZ Organic managed our 200 metric ton sesame seed order with full phytosanitary clearance and delivered right on schedule to Qingdao Port.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    verifiedCommodity: "Organic Sesame Seeds & Cashews"
  },
  {
    id: "t3",
    name: "Mrs. Blessing Okonjo",
    role: "Managing Director",
    company: "Golden Palm Feeds & Oils",
    location: "Lagos, Nigeria",
    quote: "When sourcing palm kernel produce in bulk, integrity is everything. JUBNAZ Organic Global Market Ltd delivers exact metric ton weights and top grade CPKO without fail.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    verifiedCommodity: "Palm Kernel Cake & Oil"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Orders & Export",
    question: "What is the minimum order quantity (MOQ) for international bulk export?",
    answer: "Our standard export MOQ for commodities like Raw Cashew Nuts, Sesame Seeds, and Split Ginger is 1 x 20ft container (approx. 14 to 19 Metric Tons depending on the crop). For domestic supply within Nigeria, smaller bulk orders starting from 1 to 5 Metric Tons can be accommodated."
  },
  {
    id: "faq-2",
    category: "Quality & Testing",
    question: "How does JUBNAZ Organic guarantee product quality and KOR levels?",
    answer: "We perform multi-stage quality control. Samples are drawn at the farmgate, moisture tested with calibrated meters, and KOR evaluated (for cashews) before bagging. Prior to shipment, an independent inspection agency (e.g., SGS or Bureau Veritas) can be commissioned for phytosanitary and purity certificates."
  },
  {
    id: "faq-3",
    category: "Logistics & Payment",
    question: "What payment terms and shipping options do you support?",
    answer: "We accept Irrevocable Confirmed Letter of Credit (L/C at Sight), Telegraphic Transfer (T/T - Deposit + Balance upon B/L copy), and Bank Guarantees. For shipping terms, we offer FOB (Apapa/Onne Port) and CIF to major global seaports."
  },
  {
    id: "faq-4",
    category: "Orders & Export",
    question: "Where is JUBNAZ Organic Global Market Ltd located?",
    answer: "Our corporate headquarters and aggregate hub is located in FCT Abuja, Nigeria. We maintain sourcing depots across key agricultural states including Kogi, Kwara, Oyo, Benue, Kaduna, and Kano."
  },
  {
    id: "faq-5",
    category: "Quality & Testing",
    question: "Are your agricultural products 100% organic?",
    answer: "Yes! All our crops are harvested from naturally cultivated farms that do not rely on synthetic chemical fertilizers or harmful pesticides, preserving natural nutritional integrity and organic compliance."
  }
];

export const STATS = [
  { label: "Metric Tons Exported", value: "15,000+", suffix: "MT" },
  { label: "Organic Certified Rate", value: "100%", suffix: "Pure" },
  { label: "Farmer Cooperatives", value: "450+", suffix: "Partners" },
  { label: "Global Trade Countries", value: "18+", suffix: "Nations" }
];
