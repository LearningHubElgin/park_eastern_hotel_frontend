import React, { useState } from 'react';
import { Clock, Utensils, Moon, Sun, ChevronRight, Calendar, Sparkles, ArrowRight } from 'lucide-react';

export default function DiningSection({ onOpenTableReservation }) {
  const [activeVenue, setActiveVenue] = useState('sky-lounge');

  return (
    <section id="dining" className="py-24 sm:py-32 bg-[#FBF9F5] text-[#191C21] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>03 / Dining & Rooftop Lounge</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Two Distinct <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">Culinary Worlds.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            From sunset mixology under illuminated pergolas at <strong>Park Sky Lounge</strong> to botanical serenity and multi-cuisine buffets at <strong>The Wave</strong>.
          </p>
        </div>

        {/* Clean Modern Pill Switcher */}
        <div className="flex items-center p-1.5 bg-stone-200/70 rounded-full w-fit mb-12 border border-stone-300/60">
          <button
            onClick={() => setActiveVenue('sky-lounge')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              activeVenue === 'sky-lounge'
                ? 'bg-[#123326] text-white shadow-md'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-[#C58F58]" />
            <span>Park Sky Lounge (Rooftop)</span>
          </button>

          <button
            onClick={() => setActiveVenue('the-wave')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              activeVenue === 'the-wave'
                ? 'bg-[#123326] text-white shadow-md'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-[#C58F58]" />
            <span>The Wave Restaurant</span>
          </button>
        </div>

        {/* VENUE 1: PARK SKY LOUNGE */}
        {activeVenue === 'sky-lounge' && (
          <div className="space-y-10">
            {/* Main Showcase Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/80 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(18,51,38,0.08)] transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden h-[340px] sm:h-[460px] bg-stone-100 group">
                  <img
                    src="/images/sky_lounge_illuminated_pergola.jpg"
                    alt="Park Sky Lounge Illuminated Geometric Pergola"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-[#123326] border border-stone-200/60 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#C58F58]" />
                    <span>Open-Air Rooftop Pergola</span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C58F58] block mb-1">
                      Sunset Drinks & Live Music
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#191C21] font-normal mb-3">
                      Park Sky Lounge
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                      Perched high above the Kolkata skyline, Park Sky Lounge offers open-air dining beneath a glowing geometric pergola canopy. Experience artisanal mixology, handcrafted mocktails, sizzling tandoori platters, and weekend acoustic sessions under starlight.
                    </p>

                    <div className="space-y-3 py-4 border-t border-b border-stone-200/80 mb-6 text-xs text-stone-700">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#123326]" />
                        <span>Hours: <strong>5:30 PM – 12:30 AM Daily</strong></span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Utensils className="w-4 h-4 text-[#123326]" />
                        <span>Cuisine: <strong>Tandoori, Continental Appetizers & Mixology</strong></span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => onOpenTableReservation('Park Sky Lounge')}
                      className="px-8 py-3.5 rounded-none bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all shadow-md flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>RESERVE TABLE</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Supporting Photographs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/sky_lounge_open_terrace_deck.jpg"
                    alt="Open-air terrace tables under night sky"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Al Fresco Seating
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Open Terrace Tables
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Enjoy Kolkata’s evening breezes under starlight.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/sky_lounge_bar_counter.jpg"
                    alt="Illuminated bar counter"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Beverage Station
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Illuminated Bar Counter
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Artisanal cocktails and signature mocktails.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/dining_sky_lounge_pergola.jpg"
                    alt="Night pergola canopy and cozy tables"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Ambient Nights
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Pergola Canopy Night
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Warm geometric lighting perfect for couples & friends.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VENUE 2: THE WAVE RESTAURANT */}
        {activeVenue === 'the-wave' && (
          <div className="space-y-10">
            {/* Main Showcase Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/80 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(18,51,38,0.08)] transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden h-[340px] sm:h-[460px] bg-stone-100 group">
                  <img
                    src="/images/dining_wave_velvet_interior.jpg"
                    alt="The Wave Restaurant Emerald Velvet Booths"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-[#123326] border border-stone-200/60 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#123326]" />
                    <span>Ground Floor All-Day Dining</span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C58F58] block mb-1">
                      Botanical Serenity & Multi-Cuisine
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#191C21] font-normal mb-3">
                      The Wave Restaurant
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                      Located on the lobby level, The Wave features bespoke emerald velvet booths, natural daylight, and biophilic greenery. Serving an opulent morning breakfast buffet alongside North Indian, Bengali specialty dishes, and Continental delicacies.
                    </p>

                    <div className="space-y-3 py-4 border-t border-b border-stone-200/80 mb-6 text-xs text-stone-700">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#123326]" />
                        <span>Hours: <strong>7:00 AM – 11:00 PM Daily</strong></span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Utensils className="w-4 h-4 text-[#123326]" />
                        <span>Cuisine: <strong>North Indian, Pan-Asian & Multi-Cuisine Buffet</strong></span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => onOpenTableReservation('The Wave Restaurant')}
                      className="px-8 py-3.5 rounded-none bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all shadow-md flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>RESERVE TABLE AT THE WAVE</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Supporting Photographs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/dining_wave_buffet_counter.jpg"
                    alt="The Wave buffet presentation"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Morning Dining
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Buffet Spread Counter
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Fresh breakfast spreads, hot live counters, and seasonal fruit.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/dining_wave_restaurant_2.jpg"
                    alt="Intimate dining tables at The Wave"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Intimate Setting
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Dining Tables & Booths
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Intimate seating ideal for business lunches and family dinners.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
                <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  <img
                    src="/images/dining_wave_ambient_lighting.jpg"
                    alt="The Wave emerald green decor"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
                  Aesthetic Ambiance
                </span>
                <h4 className="font-serif text-lg text-[#191C21] font-normal">
                  Emerald Botanical Decor
                </h4>
                <p className="text-xs text-[#555C68] font-light mt-1">
                  Calming botanical walls and warm amber lighting.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CULINARY STRIP: REAL CHEFS & DISHES */}
        <div className="mt-20 pt-16 border-t border-stone-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Executive Kitchen
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-[#191C21] font-normal">
                Crafted by Our Executive Chefs
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#555C68] font-light max-w-sm">
              Freshly prepared with authentic Indian spices, high-heat tandoor cooking, and contemporary plating.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm group">
              <div className="h-52 rounded-2xl overflow-hidden bg-stone-100 mb-3">
                <img
                  src="/images/culinary_chefs_kitchen.jpg"
                  alt="Live kitchen chef preparing signature dishes"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#123326] font-semibold block mb-0.5">
                Live Kitchen
              </span>
              <h5 className="font-serif text-base text-[#191C21] font-normal">Master Chefs in Action</h5>
              <p className="text-xs text-[#555C68] font-light mt-0.5">High-heat wok & tandoor mastery.</p>
            </div>

            <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm group">
              <div className="h-52 rounded-2xl overflow-hidden bg-stone-100 mb-3">
                <img
                  src="/images/culinary_starters_duo_platter.jpg"
                  alt="Tandoori starter duo platter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#123326] font-semibold block mb-0.5">
                Tandoori Specialty
              </span>
              <h5 className="font-serif text-base text-[#191C21] font-normal">Starters Duo Platter</h5>
              <p className="text-xs text-[#555C68] font-light mt-0.5">Charcoal-grilled with fresh mint relish.</p>
            </div>

            <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm group">
              <div className="h-52 rounded-2xl overflow-hidden bg-stone-100 mb-3">
                <img
                  src="/images/culinary_crispy_paneer_platter.jpg"
                  alt="Crispy paneer platter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#123326] font-semibold block mb-0.5">
                Vegetarian Delight
              </span>
              <h5 className="font-serif text-base text-[#191C21] font-normal">Crispy Paneer Platter</h5>
              <p className="text-xs text-[#555C68] font-light mt-0.5">Golden spiced cottage cheese with dipping sauce.</p>
            </div>

            <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm group">
              <div className="h-52 rounded-2xl overflow-hidden bg-stone-100 mb-3">
                <img
                  src="/images/culinary_asian_sizzler_wok.jpg"
                  alt="Asian wok sizzler"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#123326] font-semibold block mb-0.5">
                Sizzler Counter
              </span>
              <h5 className="font-serif text-base text-[#191C21] font-normal">Sizzling Asian Wok</h5>
              <p className="text-xs text-[#555C68] font-light mt-0.5">Steaming stir-fry prepared fresh on order.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
