import React, { useState } from 'react';
import { Sparkles, Moon, Sun, Music, Utensils, HeartHandshake, Eye, ArrowRight, Calendar, Compass } from 'lucide-react';

export default function ExperiencesSection({ onOpenBooking, onOpenTableReservation }) {
  const [activeExp, setActiveExp] = useState(0);

  const experiences = [
    {
      id: 'sky-lounge-vibe',
      tag: 'Iconic Visitor Attraction',
      title: 'Golden Hour & Live Acoustic Nights on the Skyline',
      venue: 'Park Sky Lounge • Open-Air Rooftop',
      headline: 'Kolkata’s most captivating sunset and starlit music terrace.',
      story: 'As dusk settles over Kolkata, Park Sky Lounge transforms into an open-air wonderland. Sip artisanal mixology under glowing geometric pergolas while acclaimed acoustic guitarists and soulful vocalists fill the night breeze with live melodies. Paired with sizzling charcoal kebabs, this is Kolkata’s premier rooftop destination.',
      image: '/images/sky_lounge_illuminated_pergola.jpg',
      secondaryImage: '/images/event_rooftop_live_band.jpg',
      features: [
        '360° Panoramic Kolkata skyline & sunset views',
        'Live weekend acoustic musicians & percussionists',
        'Artisanal handcrafted cocktails & chilled mocktails',
        'Open-air wooden deck seating under starlight',
      ],
      actionText: 'Reserve Rooftop Table',
      actionType: 'table',
      venueParam: 'Park Sky Lounge',
    },
    {
      id: 'culinary-journey',
      tag: 'Gastronomic Sensation',
      title: 'Botanical Velvet Dining & Live Sizzler Theatre',
      venue: 'The Wave Restaurant & Cafe • Ground Floor',
      headline: 'A multi-sensory feast of Indian spices and contemporary classics.',
      story: 'Step off the busy city avenues into an emerald-draped sanctuary. The Wave surrounds you with lush botanical walls, curved velvet booths, and the intoxicating aromas of high-heat tandoor cooking and live wok Asian sizzlers crafted by our master executive chefs.',
      image: '/images/dining_wave_velvet_interior.jpg',
      secondaryImage: '/images/culinary_chefs_kitchen.jpg',
      features: [
        'Bespoke emerald velvet booths for intimate dinners',
        'Grand morning breakfast buffet with live counters',
        'Authentic Bengali, Awadhi & North Indian specialties',
        'Open-display live kitchen woks & tandoor ovens',
      ],
      actionText: 'Book Table at The Wave',
      actionType: 'table',
      venueParam: 'The Wave Restaurant',
    },
    {
      id: 'aarti-greeting',
      tag: 'Cultural Heritage',
      title: 'The Sacred Indian Aarti Arrival Ceremony',
      venue: 'Grand Portico & Arrival Canopy',
      headline: 'Experience timeless reverence the moment your car pulls up.',
      story: 'True hospitality begins at arrival. Walk through our fairy-light illuminated canopy into the grand reception, where our team greets you with ceremonial brass Aarti lamps, fragrant sandalwood tilak, and heartfelt warmth honoring the ancient Indian philosophy of Atithi Devo Bhava.',
      image: '/images/hospitality_traditional_welcome.jpg',
      secondaryImage: '/images/entrance_fairy_lights_tunnel.jpg',
      features: [
        'Enchanting fairy-light arrival archway tunnel',
        'Traditional brass Aarti ceremony with auspicious tilak',
        '24/7 uniformed concierge luggage and valet care',
        'Chilled welcome refreshments upon check-in',
      ],
      actionText: 'Plan Your Arrival',
      actionType: 'booking',
      venueParam: null,
    },
    {
      id: 'skyline-suite',
      tag: 'Private Luxury',
      title: 'Wake Up Floating Above the City Skyline',
      venue: 'Presidential & Executive Suites',
      headline: 'Complete acoustic sanctuary with floor-to-ceiling glass.',
      story: 'Escape the clamor of Kolkata into sheer serenity. Double-glazed floor-to-ceiling observation glass frames expansive vistas of the city skyline, while 400-thread-count Egyptian cotton linens, private living lounges, and round-the-clock room service deliver effortless indulgence.',
      image: '/images/room_presidential_suite_view.jpg',
      secondaryImage: '/images/room_luxury_monogrammed_linens.jpg',
      features: [
        'Soundproof acoustic double-glazed observation walls',
        'Custom embroidered Egyptian cotton bedding',
        'Private in-suite executive living room & lounge',
        'Complimentary breakfast buffet & priority rooftop seating',
      ],
      actionText: 'Explore & Book Suite',
      actionType: 'booking',
      venueParam: null,
    },
  ];

  const current = experiences[activeExp];

  return (
    <section id="experiences" className="py-24 sm:py-32 bg-[#FBF9F5] text-[#191C21] relative overflow-hidden">
      {/* Decorative ambient elements */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#C58F58]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#123326]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>Signature Visitor Attractions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Why Travelers Fall in Love <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">with Park Eastern.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            From sunset cocktails above the Kolkata skyline to soulful live acoustic sessions and royal Indian welcomes — immerse yourself in moments designed to enchant.
          </p>
        </div>

        {/* Experience Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {experiences.map((exp, idx) => (
            <button
              key={exp.id}
              onClick={() => setActiveExp(idx)}
              className={`px-5 py-3 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-all flex items-center gap-2 ${
                activeExp === idx
                  ? 'bg-[#123326] text-white shadow-md scale-[1.02]'
                  : 'bg-white text-stone-700 hover:text-stone-900 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${activeExp === idx ? 'bg-[#C58F58]' : 'bg-stone-300'}`} />
              <span>{exp.title.split('&')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* Active Experience Showcase Display */}
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-stone-200/80 shadow-[0_20px_60px_rgba(18,51,38,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Visual Double-Photo Composition */}
            <div className="lg:col-span-7 space-y-4">
              {/* Primary Large Image */}
              <div className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[440px] bg-stone-100 group shadow-sm">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 bg-[#123326]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#C58F58] animate-pulse" />
                  <span>{current.tag}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl text-xs text-white/90">
                  <span className="font-semibold text-white block">{current.venue}</span>
                  <span className="text-[11px] text-stone-200 font-light">{current.headline}</span>
                </div>
              </div>

              {/* Secondary Supporting Image Ribbon */}
              <div className="flex items-center gap-4 bg-[#FAF8F5] p-3 rounded-2xl border border-stone-200/60">
                <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200">
                  <img
                    src={current.secondaryImage}
                    alt="Atmosphere preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-[#123326] block">Atmosphere Highlight</span>
                  <p className="text-xs text-[#555C68] font-light leading-snug">
                    Real moments captured live on property during evening sessions and guest celebrations.
                  </p>
                </div>
              </div>
            </div>

            {/* Content & Story */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                  {current.venue}
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#191C21] font-normal leading-tight mb-4">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                  {current.story}
                </p>

                {/* Bullet Highlights */}
                <div className="space-y-2.5 py-4 border-t border-b border-stone-200/80 mb-6 text-xs text-stone-700">
                  {current.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#123326] mt-1.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                {current.actionType === 'table' ? (
                  <button
                    onClick={() => onOpenTableReservation(current.venueParam)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{current.actionText.toUpperCase()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => onOpenBooking()}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>{current.actionText.toUpperCase()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Curated Stay Offers: Seductive Reasons to Book Directly */}
        <div className="mt-16 pt-12 border-t border-stone-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Curated Visitor Packages
              </span>
              <h4 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal">
                Exclusive Direct Booking Privileges
              </h4>
            </div>
            <p className="text-xs text-[#555C68] font-light max-w-sm">
              Book directly on this official website to receive bespoke perks, dining privileges, and best rate guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#123326] bg-[#123326]/10 px-3 py-1 rounded-full inline-block mb-3">
                  Couples & Romance
                </span>
                <h5 className="font-serif text-xl text-stone-900 font-normal mb-2">
                  The Skyline Twilight Package
                </h5>
                <p className="text-xs text-[#555C68] font-light leading-relaxed mb-4">
                  Includes priority pergola table reservation at Park Sky Lounge, two signature craft mocktails, and decadent dessert on the open terrace.
                </p>
              </div>
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-light">With any Suite stay</span>
                <button
                  onClick={() => onOpenBooking()}
                  className="text-xs font-semibold text-[#123326] hover:text-[#1b4a38] uppercase tracking-wider"
                >
                  Book Package
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#C58F58] bg-[#C58F58]/10 px-3 py-1 rounded-full inline-block mb-3">
                  Weekend Live Music
                </span>
                <h5 className="font-serif text-xl text-stone-900 font-normal mb-2">
                  Weekend Acoustic Retreat
                </h5>
                <p className="text-xs text-[#555C68] font-light leading-relaxed mb-4">
                  VIP access to our Saturday & Sunday rooftop musical sessions, chef’s tandoor tasting platter, and relaxed 2:00 PM late check-out.
                </p>
              </div>
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-light">Fri – Sun bookings</span>
                <button
                  onClick={() => onOpenBooking()}
                  className="text-xs font-semibold text-[#123326] hover:text-[#1b4a38] uppercase tracking-wider"
                >
                  Book Package
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#123326] bg-[#123326]/10 px-3 py-1 rounded-full inline-block mb-3">
                  Business & Transit
                </span>
                <h5 className="font-serif text-xl text-stone-900 font-normal mb-2">
                  Corporate Executive Privilege
                </h5>
                <p className="text-xs text-[#555C68] font-light leading-relaxed mb-4">
                  Daily complimentary buffet breakfast at The Wave, high-speed fiber Wi-Fi 6, in-room ironing service, and airport transit assistance.
                </p>
              </div>
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-light">All business suites</span>
                <button
                  onClick={() => onOpenBooking()}
                  className="text-xs font-semibold text-[#123326] hover:text-[#1b4a38] uppercase tracking-wider"
                >
                  Book Package
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
