import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, BedDouble, Users, Eye, Check, ChevronLeft, ChevronRight, Sparkles, ArrowRight, ShieldCheck, X } from 'lucide-react';
import RoomModal from './RoomModal';
import RevealOnScroll from './RevealOnScroll';

export default function Accommodations({ onOpenBooking }) {
  const [activeModalRoom, setActiveModalRoom] = useState(null);
  const [lightboxGallery, setLightboxGallery] = useState(null);

  const openRoomLightbox = (roomTitle, categoryTag, images, startIndex = 0) => {
    setLightboxGallery({
      title: roomTitle,
      tag: categoryTag,
      images,
      index: startIndex,
    });
  };

  useEffect(() => {
    if (!lightboxGallery) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxGallery(null);
      if (e.key === 'ArrowRight') {
        setLightboxGallery((prev) => prev && { ...prev, index: (prev.index + 1) % prev.images.length });
      }
      if (e.key === 'ArrowLeft') {
        setLightboxGallery((prev) => prev && { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxGallery]);

  // Dynamic photo selector states for the room cards
  const [presidentialViewIdx, setPresidentialViewIdx] = useState(0);
  const [standardViewIdx, setStandardViewIdx] = useState(0);
  const [deluxeViewIdx, setDeluxeViewIdx] = useState(0);
  const [royalViewIdx, setRoyalViewIdx] = useState(0);

  const primarySuite = {
    id: 'presidential-suite',
    name: 'Presidential Skyline Suite',
    category: 'Signature Living',
    tagline: 'Panoramic floor-to-ceiling glass wall framing the Kolkata city skyline.',
    description: 'Our most expansive accommodation spanning 580 square feet of crafted contemporary luxury. Features an expansive California King bed, a separate premium room living lounge with comfortable armchairs, and floor-to-ceiling soundproof glass framing panoramic city views.',
    size: '580 sq ft (54 sq m)',
    bed: 'California King Bed',
    occupancy: 'Up to 3 Adults',
    view: 'Panoramic City Skyline',
    price: 8500,
    images: [
      { url: '/images/room_presidential_suite_view.jpg', label: 'Panoramic View' },
      { url: '/images/room_suite_executive_lounge.jpg', label: 'In-Suite Lounge' },
      { url: '/images/room_luxury_monogrammed_linens.jpg', label: 'Bespoke Linens' },
    ],
    highlights: [
      'Floor-to-ceiling observation glass wall',
      'Signature Egyptian cotton embroidered linens',
      'Private in-suite living and work lounge',
      'Italian marble bathroom with rain shower',
      'Complimentary breakfast buffet at The Wave',
      'Priority terrace seating at Park Sky Lounge',
    ],
  };

  const secondaryRooms = [
    {
      id: 'standard-room',
      name: 'Standard Room',
      category: 'Standard Category',
      tagline: 'Warm, sunlit sanctuary with corner sofa lounge, work desk, and modern bath.',
      description: 'Thoughtfully appointed with a cozy queen bed, corner L-shaped seating nook, wall-mounted LED TV, tea/coffee kettle with mini-fridge, and a marble en-suite bathroom with complimentary bath amenities.',
      size: '280 sq ft (26 sq m)',
      bed: 'Queen Bed',
      occupancy: '2 Adults',
      view: 'City View',
      price: 3500,
      activeIdx: standardViewIdx,
      setIdx: setStandardViewIdx,
      images: [
        { url: '/images/standrad/Standard rooms 2.jpg', label: 'Room Overview' },
        { url: '/images/standrad/IL4A8020 - Copy.jpg', label: 'TV & Mini-Fridge' },
        { url: '/images/standrad/IL4A8017 - Copy.jpg', label: 'Marble Bathroom' },
        { url: '/images/standrad/IL4A8028.jpg', label: 'Bath Amenities' },
      ],
      highlights: [
        'Queen bed with corner sofa lounge & work desk',
        'LED TV, wardrobe, tea/coffee kettle & mini-fridge',
        'Marble en-suite bathroom with geyser & hairdryer',
        'Complimentary dental, shaving & shower amenity kit',
      ],
    },
    {
      id: 'deluxe-city-view',
      name: 'Deluxe City View Room',
      category: 'Deluxe Category',
      tagline: 'Sunlit panoramic observation windows framing the vibrant urban horizon.',
      description: 'Thoughtfully curated for business travelers and couples seeking acoustic tranquility, floor-to-ceiling daylight, ergonomic workstations, and bespoke comforts.',
      size: '380 sq ft (35 sq m)',
      bed: 'Comfort King Bed',
      occupancy: '2 Adults',
      view: 'Urban City Panorama',
      price: 5400,
      activeIdx: deluxeViewIdx,
      setIdx: setDeluxeViewIdx,
      images: [
        { url: '/images/room_deluxe_city_view.jpg', label: 'Panoramic Window' },
        { url: '/images/room_suite_executive_lounge.jpg', label: 'Lounge Nook' },
        { url: '/images/standrad/IL4A8020 - Copy.jpg', label: 'TV & Mini-Fridge' },
      ],
      highlights: [
        'Panoramic floor-to-ceiling window',
        'Comfort armchair & coffee nook',
        'Smart 4K LED TV with streaming channels',
        'Complimentary breakfast at The Wave',
      ],
    },
    {
      id: 'master-royal-king',
      name: 'Master Royal King Room',
      category: 'Executive Category',
      tagline: 'Embossed damask accent wall with warm ambient sconces and plush king bedding.',
      description: 'An intimate executive bedroom characterized by rich damask wall paneling, bedside brass sconce illumination, an executive desk, and 24/7 in-room dining.',
      size: '420 sq ft (39 sq m)',
      bed: 'Plush King Bed',
      occupancy: '2 Adults',
      view: 'Avenue View',
      price: 6200,
      activeIdx: royalViewIdx,
      setIdx: setRoyalViewIdx,
      images: [
        { url: '/images/room_master_royal_king.jpg', label: 'Master Bedroom' },
        { url: '/images/room_luxury_monogrammed_linens.jpg', label: 'Embroidered Linens' },
        { url: '/images/standrad/IL4A8026 - Copy.jpg', label: 'Vanity & Hairdryer' },
        { url: '/images/standrad/IL4A8014.jpg', label: 'Marble Bathroom' },
      ],
      highlights: [
        'Damask textured feature wall with gold sconces',
        'Pillow-top mattress with bespoke runners',
        'Dedicated ergonomic work desk',
        '24/7 attentive room service staff',
      ],
    },
  ];

  const roomEssentialsPhotos = [
    {
      url: '/images/standrad/IL4A8022.jpg',
      tag: 'Bedroom & Lounge',
      title: 'Plush Bedding & Sofa Nook',
      caption: 'Textured accent wall, crisp linens, work desk, and cozy two-seater lounge sofa.',
    },
    {
      url: '/images/standrad/IL4A8025.jpg',
      tag: 'Refreshments',
      title: 'Complimentary Tea & Water Bar',
      caption: 'Hotel Park Eastern bottled water, electric kettle, Tetley tea, and Nescafé.',
    },
    {
      url: '/images/standrad/IL4A8032.jpg',
      tag: 'Storage & Care',
      title: 'Wardrobe, Iron & Digital Safe',
      caption: 'Full-height wardrobe with wooden hangers, electronic safe box, iron, and ironing board.',
    },
    {
      url: '/images/standrad/IL4A8084.jpg',
      tag: 'Room Security',
      title: 'RFID Smart Keycard Access',
      caption: 'Contactless smart keycard door lock system for seamless, private entry.',
    },
  ];

  return (
    <section id="accommodations" className="py-24 sm:py-32 bg-white text-[#191C21] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>02 / Boutique Accommodations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Sanctuaries of Calm <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">Above Kolkata.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            Every room at Hotel Park Eastern offers acoustic tranquility, panoramic urban views through soundproof glass, and custom monogrammed Egyptian cotton linens.
          </p>
        </div>

        {/* Feature 1: Signature Presidential Skyline Suite Showcase */}
        <div className="bg-[#FAF8F5] rounded-3xl p-6 sm:p-10 border border-stone-200/80 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(18,51,38,0.08)] transition-all mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Showcase with Interactive Perspective Switcher */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div
                onClick={() => openRoomLightbox(primarySuite.name, primarySuite.category, primarySuite.images, presidentialViewIdx)}
                className="relative rounded-2xl overflow-hidden h-[340px] sm:h-[460px] bg-stone-200 group cursor-pointer"
                title="Click to view full photo gallery"
              >
                <img
                  key={primarySuite.images[presidentialViewIdx].url}
                  src={primarySuite.images[presidentialViewIdx].url}
                  alt={primarySuite.images[presidentialViewIdx].label}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out animate-fade-in"
                />
                <div className="absolute top-4 left-4 bg-[#123326]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#C58F58]" />
                  <span>{primarySuite.category}</span>
                </div>

                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white/90">
                  {primarySuite.images[presidentialViewIdx].label}
                </div>
                <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Lower Thumbnail Strip */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {primarySuite.images.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPresidentialViewIdx(idx)}
                    className={`relative rounded-xl overflow-hidden w-20 h-14 flex-shrink-0 border-2 transition-all ${
                      presidentialViewIdx === idx
                        ? 'border-[#123326] ring-2 ring-[#123326]/20 shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                    title={item.label}
                  >
                    <img src={item.url} alt={item.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* View Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-2 pb-1">
                {primarySuite.images.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPresidentialViewIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      presidentialViewIdx === idx
                        ? 'bg-[#123326] text-white shadow-sm'
                        : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Suite Details & Action */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58]">
                    Signature Suite
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#123326] bg-[#123326]/10 px-2.5 py-0.5 rounded-full">
                    Best Rate Direct
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#191C21] font-normal mb-3">
                  {primarySuite.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                  {primarySuite.description}
                </p>

                {/* Specs Pill Grid */}
                <div className="grid grid-cols-2 gap-3 py-4 border-t border-b border-stone-200/80 mb-6 text-xs text-stone-700">
                  <div className="flex items-center gap-2">
                    <Maximize2 className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{primarySuite.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{primarySuite.bed}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{primarySuite.occupancy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{primarySuite.view}</span>
                  </div>
                </div>

                {/* Highlight Checkmarks */}
                <ul className="space-y-2 mb-8 text-xs text-[#555C68]">
                  {primarySuite.highlights.slice(0, 4).map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#123326] flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Action Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-stone-200/80">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-500 block">Direct Booking Rate</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-3xl font-normal text-[#191C21]">
                      ₹{primarySuite.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-stone-500 font-light">/ night + taxes</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onOpenBooking({ roomId: primarySuite.id })}
                    className="btn-gold-sheen flex-1 sm:flex-none px-7 py-3.5 rounded-none bg-[#B38E5D] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#9E7B4D] transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>BOOK SUITE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActiveModalRoom({
                      ...primarySuite,
                      image: primarySuite.images[0].url,
                      additionalImages: primarySuite.images.slice(1).map(i => i.url)
                    })}
                    className="p-3.5 rounded-none bg-white text-[#191C21] border border-stone-300 hover:border-[#B38E5D] transition-colors"
                    title="View Full Details"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {secondaryRooms.map((room, idx) => (
            <RevealOnScroll key={room.id} delay={idx * 90} className="h-full">
              <div
                className="h-full bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container with click-to-open gallery */}
                  <div
                    onClick={() => openRoomLightbox(room.name, room.category, room.images, room.activeIdx)}
                    className="relative rounded-2xl overflow-hidden h-64 sm:h-72 bg-stone-200 mb-3 group cursor-pointer"
                    title="Click to view full photo gallery"
                  >
                    <img
                      key={room.images[room.activeIdx].url}
                      src={room.images[room.activeIdx].url}
                      alt={room.images[room.activeIdx].label}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out animate-fade-in"
                    />
                    <div className="absolute top-3 left-3 bg-[#123326]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white">
                      {room.category}
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] text-white/90">
                      {room.images[room.activeIdx].label}
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Lower Thumbnail Strip */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2">
                    {room.images.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => room.setIdx(idx)}
                        className={`relative rounded-lg overflow-hidden w-16 h-12 flex-shrink-0 border-2 transition-all ${
                          room.activeIdx === idx
                            ? 'border-[#123326] ring-1 ring-[#123326]/20 shadow-sm'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        title={item.label}
                      >
                        <img src={item.url} alt={item.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  {/* Perspective selector pills */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  {room.images.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => room.setIdx(idx)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                        room.activeIdx === idx
                          ? 'bg-[#123326] text-white'
                          : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h4 className="font-serif text-xl sm:text-2xl text-[#191C21] font-normal">
                    {room.name}
                  </h4>
                  <span className="font-serif text-lg sm:text-xl font-normal text-[#123326] shrink-0">
                    ₹{room.price.toLocaleString()} <span className="text-xs text-stone-500 font-sans">/ night</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-5">
                  {room.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-2.5 py-3 border-t border-b border-stone-200/80 mb-5 text-xs text-stone-700">
                  <div className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{room.bed}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{room.occupancy}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#123326]" />
                    <span>{room.view}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenBooking({ roomId: room.id })}
                  className="btn-gold-sheen flex-1 py-3.5 rounded-none bg-[#B38E5D] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#9E7B4D] transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <span>BOOK ROOM</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setActiveModalRoom({
                    ...room,
                    image: room.images[0].url,
                    additionalImages: room.images.slice(1).map(i => i.url)
                  })}
                  className="px-5 py-3.5 rounded-none bg-white text-stone-800 border border-stone-300 hover:border-[#B38E5D] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Details
                </button>
              </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Sub-Section: In-Room Comforts & Essentials Photo Gallery */}
        <div className="mt-16 pt-14 border-t border-stone-200/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-2">
                Inside Every Room
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal">
                In-Room Comforts &amp; Essentials
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#555C68] font-light max-w-md">
              A closer look at the thoughtful furnishings, refreshment tray, wardrobe conveniences, and smart keycard security provided for your stay.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roomEssentialsPhotos.map((photo, idx) => (
              <RevealOnScroll key={photo.url} delay={idx * 80} className="h-full">
                <div
                  onClick={() =>
                    openRoomLightbox(
                      'In-Room Comforts & Essentials',
                      'Inside Every Room',
                      roomEssentialsPhotos.map((p) => ({ url: p.url, label: p.title, caption: p.caption })),
                      idx
                    )
                  }
                  className="h-full bg-[#FAF8F5] rounded-2xl overflow-hidden border border-stone-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(18,51,38,0.08)] transition-all cursor-pointer group flex flex-col"
                >
                  <div className="relative h-64 bg-stone-200 overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#123326]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-medium text-white">
                      {photo.tag}
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-lg text-[#191C21] font-normal mb-1">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-[#555C68] font-light leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* Room Photo Gallery Lightbox (Main Photo + Lower Thumbnail Strip) */}
      {lightboxGallery && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in"
          onClick={() => setLightboxGallery(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] bg-[#111317] rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-modal-up flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#14171E]">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#DFB77C] block">
                  {lightboxGallery.tag}
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-white">
                  {lightboxGallery.title} —{' '}
                  <span className="text-stone-300 font-normal text-sm sm:text-base">
                    {lightboxGallery.images[lightboxGallery.index]?.label}
                  </span>
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxGallery(null)}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Photo Stage */}
            <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center p-2 sm:p-4 overflow-hidden">
              <img
                key={lightboxGallery.images[lightboxGallery.index]?.url}
                src={lightboxGallery.images[lightboxGallery.index]?.url}
                alt={lightboxGallery.images[lightboxGallery.index]?.label}
                className="max-h-full max-w-full w-auto h-auto object-contain animate-fade-in"
              />

              {lightboxGallery.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxGallery((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                      }))
                    }
                    className="absolute left-3 sm:left-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/20 transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxGallery((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.images.length,
                      }))
                    }
                    className="absolute right-3 sm:right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/20 transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lower Thumbnail Strip inside Lightbox */}
            <div className="shrink-0 p-3 sm:p-4 bg-[#FAF8F5] border-t border-stone-200">
              {lightboxGallery.images[lightboxGallery.index]?.caption && (
                <p className="text-xs text-[#555C68] mb-2.5">
                  {lightboxGallery.images[lightboxGallery.index].caption}
                </p>
              )}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {lightboxGallery.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxGallery((prev) => ({ ...prev, index: idx }))}
                    className={`group relative rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all text-left ${
                      lightboxGallery.index === idx
                        ? 'border-[#123326] ring-2 ring-[#123326]/25 shadow-md'
                        : 'border-stone-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="w-20 h-14 sm:w-24 sm:h-16 bg-stone-200">
                      <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                    </div>
                    <div className="px-2 py-1 bg-white text-[10px] font-medium text-[#191C21] truncate max-w-[80px] sm:max-w-[96px]">
                      {img.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Room Modal */}
      {activeModalRoom && createPortal(
        <RoomModal
          room={activeModalRoom}
          onClose={() => setActiveModalRoom(null)}
          onBookRoom={(roomId) => {
            setActiveModalRoom(null);
            onOpenBooking({ roomId });
          }}
        />,
        document.body
      )}
    </section>
  );
}
