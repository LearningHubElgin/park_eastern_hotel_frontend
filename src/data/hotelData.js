export const hotelInfo = {
  name: "Hotel Park Eastern",
  tagline: "A Sanctuary of Modern Luxury & Refined Living",
  subheading: "Where contemporary architectural elegance meets heartfelt warmth, unforgettable rooftop vistas at Park Sky Lounge, and master culinary artistry at The Wave.",
  address: "Park Eastern Avenue, Central City Enclave, Kolkata, West Bengal 700019",
  phone: "+91 98300 12345",
  altPhone: "+91 80170 54321",
  email: "reservations@parkeasternhotel.com",
  whatsapp: "+919830012345",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  stats: [
    { value: "48+", label: "Bespoke Rooms & Suites" },
    { value: "2", label: "Award-Winning Dining Venues" },
    { value: "360°", label: "Skyline Rooftop Lounge" },
    { value: "4.9★", label: "Guest Satisfaction Rating" }
  ]
};

export const heroSlides = [
  {
    id: "sky-lounge",
    image: "/images/hero_sky_lounge_night.jpg",
    title: "Park Sky Lounge",
    subtitle: "Rooftop Nights Under The City Skyline",
    description: "Pergola seating, ambient glows, craft mixology, and breezy evenings high above the avenue.",
    badge: "Exclusive Rooftop Experience",
    ctaText: "Discover The Lounge",
    ctaLink: "#dining"
  },
  {
    id: "exterior",
    image: "/images/exterior_day_facade.jpg",
    title: "Modern Architectural Distinction",
    subtitle: "Welcome to Hotel Park Eastern",
    description: "A striking presence combining timeless proportions, refined textures, and warm personal hospitality.",
    badge: "Premier Hospitality",
    ctaText: "Explore Accommodations",
    ctaLink: "#rooms"
  },
  {
    id: "presidential",
    image: "/images/room_presidential_suite.jpg",
    title: "The Presidential Suite",
    subtitle: "Sanctuary of Supreme Comfort",
    description: "Expansive floor-to-ceiling city views, plush pillow-top king beds, and bespoke concierge attention.",
    badge: "Signature Living",
    ctaText: "Reserve Your Stay",
    ctaLink: "#rooms"
  },
  {
    id: "wave-dining",
    image: "/images/dining_wave_restaurant_1.jpg",
    title: "The Wave Restaurant & Cafe",
    subtitle: "Artisan Culinary Excellence",
    description: "Surrounded by emerald velvet, botanical canopies, and exquisite multi-cuisine masterworks.",
    badge: "Gastronomic Indulgence",
    ctaText: "View Dining Menus",
    ctaLink: "#dining"
  }
];

