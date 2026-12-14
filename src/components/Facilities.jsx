import React from 'react';
import { 
  Sparkles, 
  ConciergeBell, 
  Music, 
  GlassWater, 
  CalendarCheck, 
  ShieldCheck, 
  HeartHandshake, 
  Flower2, 
  Eye
} from 'lucide-react';
import { facilitiesList } from '../data/hotelData';

export default function Facilities({ onOpenBooking, onOpenTableReservation }) {
  const iconMap = {
    ConciergeBell,
    Sparkles,
    Flower2,
    Wine: GlassWater,
    Music,
    CalendarCheck,
    ShieldCheck,
    HeartHandshake,
  };

  return (
    <section id="facilities" className="relative py-24 sm:py-32 bg-navy-900/40 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950 border border-gold-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
              Curated Property Experiences
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight leading-tight mb-6">
            Elevated Facilities Designed For <br />
            <span className="font-serif italic font-normal text-gold-gradient">
              Comfort, Culture & Celebration
            </span>
          </h2>
          <p className="text-stone-300 font-light text-base sm:text-lg leading-relaxed">
            Every square foot of Hotel Park Eastern is curated to delight the senses — from sculptural architectural lighting to vertical botanical gardens and rooftop musical soirees.
          </p>
        </div>

        {/* Featured Showcase Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {facilitiesList.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="bg-navy-950/80 border border-stone-800/80 hover:border-gold-500/40 rounded-3xl overflow-hidden shadow-luxury group transition-all duration-300 flex flex-col"
              >
                {/* Visual */}
                <div className="relative h-52 overflow-hidden luxury-img-container bg-navy-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-navy-950/85 backdrop-blur-md text-gold-300 border border-gold-500/30">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-950/80 backdrop-blur-md border border-gold-500/40 flex items-center justify-center text-gold-400">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-white font-normal mb-1.5 group-hover:text-gold-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-wider text-gold-400/90 font-medium mb-2.5">
                      {item.subtitle}
                    </p>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Rooftop Musical & Event Spotlight */}
        <div className="relative rounded-3xl overflow-hidden border border-gold-500/30 shadow-luxury bg-navy-950">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Visual Mosaic */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-2 p-3 sm:p-4 bg-navy-900/60">
              <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-white/10 group">
                <img
                  src="/images/event_live_musicians.jpg"
                  alt="Live band performance on the rooftop terrace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-[10px] uppercase tracking-wider text-gold-300 font-semibold block">
                    Live Acoustic Gigs
                  </span>
                  <p className="text-xs text-white">Rooftop Sessions</p>
                </div>
              </div>

              <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-white/10 group">
                <img
                  src="/images/event_cake_celebration.jpg"
                  alt="Milestone celebrations and private banquets"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-[10px] uppercase tracking-wider text-gold-300 font-semibold block">
                    Banquets & Celebrations
                  </span>
                  <p className="text-xs text-white">Private Party Hall</p>
                </div>
              </div>
            </div>

            {/* Narrative Callout */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900 border border-gold-500/30 mb-3 self-start">
                <Music className="w-3.5 h-3.5 text-gold-400" />
                <span className="text-[10px] uppercase tracking-widest font-semibold text-gold-300">
                  Rooftop Nightlife
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                Live Music Under The Stars
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                Turn your weekend into an unforgettable memory. Park Sky Lounge regularly hosts talented acoustic singer-songwriters, soulful percussionists, and DJ sundowners with sweeping city views.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenTableReservation("Park Sky Lounge - Musical Evening")}
                  className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 hover:from-gold-200 hover:to-gold-300 shadow-gold-glow transition-all"
                >
                  Reserve Table For Tonight
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
