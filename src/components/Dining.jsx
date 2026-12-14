import React, { useState } from 'react';
import { Utensils, Sparkles, Moon, Sun, Clock, Calendar, ChevronRight, Music } from 'lucide-react';
import { diningVenues, signatureDishes } from '../data/hotelData';

export default function Dining({ onOpenTableReservation }) {
  const [activeVenueTab, setActiveVenueTab] = useState(0);

  const currentVenue = diningVenues[activeVenueTab];

  return (
    <section id="dining" className="relative py-24 sm:py-32 bg-navy-950 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-gold-500/30 mb-4">
            <Utensils className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
              Gastronomic Excellence
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight leading-tight mb-6">
            Dual Dining Destinations: <br />
            <span className="font-serif italic font-normal text-gold-gradient">
              Rooftop Vistas & Botanical Indulgence
            </span>
          </h2>
          <p className="text-stone-300 font-light text-base sm:text-lg leading-relaxed">
            From open-air skyline breezes under the illuminated pergola at <strong>Park Sky Lounge</strong> to botanical serenity and multi-cuisine buffets at <strong>The Wave</strong>.
          </p>
        </div>

        {/* Venue Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-navy-900 border border-stone-800">
            {diningVenues.map((venue, idx) => (
              <button
                key={venue.id}
                onClick={() => setActiveVenueTab(idx)}
                className={`px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2.5 ${
                  activeVenueTab === idx
                    ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 text-navy-950 shadow-gold-glow'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {idx === 0 ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                <span>{venue.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Venue Showcase */}
        <div className="bg-navy-900/80 border border-gold-500/25 rounded-3xl p-6 sm:p-10 shadow-luxury mb-24 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Imagery Grid */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/10 group">
                <img
                  src={currentVenue.coverImage}
                  alt={currentVenue.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-navy-950/80 backdrop-blur-md text-gold-300 border border-gold-500/30">
                    {currentVenue.type}
                  </span>
                </div>
              </div>

              {/* Supporting Gallery Thumbnails */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {currentVenue.images.slice(0, 3).map((img, i) => (
                  <div key={i} className="relative h-24 sm:h-32 rounded-xl overflow-hidden border border-stone-800 group">
                    <img
                      src={img}
                      alt={`${currentVenue.name} detail ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-navy-950/20 group-hover:bg-transparent transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Venue Narrative & Details */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 mb-2 block">
                {currentVenue.type}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-4">
                {currentVenue.name}
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed mb-6 font-light">
                {currentVenue.description}
              </p>

              {/* Highlights List */}
              <div className="space-y-2.5 mb-6 bg-navy-950/60 p-4 rounded-2xl border border-stone-800">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-gold-300 block mb-1">
                  Venue Features
                </span>
                {currentVenue.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-stone-300">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Timings & Cuisine */}
              <div className="grid grid-cols-2 gap-3 mb-8 text-xs">
                <div className="bg-navy-950/80 p-3 rounded-xl border border-stone-800/80">
                  <span className="text-[10px] uppercase text-stone-400 tracking-wider flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-gold-400" />
                    Hours
                  </span>
                  <span className="text-stone-200 font-medium">{currentVenue.timings}</span>
                </div>
                <div className="bg-navy-950/80 p-3 rounded-xl border border-stone-800/80">
                  <span className="text-[10px] uppercase text-stone-400 tracking-wider flex items-center gap-1 mb-1">
                    <Utensils className="w-3 h-3 text-gold-400" />
                    Atmosphere
                  </span>
                  <span className="text-stone-200 font-medium truncate block">{currentVenue.ambience}</span>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenTableReservation(currentVenue.name)}
                  className="px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 hover:from-gold-200 hover:to-gold-300 shadow-gold-glow transition-all flex items-center gap-2 group"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve A Table</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Master Chef's Culinary Showcase */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 mb-1.5 block">
                Artisan Gastronomy
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-white font-normal">
                Signature Dishes Crafted By Our Master Chefs
              </h3>
            </div>
            <p className="text-stone-400 text-xs sm:text-sm max-w-md font-light">
              Prepared live using garden-fresh organic produce, authentic herbs, and contemporary culinary finesse.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((dish, i) => (
              <div
                key={i}
                className="bg-navy-900/70 border border-stone-800 hover:border-gold-500/40 rounded-2xl overflow-hidden shadow-luxury group transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden luxury-img-container bg-navy-950">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wider uppercase bg-navy-950/80 backdrop-blur-md text-gold-300 border border-gold-500/30">
                      {dish.tag}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gold-400/90 font-medium block mb-1">
                      {dish.category}
                    </span>
                    <h4 className="font-serif text-lg text-white font-normal mb-2 leading-snug">
                      {dish.name}
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-3">
                      {dish.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Live Kitchen Banner */}
          <div className="mt-10 bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-gold-500/30 flex-shrink-0">
                <img
                  src="/images/food_chefs_kitchen.jpg"
                  alt="Hotel Park Eastern Master Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white font-normal mb-1">
                  Master Chefs & Open Kitchen Standards
                </h4>
                <p className="text-stone-300 text-xs sm:text-sm font-light max-w-xl">
                  Every dish is cooked to order with strict hygiene benchmarks, custom dietary customization (Vegan, Jain, Gluten-free), and curated wine pairings.
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenTableReservation()}
              className="flex-shrink-0 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-300 border border-gold-500/40 hover:bg-gold-500/10 transition-colors"
            >
              Inquire For Private Dining
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