export const rooms = [
  {
    id: "standard-room",
    name: "Standard Room",
    tagline: "Cozy acoustic comfort with modern amenities and warm ambient lighting",
    category: "Standard",
    totalRooms: 11,
    price: 3500,
    originalPrice: 4200,
    size: "280 sq.ft",
    occupancy: "2 Adults",
    bed: "Queen Bed",
    view: "City View",
    image: "/images/standrad/Standard rooms 2.jpg",
    additionalImages: [
      "/images/standrad/IL4A8020 - Copy.jpg",
      "/images/standrad/IL4A8017 - Copy.jpg",
      "/images/standrad/IL4A8028.jpg"
    ],
    amenities: [
      "Soundproof Observation Window",
      "Crisp Egyptian Cotton Linens",
      "43-inch Smart LED TV",
      "High-Speed Wi-Fi Access",
      "En-suite Bathroom with Rain Shower",
      "Tea & Coffee Maker",
      "24/7 Room Service"
    ],
    features: ["Complimentary Breakfast at The Wave", "Daily Housekeeping Service"],
    popular: false
  },
  {
    id: "standard-twin",
    name: "Standard Twin Room",
    tagline: "Ideal for friends or corporate colleagues with twin comfort bedding",
    category: "Standard Twin",
    totalRooms: 5,
    price: 4000,
    originalPrice: 4800,
    size: "310 sq.ft",
    occupancy: "2 Adults",
    bed: "Two Twin Beds",
    view: "Avenue View",
    image: "/images/room_executive_twin.jpg",
    additionalImages: [
      "/images/room_wardrobe_service.jpg",
      "/images/room_luxury_towels.jpg"
    ],
    amenities: [
      "Two Comfort Twin Beds with Crisp Linens",
      "Dedicated High-Speed Workstation",
      "Silent Air Conditioning System",
      "43-inch Smart LED TV",
      "Complimentary Bottled Spring Water",
      "Modern Bathroom with Luxury Toiletries",
      "In-Room Laundry & Valet Service"
    ],
    features: ["Complimentary Breakfast at The Wave", "High-Speed Wi-Fi Access"],
    popular: false
  },
  {
    id: "premium-room",
    name: "Premium Room",
    tagline: "Spacious panoramic room with plush king bed and elevated city vistas",
    category: "Premium",
    totalRooms: 8,
    price: 5000,
    originalPrice: 6000,
    size: "380 sq.ft",
    occupancy: "2-3 Adults",
    bed: "King Bed",
    view: "Panoramic City View",
    image: "/images/room_master_royal_king.jpg",
    additionalImages: [
      "/images/room_luxury_monogrammed_linens.jpg",
      "/images/room_lounge_workspace.jpg"
    ],
    amenities: [
      "Floor-to-Ceiling Observation Windows",
      "Plush Pillow-Top King Bed with Gold Runners",
      "Comfort Lounge Armchair & Coffee Table",
      "Smart Climate Control & 50-inch 4K TV",
      "High-Speed Fiber Internet",
      "Minibar & Refreshment Center",
      "Luxury Bath Amenities & Rain Shower"
    ],
    features: ["Complimentary Breakfast at The Wave", "Priority Sky Lounge Seating"],
    popular: true
  },
  {
    id: "executive-room",
    name: "Executive Room",
    tagline: "Expansive skyline room featuring dedicated lounge seating and work desk",
    category: "Executive",
    totalRooms: 4,
    price: 6000,
    originalPrice: 7200,
    size: "450 sq.ft",
    occupancy: "2-3 Adults",
    bed: "California King Bed",
    view: "Panoramic Skyline View",
    image: "/images/room_presidential_suite_view.jpg",
    additionalImages: [
      "/images/room_suite_executive_lounge.jpg",
      "/images/room_luxury_towels.jpg"
    ],
    amenities: [
      "Panoramic Floor-to-Ceiling Skyline Windows",
      "Dedicated Living Lounge & Executive Work Desk",
      "Signature Park Eastern Monogrammed Linens",
      "55-inch 4K Ultra HD Smart TV",
      "High-Speed Wi-Fi 6 Connection",
      "Italian Marble Bathroom & Rain Shower",
      "In-Room Espresso & Artisan Tea Bar",
      "24/7 Dedicated In-Room Dining"
    ],
    features: ["Complimentary Breakfast at The Wave", "Priority Sky Lounge Access", "Late Checkout (Subject to Availability)"],
    popular: true
  }
];

