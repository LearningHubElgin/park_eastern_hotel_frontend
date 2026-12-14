import React from 'react';
import { HeartHandshake, ShieldCheck, Clock, Award, Sparkles, UserCheck } from 'lucide-react';

export default function HospitalitySection() {
  return (
    <section id="hospitality" className="py-24 sm:py-32 bg-white text-[#191C21] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>04 / Genuine Hospitality</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Human Warmth at <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">Every Touchpoint.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            True luxury does not reside in marble alone — it is created by attentive front-desk professionals, skilled culinary artists, and the timeless Indian reverence for every traveler.
          </p>
        </div>

        {/* 2 Primary Pillars: Front Office & Ceremonial Welcome */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Pillar 1: Front Office Concierge Team */}
          <div className="bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
            <div>
              <div className="h-64 sm:h-76 rounded-2xl overflow-hidden bg-stone-200 mb-6">
                <img
                  src="/images/reception_front_desk_team.jpg"
                  alt="Front Office Concierge Team at Reception Desk"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                24/7 Front Office
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-3">
                Round-the-Clock Concierge Care
              </h3>
              <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                Our front-office personnel are present 24 hours a day to welcome you with sincere smiles, ensure express baggage assistance, coordinate airport transfers, and tailor city itineraries for Kolkata exploration.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#123326]" />
                24-Hour Availability
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#123326]" />
                Luggage & Chauffeur Care
              </span>
            </div>
          </div>

          {/* Pillar 2: Ceremonial Indian Welcome */}
          <div className="bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group">
            <div>
              <div className="h-64 sm:h-76 rounded-2xl overflow-hidden bg-stone-200 mb-6">
                <img
                  src="/images/hospitality_traditional_welcome.jpg"
                  alt="Ceremonial Aarti Guest Welcome at Hotel Park Eastern"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Cultural Heritage
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-3">
                Traditional Indian Aarti Welcome
              </h3>
              <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                Rooted in the eternal Sanskrit maxim of <em>Atithi Devo Bhava</em>, we greet your arrival with traditional brass Aarti lamps, auspicious vermilion tilak, and genuine hospitality that makes you feel immediately at home.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-[#123326]" />
                Sacred Tradition
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#123326]" />
                Personalized Attention
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column Floor Service & In-Room Dining Staff */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 border border-stone-200/80">
          <div className="flex items-center gap-5">
            <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0">
              <img
                src="/images/hospitality_room_service_attendant.jpg"
                alt="In-room hospitality attendant"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#123326] block mb-0.5">
                In-Room Dining
              </span>
              <h4 className="font-serif text-lg text-[#191C21] font-normal mb-1">
                Attentive Floor Attendants
              </h4>
              <p className="text-xs text-[#555C68] font-light leading-relaxed">
                Discrete in-room breakfast and late-night snacks delivered promptly with warm smiles and attention to detail.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0">
              <img
                src="/images/culinary_chefs_kitchen.jpg"
                alt="Executive chef culinary team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#123326] block mb-0.5">
                Culinary Artists
              </span>
              <h4 className="font-serif text-lg text-[#191C21] font-normal mb-1">
                Executive Kitchen Brigade
              </h4>
              <p className="text-xs text-[#555C68] font-light leading-relaxed">
                Trained chefs preparing customized dietary requests, special celebrations cakes, and rich regional flavors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
