import React, { useState } from 'react';
import { BedDouble, Users, Maximize2, Sparkles, ChevronRight, Check } from 'lucide-react';
import { rooms } from '../data/hotelData';
import RoomModal from './RoomModal';

export default function Rooms({ onOpenBooking }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalRoom, setActiveModalRoom] = useState(null);

  const categories = ['All', 'Presidential', 'Executive', 'Deluxe'];

  const filteredRooms = selectedFilter === 'All'
    ? rooms
    : rooms.filter((r) => r.category.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <section id="rooms" className="relative py-24 sm:py-32 bg-navy-900/60 overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950 border border-gold-500/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
                Bespoke Accommodations
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light tracking-tight leading-tight mb-4">
              Suites Designed For <br />
              <span className="font-serif italic font-normal text-gold-gradient">
                Restful Elegance & Luxury
              </span>
            </h2>
            <p className="text-stone-300 font-light text-sm sm:text-base leading-relaxed">
              Every room at Hotel Park Eastern is an acoustic sanctuary featuring floor-to-ceiling panoramic views, custom-embroidered linens, and attentive 24-hour service.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-navy-950/80 p-1.5 rounded-full border border-stone-800 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  selectedFilter === cat
                    ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 text-navy-950 shadow-sm'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-navy-950/90 border border-stone-800/80 hover:border-gold-500/40 rounded-3xl overflow-hidden shadow-luxury hover:shadow-gold-glow transition-all duration-500 flex flex-col group"
            >
              {/* Image Preview with Hover Zoom */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-navy-900 luxury-img-container">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />

                {/* Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-navy-950/85 backdrop-blur-md text-gold-300 border border-gold-500/30">
                    {room.category}
                  </span>
                  {room.popular && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-gold-400 text-navy-950 shadow-sm">
                      Signature Choice
                    </span>
                  )}
                </div>

                {/* Quick Spec Pills Over Image */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-stone-200 bg-navy-950/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-gold-400" />
                    {room.size}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-gold-400" />
                    {room.bed}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold-400" />
                    {room.occupancy}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-gold-200 transition-colors mb-2">
                    {room.name}
                  </h3>
                  <p className="text-stone-400 text-xs leading-relaxed line-clamp-2 mb-4 font-light">
                    {room.tagline}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-6">
                    {room.amenities.slice(0, 3).map((am, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-stone-300">
                        <Check className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                        <span className="truncate">{am}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & CTAs */}
                <div className="border-t border-stone-850/80 pt-4 mt-auto">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 block">From</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif text-2xl font-light text-gold-gradient">
                          ₹{room.price.toLocaleString()}
                        </span>
                        <span className="text-[11px] text-stone-400">/ night</span>
                      </div>
                    </div>

                    {room.originalPrice && (
                      <span className="text-xs text-stone-500 line-through">
                        ₹{room.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setActiveModalRoom(room)}
                      className="py-2.5 px-3 rounded-xl text-xs font-medium text-stone-300 hover:text-white bg-navy-900 border border-stone-800 hover:border-gold-500/30 transition-colors text-center"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onOpenBooking({ roomId: room.id })}
                      className="py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 hover:from-gold-200 hover:to-gold-300 shadow-sm transition-all flex items-center justify-center gap-1 group/btn"
                    >
                      <span>Book Now</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Room Details Modal */}
      {activeModalRoom && (
        <RoomModal
          room={activeModalRoom}
          onClose={() => setActiveModalRoom(null)}
          onBookRoom={(roomId) => {
            setActiveModalRoom(null);
            onOpenBooking({ roomId });
          }}
        />
      )}
    </section>
  );
}