export const diningVenues = [
  {
    id: "park-sky-lounge",
    name: "Park Sky Lounge",
    type: "Rooftop Terrace & Pergola Lounge",
    timings: "5:30 PM – 12:30 AM Daily",
    cuisine: "Gourmet Finger Foods, Tandoori Platters, Continental & Mixology",
    ambience: "Open-Air Skyline, Neon Chic, Pergola Lighting & Live Music",
    coverImage: "/images/hero_sky_lounge_night.jpg",
    images: [
      "/images/dining_sky_lounge_pergola.jpg",
      "/images/dining_terrace_seating.jpg",
      "/images/dining_glass_veranda.jpg",
      "/images/event_live_musicians.jpg"
    ],
    description: "Perched high on the hotel terrace, Park Sky Lounge delivers an electrifying rooftop experience. Under glowing geometric pergolas and the open night sky, enjoy craft mocktails, sizzling appetizers, and soulful live musical sessions.",
    highlights: [
      "Open-air panoramic cityscape",
      "Signature rooftop neon photo wall",
      "Soulful acoustic & live band performances",
      "Intimate pergola dining for couples & groups"
    ]
  },
  {
    id: "the-wave-restaurant",
    name: "The Wave Restaurant & Cafe",
    type: "Fine Dining & All-Day Multi-Cuisine",
    timings: "7:00 AM – 11:00 PM Daily",
    cuisine: "North Indian, Pan-Asian, Oriental Sizzlers & Continental Classics",
    ambience: "Emerald Velvet Seating, Hanging Botanical Greenery & Warm Wood Paneling",
    coverImage: "/images/dining_wave_restaurant_1.jpg",
    images: [
      "/images/dining_wave_restaurant_2.jpg",
      "/images/dining_buffet_spread.jpg",
      "/images/food_chefs_kitchen.jpg"
    ],
    description: "An oasis of sophistication on the ground floor. The Wave invites you into a lush botanical setting with emerald curved sofas, warm fluted paneling, and an open kitchen where master chefs craft lavish buffets and à la carte marvels.",
    highlights: [
      "Lavish breakfast, lunch & dinner buffets",
      "Sumptuous curved emerald velvet booths",
      "Live chef culinary stations",
      "Private family dining corners"
    ]
  }
];

export const signatureDishes = [
  {
    name: "Chef's Signature Stuffed Cutlet",
    category: "Continental Fine Dining",
    description: "Golden crumbed artisan cutlet paired with whipped buttery potato purée, crisp sautéed farm greens, and balsamic coulis.",
    image: "/images/food_signature_cutlet.jpg",
    tag: "Chef's Special"
  },
  {
    name: "Sizzling Asian Wok Stir-Fry & Noodles",
    category: "Pan-Asian Delicacy",
    description: "Wok-seared spiced Asian vegetables and crisp bites served alongside steaming Hakka noodles and house dipping sauces.",
    image: "/images/food_sizzler_asian_wok.jpg",
    tag: "Crowd Favorite"
  },
  {
    name: "Crispy Golden Paneer Platter",
    category: "Tandoori & Starters",
    description: "Bite-sized cubes cooked to golden perfection with a delicate spiced crumb, served with mint raita and zesty chili dip.",
    image: "/images/food_paneer_crispy_platter.jpg",
    tag: "Vegetarian Gourmet"
  },
  {
    name: "Artisan Gourmet Croquettes",
    category: "Appetizers",
    description: "Handcrafted potato & cheese croquettes served on modern porcelain with herb emulsions and duo dipping sauces.",
    image: "/images/food_gourmet_croquettes.jpg",
    tag: "Signature Starter"
  }
];

export const facilitiesList = [
  {
    icon: "ConciergeBell",
    title: "Grand Arrival & 24/7 Concierge",
    subtitle: "Warm Hospitality from the First Moment",
    description: "Our multilingual concierge and front desk team ensure seamless check-in, personalized travel arrangements, and attentive 24-hour service.",
    image: "/images/facility_reception_desk.jpg",
    badge: "24/7 Service"
  },
  {
    icon: "Sparkles",
    title: "Sculptural Spiral Chandelier Lounge",
    subtitle: "Architectural Grandeur in Every Corner",
    description: "Relax in our high-ceiling lounge framed by modern illuminated ring chandeliers and tasteful mood lighting.",
    image: "/images/facility_spiral_chandelier.jpg",
    badge: "Signature Design"
  },
  {
    icon: "Flower2",
    title: "Botanical Living Staircase",
    subtitle: "Biophilic Urban Sanctuary",
    description: "Vertical lush greenery walls with embedded architectural strip lighting guiding you gracefully between hotel levels.",
    image: "/images/facility_green_staircase.jpg",
    badge: "Eco-Luxe"
  },
  {
    icon: "Wine",
    title: "Park Sky Lounge & Open-Air Pergola",
    subtitle: "Elevate Your Evenings",
    description: "Dine under stars with neon ambiance, panoramic breezes, artisanal drinks, and comfortable white lounge sets.",
    image: "/images/dining_sky_lounge_pergola.jpg",
    badge: "Rooftop"
  },
  {
    icon: "Music",
    title: "Live Musical Evenings & Rooftop Gigs",
    subtitle: "Vibrant Nightlife & Culture",
    description: "Immerse in soulful acoustic sessions, lively percussion, and musical evenings on our terrace under twilight skies.",
    image: "/images/event_live_musicians.jpg",
    badge: "Entertainment"
  },
  {
    icon: "CalendarCheck",
    title: "Grand Banquet & Celebration Hall",
    subtitle: "Milestones, Birthdays & Gala Dinners",
    description: "Equipped with state-of-the-art audiovisual setups, crystal cove ceilings, and tailored gourmet catering for your special events.",
    image: "/images/facility_crystal_ceiling.jpg",
    badge: "Events & Banquets"
  },
  {
    icon: "ShieldCheck",
    title: "Enchanted Fairy Light Entrance",
    subtitle: "An Unforgettable Arrival Experience",
    description: "A sparkling illuminated canopy walkway that welcomes you into the warm fold of Hotel Park Eastern.",
    image: "/images/entrance_night_tunnel.jpg",
    badge: "Signature Entrance"
  },
  {
    icon: "HeartHandshake",
    title: "Traditional Guest Welcome Ritual",
    subtitle: "Indian Warmth & Reverence",
    description: "Experience the timeless tradition of Indian guest reverence with ceremonial welcoming and heartfelt personal care.",
    image: "/images/event_traditional_welcome.jpg",
    badge: "Bespoke Tradition"
  }
];

