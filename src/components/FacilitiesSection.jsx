import React from 'react';
import { Music, Sparkles, CalendarCheck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function FacilitiesSection({ onOpenTableReservation }) {
  return (
    <section id="facilities" className="py-24 sm:py-32 bg-[#FBF9F5] text-[#191C21] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>05 / Verified Facilities & Experiences</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Spaces Designed for <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">Live Experiences.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            Only actual, verified amenities photographed on the property — from our private banquet celebration hall to the rooftop live music stage and illuminated fairy-light canopy.
          </p>
        </div>

        {/* 2 Primary Features: Rooftop Live Music & Banquet Celebration Hall */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Feature 1: Live Music at Park Sky Lounge */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
            <div>
              <div className="h-64 sm:h-76 rounded-2xl overflow-hidden bg-stone-100 mb-6">
                <img
                  src="/images/event_rooftop_live_band.jpg"
                  alt="Live band performance on the rooftop deck"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Rooftop Stage & Sound
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-3">
                Live Acoustic Sessions Under The Stars
              </h3>
              <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                Park Sky Lounge regularly welcomes acclaimed acoustic guitarists, soulful vocalists, and percussionists to perform on our open-air wooden deck. Sip hand-crafted cocktails while rhythmic music blends with Kolkata’s evening breezes.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
              <span className="text-xs text-stone-600 flex items-center gap-1.5">
                <Music className="w-4 h-4 text-[#123326]" />
                Weekend Evening Sessions
              </span>
              <button
                onClick={() => onOpenTableReservation('Park Sky Lounge - Musical Evening')}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#123326] hover:text-[#1b4a38] transition-colors"
              >
                <span>Reserve Table</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Feature 2: Banquet & Milestone Hall */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
            <div>
              <div className="h-64 sm:h-76 rounded-2xl overflow-hidden bg-stone-100 mb-6">
                <img
                  src="/images/event_milestone_cake_cutting.jpg"
                  alt="Milestone celebration and private banquet hall"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Private Gatherings
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-3">
                Milestone Celebrations & Banquets
              </h3>
              <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                From milestone birthdays to corporate banquets and private family gatherings, our private event venue offers custom balloon & floral decor, bespoke celebration cakes, and customized multi-cuisine catering by our executive kitchen.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
              <span className="text-xs text-stone-600 flex items-center gap-1.5">
                <CalendarCheck className="w-4 h-4 text-[#123326]" />
                Custom Event Packages
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#123326] hover:text-[#1b4a38] transition-colors"
              >
                <span>Inquire For Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Architectural Elements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
            <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
              <img
                src="/images/entrance_fairy_lights_tunnel.jpg"
                alt="Fairy-light entrance canopy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
              Arrival Experience
            </span>
            <h4 className="font-serif text-lg text-[#191C21] font-normal">
              Fairy-Light Entrance Canopy
            </h4>
            <p className="text-xs text-[#555C68] font-light mt-1">
              An illuminated tunnel welcoming guests with celebratory evening magic.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
            <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
              <img
                src="/images/interior_spiral_chandelier.jpg"
                alt="Grand atrium crystal chandelier"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
              Interior Elegance
            </span>
            <h4 className="font-serif text-lg text-[#191C21] font-normal">
              Sculptural Atrium Chandelier
            </h4>
            <p className="text-xs text-[#555C68] font-light mt-1">
              Multi-tier glass art piece reflecting warm geometric illumination.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm group">
            <div className="h-56 rounded-2xl overflow-hidden bg-stone-100 mb-4">
              <img
                src="/images/interior_green_staircase.jpg"
                alt="Biophilic green leaf staircase"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-0.5">
              Biophilic Architecture
            </span>
            <h4 className="font-serif text-lg text-[#191C21] font-normal">
              Living Botanical Staircase
            </h4>
            <p className="text-xs text-[#555C68] font-light mt-1">
              Lush vertical greenery bringing calm natural serenity into the lobby.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
