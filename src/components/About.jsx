import React from 'react';
import { Award, Compass, ShieldCheck, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

export default function About({ onOpenBooking }) {
  const pillars = [
    {
      title: "Traditional Indian Reverence",
      desc: "Every guest is welcomed with authentic warmth, ceremonial hospitality, and heartfelt personal attention.",
      icon: HeartHandshake,
    },
    {
      title: "Architectural Distinction",
      desc: "Designed with modern proportions, ambient illumination, sculptural chandeliers, and lush biophilic elements.",
      icon: Compass,
    },
    {
      title: "Dual Culinary Experiences",
      desc: "From ground-floor botanical indulgence at The Wave to high-altitude rooftop mixology at Park Sky Lounge.",
      icon: Award,
    },
    {
      title: "Uncompromising Privacy & Care",
      desc: "24/7 dedicated concierge, round-the-clock security, private in-room butler service, and direct executive support.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-navy-950 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-gold-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
              Our Legacy & Philosophy
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight leading-tight mb-6">
            A Refined Haven In The <br />
            <span className="font-serif italic font-normal text-gold-gradient">
              Heart of The City
            </span>
          </h2>
          <p className="text-stone-300 font-light text-base sm:text-lg leading-relaxed">
            {hotelInfo.subheading}
          </p>
        </div>

        {/* Story Grid with Real Photography Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20">
          {/* Left Column: Visual Composition */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            {/* Top Left: Hotel Facade */}
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-white/10 group">
              <img
                src="/images/exterior_day_facade.jpg"
                alt="Hotel Park Eastern Facade"
                className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold-300 block mb-0.5">
                  The Landmark
                </span>
                <p className="text-xs text-white font-medium">Contemporary Urban Architecture</p>
              </div>
            </div>

            {/* Top Right: Reception Team */}
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-white/10 group mt-6">
              <img
                src="/images/facility_reception_desk.jpg"
                alt="Grand Concierge & Reception Desk"
                className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold-300 block mb-0.5">
                  Warm Welcome
                </span>
                <p className="text-xs text-white font-medium">Dedicated 24/7 Concierge Staff</p>
              </div>
            </div>

            {/* Bottom Left: Traditional Aarti Welcome Ceremony */}
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-white/10 group">
              <img
                src="/images/event_traditional_welcome.jpg"
                alt="Traditional Indian Welcome Ritual"
                className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold-300 block mb-0.5">
                  Guest Reverence
                </span>
                <p className="text-xs text-white font-medium">Atithi Devo Bhava Tradition</p>
              </div>
            </div>

            {/* Bottom Right: Monogrammed Linens */}
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-white/10 group -mt-6">
              <img
                src="/images/room_luxury_towels.jpg"
                alt="Monogrammed Linens & Gold Arch Monogram"
                className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold-300 block mb-0.5">
                  Signature Detail
                </span>
                <p className="text-xs text-white font-medium">Egyptian Cotton Gold Embroidery</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 mb-3 block">
              Crafted For Discerning Travelers
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal mb-6 leading-snug">
              Every detail is shaped to make your stay effortless, inspiring, and truly memorable.
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-6 font-light">
              Nestled at a prime urban address, <strong>Hotel Park Eastern</strong> was conceived as a tranquil sanctuary where world-class hospitality blends harmoniously with authentic Indian graciousness. From the sparkling fairy-light entrance to panoramic sky-lounge sundowners, every moment invites relaxation.
            </p>

            {/* 4 Feature Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((p, idx) => {
                const IconComponent = p.icon;
                return (
                  <div key={idx} className="bg-navy-900/60 border border-stone-800/80 rounded-xl p-4 hover:border-gold-500/30 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-3">
                      <IconComponent className="w-4 h-4 text-gold-400" />
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-1">{p.title}</h4>
                    <p className="text-[12px] text-stone-400 leading-normal">{p.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Inclusions summary */}
            <div className="space-y-2 border-t border-stone-800 pt-6 mb-8 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Complimentary High-Speed Wi-Fi 6 across all suites and lounges</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Free priority access to Park Sky Lounge rooftop venue</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Daily breakfast buffet featuring Indian & Continental delicacies</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => onOpenBooking()}
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 hover:from-gold-200 hover:to-gold-300 shadow-gold-glow transition-all"
              >
                Plan Your Stay With Us
              </button>
            </div>
          </div>
        </div>

        {/* Stats Counter Bar */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-gold-500/25 rounded-2xl p-6 sm:p-10 shadow-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {hotelInfo.stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="font-serif text-3xl sm:text-5xl font-light text-gold-gradient mb-1">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-stone-300 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
