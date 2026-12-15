import React from 'react';
import { ShieldCheck, Clock, MapPin, Sparkles, Compass, ArrowRight } from 'lucide-react';

export default function HotelIntroduction({ onOpenBooking }) {
  return (
    <section id="overview" className="py-24 sm:py-32 bg-[#FBF9F5] text-[#191C21] relative overflow-hidden">
      {/* Decorative subtle ambient circle */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-[#123326]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Modern Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
            <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
            <span>01 / The Welcome Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15] mb-5">
            Designed for Rest. <br className="hidden sm:inline" />
            <span className="italic font-light text-[#123326]">Defined by Warmth.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#555C68] font-light leading-relaxed max-w-2xl">
            From your very first step past our fairy-lit entrance canopy into the grand lobby, Hotel Park Eastern marries clean contemporary architecture with the deep-rooted grace of Kolkata’s hospitality.
          </p>
        </div>

        {/* Unique Asymmetric Modern Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Main Visual Feature Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
            <div className="relative overflow-hidden rounded-2xl h-[340px] sm:h-[460px] bg-stone-100">
              <img
                src="/images/exterior_facade_day.jpg"
                alt="Hotel Park Eastern Architectural Facade in Natural Daylight"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {/* Floating Pill Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm text-xs font-medium text-[#123326] border border-stone-200/60 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C58F58] animate-pulse" />
                <span>Daylight Architectural Facade</span>
              </div>
            </div>

            <div className="pt-6 sm:pt-8 px-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal">
                  Contemporary Urban Landmark
                </h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C58F58]">
                  Central Kolkata
                </span>
              </div>
              <p className="text-sm text-[#555C68] font-light leading-relaxed mb-6">
                Featuring modern floor-to-ceiling guest observation windows, natural warm wood accents, and our signature 3-tier gold arch portal welcoming visitors from across India and abroad.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100 text-xs text-[#555C68]">
                <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-stone-200 font-medium text-stone-700">
                  Floor-to-Ceiling Windows
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-stone-200 font-medium text-stone-700">
                  Acoustic Double-Glazing
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-stone-200 font-medium text-stone-700">
                  High-Speed Fiber Wi-Fi
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two Curated Supporting Stories */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            {/* Story 1: Aarti Ceremony */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
              <div className="relative overflow-hidden rounded-2xl h-52 sm:h-56 bg-stone-100 mb-5">
                <img
                  src="/images/hospitality_traditional_welcome.jpg"
                  alt="Ceremonial Aarti Guest Welcome at Hotel Park Eastern"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#123326]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-medium text-white">
                  Sacred Tradition
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C58F58] block mb-1">
                  Atithi Devo Bhava
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-[#191C21] font-normal mb-2">
                  Ceremonial Indian Aarti Greeting
                </h4>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed">
                  Honoring the timeless Vedic hospitality tradition where every guest is welcomed as royalty with ceremonial Aarti, auspicious tilak, and heartfelt personal care.
                </p>
              </div>
            </div>

            {/* Story 2: 24/7 Front Office */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
              <div className="relative overflow-hidden rounded-2xl h-52 sm:h-56 bg-stone-100 mb-5">
                <img
                  src="/images/reception_front_desk_team.jpg"
                  alt="Hotel Park Eastern Front Office Concierge Team"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#123326]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-medium text-white">
                  24/7 Concierge
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C58F58] block mb-1">
                  Round-The-Clock Service
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-[#191C21] font-normal mb-2">
                  Dedicated Front-Desk Team
                </h4>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed">
                  Our uniformed front-desk personnel are present 24 hours a day to handle express check-ins, airport transfers, city itineraries, and personalized in-room dining requests.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clean Modern Pillars / Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#123326] font-normal block mb-1">48</span>
              <h5 className="text-xs uppercase tracking-wider font-semibold text-stone-900 mb-1">
                Boutique Suites & Rooms
              </h5>
            </div>
            <p className="text-xs text-[#555C68] font-light mt-2">
              Panoramic city-view windows & bespoke Egyptian cotton embroidered linens.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#123326] font-normal block mb-1">02</span>
              <h5 className="text-xs uppercase tracking-wider font-semibold text-stone-900 mb-1">
                Signature Venues
              </h5>
            </div>
            <p className="text-xs text-[#555C68] font-light mt-2">
              Park Sky Lounge open-air rooftop & The Wave emerald all-day dining restaurant.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#123326] font-normal block mb-1">360°</span>
              <h5 className="text-xs uppercase tracking-wider font-semibold text-stone-900 mb-1">
                Open-Air Skyline
              </h5>
            </div>
            <p className="text-xs text-[#555C68] font-light mt-2">
              Rooftop pergola terrace hosting live weekend acoustic sessions under the stars.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#123326] font-normal block mb-1">24/7</span>
              <h5 className="text-xs uppercase tracking-wider font-semibold text-stone-900 mb-1">
                Care & Security
              </h5>
            </div>
            <p className="text-xs text-[#555C68] font-light mt-2">
              Full front-office team, on-call dining, luggage valet, and biometric keycard access.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