export const galleryItems = [
  {
    id: 1,
    title: "Park Sky Lounge Rooftop at Dusk",
    category: "Dining",
    categoryLabel: "Rooftop & Dining",
    image: "/images/hero_sky_lounge_night.jpg",
    description: "The illuminated pergola and neon glow at Park Sky Lounge."
  },
  {
    id: 2,
    title: "Presidential Skyline Suite",
    category: "Rooms",
    categoryLabel: "Rooms & Suites",
    image: "/images/room_presidential_suite.jpg",
    description: "Spacious master bedroom with expansive floor-to-ceiling city views."
  },
  {
    id: 3,
    title: "Hotel Park Eastern Exterior Facade",
    category: "Architecture",
    categoryLabel: "Architecture",
    image: "/images/exterior_day_facade.jpg",
    description: "Modern architectural facade with gold brand arch emblem."
  },
  {
    id: 4,
    title: "The Wave Emerald Velvet Lounge",
    category: "Dining",
    categoryLabel: "Rooftop & Dining",
    image: "/images/dining_wave_restaurant_1.jpg",
    description: "Curved velvet booths and hanging botanical greenery ceiling."
  },
  {
    id: 5,
    title: "Chef's Stuffed Cutlet Masterpiece",
    category: "Culinary",
    categoryLabel: "Culinary Delights",
    image: "/images/food_signature_cutlet.jpg",
    description: "Signature plated cutlet with artisan mash and seasonal greens."
  },
  {
    id: 6,
    title: "Illuminated Fairy-Light Entrance Tunnel",
    category: "Architecture",
    categoryLabel: "Architecture",
    image: "/images/entrance_night_tunnel.jpg",
    description: "Glimmering night arch tunnel leading into the hotel lobby."
  },
  {
    id: 7,
    title: "Master Royal King Suite",
    category: "Rooms",
    categoryLabel: "Rooms & Suites",
    image: "/images/room_master_king.jpg",
    description: "Plush king bedding with damask accent wall and golden sconces."
  },
  {
    id: 8,
    title: "Live Musicians at Sky Lounge",
    category: "Events",
    categoryLabel: "Events & Celebrations",
    image: "/images/event_live_musicians.jpg",
    description: "Soulful live vocal and percussion performance on the rooftop deck."
  },
  {
    id: 9,
    title: "Grand Reception & Concierge Team",
    category: "Architecture",
    categoryLabel: "Architecture",
    image: "/images/facility_reception_desk.jpg",
    description: "The modern white concierge desk ready to welcome guests 24/7."
  },
  {
    id: 10,
    title: "Sizzling Asian Wok Noodles",
    category: "Culinary",
    categoryLabel: "Culinary Delights",
    image: "/images/food_sizzler_asian_wok.jpg",
    description: "Spicy wok delights tossed with freshest ingredients."
  },
  {
    id: 11,
    title: "Sculptural Spiral Chandelier Atrium",
    category: "Architecture",
    categoryLabel: "Architecture",
    image: "/images/facility_spiral_chandelier.jpg",
    description: "Modernist ring chandelier suspended in the grand interior."
  },
  {
    id: 12,
    title: "Traditional Aarti Welcome Ceremony",
    category: "Events",
    categoryLabel: "Events & Celebrations",
    image: "/images/event_traditional_welcome.jpg",
    description: "Guests honored with authentic traditional Indian welcome."
  },
  {
    id: 13,
    title: "Deluxe Room City Observation View",
    category: "Rooms",
    categoryLabel: "Rooms & Suites",
    image: "/images/room_deluxe_city_view.jpg",
    description: "Wide-angle panoramic window overlooking urban skyline."
  },
  {
    id: 14,
    title: "Sky Lounge Terrace Seating",
    category: "Dining",
    categoryLabel: "Rooftop & Dining",
    image: "/images/dining_terrace_seating.jpg",
    description: "Al fresco dining tables arranged under the stars."
  },
  {
    id: 15,
    title: "Lavish Buffet Spread at The Wave",
    category: "Dining",
    categoryLabel: "Rooftop & Dining",
    image: "/images/dining_buffet_spread.jpg",
    description: "Chafing dishes laden with gourmet North Indian and Continental delicacies."
  },
  {
    id: 16,
    title: "Executive Twin Studio Room",
    category: "Rooms",
    categoryLabel: "Rooms & Suites",
    image: "/images/room_executive_twin.jpg",
    description: "Two twin beds with crisp cotton linens for travelers."
  },
  {
    id: 17,
    title: "Golden Crispy Paneer Platter",
    category: "Culinary",
    categoryLabel: "Culinary Delights",
    image: "/images/food_paneer_crispy_platter.jpg",
    description: "Tantalizing bite-sized crispy snacks with tangy condiments."
  },
  {
    id: 18,
    title: "Milestone Celebration at Banquet Hall",
    category: "Events",
    categoryLabel: "Events & Celebrations",
    image: "/images/event_cake_celebration.jpg",
    description: "Joyous birthday and anniversary celebration surrounded by loved ones."
  },
  {
    id: 19,
    title: "Signature Embroidered Bath Linens",
    category: "Rooms",
    categoryLabel: "Rooms & Suites",
    image: "/images/room_luxury_towels.jpg",
    description: "Park Eastern gold arch embroidered pure cotton bath towels."
  },
  {
    id: 20,
    title: "Living Botanical Greenery Stairway",
    category: "Architecture",
    categoryLabel: "Architecture",
    image: "/images/facility_green_staircase.jpg",
    description: "Biophilic architectural stairs with lush plant walls and strip lighting."
  }
];

export const guestReviews = [
  {
    name: "Dr. Anirban Mukherjee",
    role: "Corporate Executive & Frequent Traveler",
    text: "The Park Sky Lounge on the rooftop is unmatched. Enjoying a craft drink under the glowing pergola with live acoustic music after a long day of meetings was pure bliss. Rooms are immaculate and staff is exceptional.",
    rating: 5,
    date: "November 2026",
    room: "Presidential Skyline Suite"
  },
  {
    name: "Sunita & Rajeev Kapoor",
    role: "Leisure Couple",
    text: "We hosted an intimate family anniversary at The Wave and stayed in the Master Royal King Room. The traditional welcome ritual melted our hearts. The cutlet and Asian sizzler prepared by the chef were five-star quality!",
    rating: 5,
    date: "October 2026",
    room: "Master Royal King Room"
  },
  {
    name: "Marcus Vance",
    role: "International Guest",
    text: "A true gem of modern hospitality. The floor-to-ceiling glass in the Deluxe room offered a great city view, the Wi-Fi was blazing fast, and the 24/7 concierge took care of every single transit need. Highly recommended!",
    rating: 5,
    date: "November 2026",
    room: "Deluxe City View Room"
  }
];
