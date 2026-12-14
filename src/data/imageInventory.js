// Complete inventory of all 49 unique hotel photographs classified into verified categories

export const imageInventory = [
  // 1. Hotel Exterior & Architecture
  {
    id: 'ext-day',
    filename: 'exterior_facade_day.jpg',
    url: '/images/exterior_facade_day.jpg',
    category: 'Architecture',
    categoryLabel: 'Architecture & Facade',
    title: 'Hotel Park Eastern Architectural Facade',
    caption: 'Modern multi-story building facade with the signature gold arch emblem and clean lines.',
    aspect: '4:3',
    featured: true
  },
  {
    id: 'ext-twilight',
    filename: 'exterior_facade_twilight.jpg',
    url: '/images/exterior_facade_twilight.jpg',
    category: 'Architecture',
    categoryLabel: 'Architecture & Facade',
    title: 'Twilight Property View & Entrance',
    caption: 'Illuminated evening facade featuring The Wave Cafe & Restro signage and arrival portico.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'ent-tunnel',
    filename: 'entrance_fairy_lights_tunnel.jpg',
    url: '/images/entrance_fairy_lights_tunnel.jpg',
    category: 'Architecture',
    categoryLabel: 'Architecture & Facade',
    title: 'Illuminated Arrival Tunnel',
    caption: 'Twinkling fairy-light archway canopy creating an enchanting arrival experience.',
    aspect: '3:4',
    featured: true
  },
  {
    id: 'int-spiral',
    filename: 'interior_spiral_chandelier.jpg',
    url: '/images/interior_spiral_chandelier.jpg',
    category: 'Architecture',
    categoryLabel: 'Lobby & Interiors',
    title: 'Sculptural Ring Chandelier',
    caption: 'Concentric ring chandelier suspended in the high-ceiling atrium.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'int-green-stairs',
    filename: 'interior_green_staircase.jpg',
    url: '/images/interior_green_staircase.jpg',
    category: 'Architecture',
    categoryLabel: 'Lobby & Interiors',
    title: 'Biophilic Vertical Garden Staircase',
    caption: 'Natural living green walls integrated with architectural strip lighting.',
    aspect: '3:4',
    featured: false
  },
  {
    id: 'int-cove-ceil',
    filename: 'interior_cove_chandelier.jpg',
    url: '/images/interior_cove_chandelier.jpg',
    category: 'Architecture',
    categoryLabel: 'Lobby & Interiors',
    title: 'Cove Ceiling & Crystal Chandelier',
    caption: 'Recessed amber cove lighting framing a crystal chandelier in the celebration hall.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sign-neon',
    filename: 'signage_sky_lounge_neon.jpg',
    url: '/images/signage_sky_lounge_neon.jpg',
    category: 'Architecture',
    categoryLabel: 'Lobby & Interiors',
    title: 'Park Sky Lounge Neon Insignia',
    caption: 'Signature illuminated neon lettering against dark architectural wood slats.',
    aspect: '3:4',
    featured: false
  },

  // 2. Hospitality & Guest Services
  {
    id: 'rec-desk',
    filename: 'reception_front_desk_team.jpg',
    url: '/images/reception_front_desk_team.jpg',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Staff',
    title: 'Front Office Concierge Team',
    caption: 'Uniformed front desk team at the grand illuminated reception counter.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'hosp-welcome',
    filename: 'hospitality_traditional_welcome.jpg',
    url: '/images/hospitality_traditional_welcome.jpg',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Staff',
    title: 'Ceremonial Aarti Welcome',
    caption: 'Traditional Indian guest reverence greeting upon arrival at the hotel foyer.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'hosp-thali',
    filename: 'hospitality_guest_welcome.jpg',
    url: '/images/hospitality_guest_welcome.jpg',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Staff',
    title: 'Floral Greeting Ritual',
    caption: 'Fresh floral welcome in the ground-floor lounge reception.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'hosp-room-service',
    filename: 'hospitality_room_service_attendant.jpg',
    url: '/images/hospitality_room_service_attendant.jpg',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Staff',
    title: 'Dedicated Room Service Attendant',
    caption: 'Attentive in-room hospitality and housekeeping service attending to guests.',
    aspect: '2:3',
    featured: false
  },
  {
    id: 'hosp-twin-service',
    filename: 'hospitality_twin_room_service.jpg',
    url: '/images/hospitality_twin_room_service.jpg',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Staff',
    title: 'In-Room Refreshment Presentation',
    caption: 'Hospitality attendant delivering custom refreshments to the guest studio.',
    aspect: '16:9',
    featured: false
  },

  // 3. Guest Rooms & Accommodations
  {
    id: 'rm-presidential',
    filename: 'room_presidential_suite_view.jpg',
    url: '/images/room_presidential_suite_view.jpg',
    category: 'Rooms',
    categoryLabel: 'Suites & Accommodations',
    title: 'Presidential Skyline Suite',
    caption: 'Expansive master bedroom with panoramic city observation window and plush California king bed.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'rm-deluxe',
    filename: 'room_deluxe_city_view.jpg',
    url: '/images/room_deluxe_city_view.jpg',
    category: 'Rooms',
    categoryLabel: 'Suites & Accommodations',
    title: 'Deluxe City View Room',
    caption: 'Wide-angle view showcasing floor-to-ceiling glass wall framing the urban horizon.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'rm-master-king',
    filename: 'room_master_royal_king.jpg',
    url: '/images/room_master_royal_king.jpg',
    category: 'Rooms',
    categoryLabel: 'Suites & Accommodations',
    title: 'Master Royal King Room',
    caption: 'Warm damask accent wall, bespoke bedside sconces, and plush pillow-top king bed.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'rm-lounge-work',
    filename: 'room_suite_executive_lounge.jpg',
    url: '/images/room_suite_executive_lounge.jpg',
    category: 'Rooms',
    categoryLabel: 'Suites & Accommodations',
    title: 'In-Suite Executive Work Lounge',
    caption: 'Dedicated ergonomic work nook with plush armchair seating and high-speed Wi-Fi.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'rm-towels',
    filename: 'room_luxury_monogrammed_linens.jpg',
    url: '/images/room_luxury_monogrammed_linens.jpg',
    category: 'Rooms',
    categoryLabel: 'Suites & Accommodations',
    title: 'Signature Monogrammed Linens',
    caption: 'Egyptian cotton bath towels embroidered with the Hotel Park Eastern gold arch insignia.',
    aspect: '3:2',
    featured: false
  },

  // 4. Restaurant & Dining: The Wave
  {
    id: 'din-wave-velvet',
    filename: 'dining_wave_velvet_interior.jpg',
    url: '/images/dining_wave_velvet_interior.jpg',
    category: 'Dining',
    categoryLabel: 'Restaurant & Dining',
    title: 'The Wave - Emerald Velvet Interior',
    caption: 'Curved emerald velvet booths beneath a lush botanical hanging greenery canopy.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'din-wave-buffet',
    filename: 'dining_wave_buffet_counter.jpg',
    url: '/images/dining_wave_buffet_counter.jpg',
    category: 'Dining',
    categoryLabel: 'Restaurant & Dining',
    title: 'The Wave Buffet Station',
    caption: 'All-day buffet counter featuring warm fluted wood and multi-cuisine chafing spreads.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'din-wave-ambience',
    filename: 'dining_wave_ambient_lighting.jpg',
    url: '/images/dining_wave_ambient_lighting.jpg',
    category: 'Dining',
    categoryLabel: 'Restaurant & Dining',
    title: 'The Wave Evening Lighting',
    caption: 'Floor-to-ceiling glass dining salon with vertical neon and intimate table settings.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'din-wave-armchairs',
    filename: 'dining_wave_armchairs_lounge.jpg',
    url: '/images/dining_wave_armchairs_lounge.jpg',
    category: 'Dining',
    categoryLabel: 'Restaurant & Dining',
    title: 'The Wave Lounge & Coffee Seating',
    caption: 'Plush printed armchairs for afternoon coffee and casual conversations.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'din-wave-patrons',
    filename: 'dining_wave_patrons_dining.jpg',
    url: '/images/dining_wave_patrons_dining.jpg',
    category: 'Dining',
    categoryLabel: 'Restaurant & Dining',
    title: 'Patrons Dining at The Wave',
    caption: 'Guests seated in the ambient dining area enjoying family dinner.',
    aspect: '16:9',
    featured: false
  },

  // 5. Restaurant & Dining: Park Sky Lounge (Rooftop)
  {
    id: 'sky-pergola',
    filename: 'sky_lounge_illuminated_pergola.jpg',
    url: '/images/sky_lounge_illuminated_pergola.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Park Sky Lounge Illuminated Pergola',
    caption: 'Geometric canopy illuminated at twilight with stylish white dining furniture.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'sky-deck',
    filename: 'sky_lounge_open_terrace_deck.jpg',
    url: '/images/sky_lounge_open_terrace_deck.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Open-Air Terrace Tables',
    caption: 'Rooftop dining under the stars overlooking the Kolkata city skyline.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'sky-neon-patrons',
    filename: 'sky_lounge_patrons_neon.jpg',
    url: '/images/sky_lounge_patrons_neon.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Evening Atmosphere at Sky Lounge',
    caption: 'Patrons seated by the glowing signature Park Sky Lounge neon wall.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-guests-terrace',
    filename: 'sky_lounge_guests_terrace.jpg',
    url: '/images/sky_lounge_guests_terrace.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Rooftop Social Evening',
    caption: 'Guests enjoying evening breezes and drinks on the terrace.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-cocktail-tables',
    filename: 'sky_lounge_cocktail_seating.jpg',
    url: '/images/sky_lounge_cocktail_seating.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Cocktail Seating on Deck',
    caption: 'High terrace tables prepared for sunset drinks and finger foods.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-gathering',
    filename: 'sky_lounge_rooftop_gathering.jpg',
    url: '/images/sky_lounge_rooftop_gathering.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Twilight Gathering on Rooftop',
    caption: 'Guests seated outdoors as twilight falls across the cityscape.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-veranda',
    filename: 'sky_lounge_glass_veranda.jpg',
    url: '/images/sky_lounge_glass_veranda.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Glass-Framed Veranda Walkway',
    caption: 'Modern glass-walled corridor connecting indoor dining to the rooftop terrace.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-bar',
    filename: 'sky_lounge_bar_counter.jpg',
    url: '/images/sky_lounge_bar_counter.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Illuminated Bar Counter',
    caption: 'Backlit cocktail bar station serving signature mocktails and beverages.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'sky-dayview',
    filename: 'sky_lounge_terrace_dayview.jpg',
    url: '/images/sky_lounge_terrace_dayview.jpg',
    category: 'Dining',
    categoryLabel: 'Rooftop Sky Lounge',
    title: 'Daytime Skyline Panorama',
    caption: 'Daytime view from the rooftop deck showing surrounding urban landscape.',
    aspect: '16:9',
    featured: false
  },

  // 6. Food & Beverage / Culinary Craft
  {
    id: 'cul-kitchen',
    filename: 'culinary_chefs_kitchen.jpg',
    url: '/images/culinary_chefs_kitchen.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Executive Kitchen & Chefs',
    caption: 'Master chefs preparing artisan dishes in the hotel live kitchen.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'cul-buffet-chafing',
    filename: 'culinary_buffet_chafing_dish.jpg',
    url: '/images/culinary_buffet_chafing_dish.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Live Buffet Chafing Service',
    caption: 'Freshly prepared gourmet dishes served hot from stainless buffet chafers.',
    aspect: '3:4',
    featured: false
  },
  {
    id: 'cul-cutlet',
    filename: 'culinary_signature_cutlet.jpg',
    url: '/images/culinary_signature_cutlet.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Chef Plated Signature Cutlet',
    caption: 'Golden crumbed artisan cutlet with whipped potato purée, sautéed greens, and balsamic coulis.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'cul-sizzler',
    filename: 'culinary_asian_sizzler_wok.jpg',
    url: '/images/culinary_asian_sizzler_wok.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Sizzling Asian Wok Stir-Fry',
    caption: 'Crisp Asian vegetables and wok delights served with Hakka noodles and trio dips.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'cul-paneer',
    filename: 'culinary_crispy_paneer_platter.jpg',
    url: '/images/culinary_crispy_paneer_platter.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Crispy Golden Paneer Platter',
    caption: 'Bite-sized cubes cooked to golden perfection with mint chutney and spicy dip.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'cul-croquettes',
    filename: 'culinary_gourmet_croquettes.jpg',
    url: '/images/culinary_gourmet_croquettes.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Artisan Gourmet Croquettes',
    caption: 'Handcrafted cheese and potato croquettes presented with delicate emulsions on porcelain.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'cul-starters',
    filename: 'culinary_starters_duo_platter.jpg',
    url: '/images/culinary_starters_duo_platter.jpg',
    category: 'Culinary',
    categoryLabel: 'Culinary Craft',
    title: 'Specialty Starter Duo Platter',
    caption: 'Crispy savory roll paired with wok-tossed spicy chicken bite appetizer.',
    aspect: '16:9',
    featured: false
  },

  // 7. Events, Banquets & Live Entertainment
  {
    id: 'evt-band',
    filename: 'event_rooftop_live_band.jpg',
    url: '/images/event_rooftop_live_band.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Live Rooftop Musical Band',
    caption: 'Acoustic musicians, percussion, and vocalist performing under twilight skies.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'evt-vocalist',
    filename: 'event_live_vocalist.jpg',
    url: '/images/event_live_vocalist.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Live Vocalist Performance',
    caption: 'Soulful live musical performance entertaining dinner guests.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-host',
    filename: 'event_host_addressing_guests.jpg',
    url: '/images/event_host_addressing_guests.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Banquet Host & Guest Gathering',
    caption: 'Celebration host addressing attendees in the private event hall.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-cake-cut',
    filename: 'event_milestone_cake_cutting.jpg',
    url: '/images/event_milestone_cake_cutting.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Milestone Celebration Cake Cutting',
    caption: 'Family celebrating milestone birthday in the private banquet hall.',
    aspect: '16:9',
    featured: true
  },
  {
    id: 'evt-cakes-close',
    filename: 'event_celebration_cakes.jpg',
    url: '/images/event_celebration_cakes.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Gourmet Celebration Cakes',
    caption: 'Custom pastry creations prepared for private banquet events.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-cheering',
    filename: 'event_cheering_guests_celebration.jpg',
    url: '/images/event_cheering_guests_celebration.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Banquet Hall Cheers & Celebrations',
    caption: 'Friends and family applauding during the evening celebration.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-singing',
    filename: 'event_guests_singing_social.jpg',
    url: '/images/event_guests_singing_social.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Guests Singing at Event',
    caption: 'Warm communal atmosphere during private banquet gatherings.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-sky-speeches',
    filename: 'event_sky_lounge_speeches.jpg',
    url: '/images/event_sky_lounge_speeches.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Sky Lounge Social Function',
    caption: 'Evening cocktail speech and guest interaction on the rooftop.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-cocktails',
    filename: 'event_cocktail_party_gathering.jpg',
    url: '/images/event_cocktail_party_gathering.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Cocktail Social Assembly',
    caption: 'Attendees mingling during corporate and social gatherings.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-banquet-wide',
    filename: 'event_banquet_hall_assembly.jpg',
    url: '/images/event_banquet_hall_assembly.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Banquet Hall Assembly',
    caption: 'Guests seated in the event hall equipped with media display and acoustic setup.',
    aspect: '16:9',
    featured: false
  },
  {
    id: 'evt-audience',
    filename: 'event_live_music_audience.jpg',
    url: '/images/event_live_music_audience.jpg',
    category: 'Events',
    categoryLabel: 'Banquets & Music',
    title: 'Audience Enjoying Rooftop Music',
    caption: 'Guests gathered to enjoy evening live vocals and instruments.',
    aspect: '16:9',
    featured: false
  }
];
