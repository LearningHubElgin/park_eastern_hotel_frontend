import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { guestReviews } from '../data/hotelData';

export default function Reviews() {
  return (
    <section className="relative py-20 bg-navy-900/50 border-t border-b border-stone-850/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950 border border-gold-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
              Guest Impressions
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
            Memories of Refined Living
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guestReviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-navy-950/90 border border-stone-800 rounded-3xl p-7 shadow-luxury flex flex-col justify-between relative group hover:border-gold-500/40 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-gold-500/20 mb-4" />

              <p className="text-stone-300 text-sm leading-relaxed font-light italic mb-6">
                "{rev.text}"
              </p>

              <div className="border-t border-stone-850 pt-4">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <h4 className="font-serif text-base text-white font-medium">{rev.name}</h4>
                <div className="flex items-center justify-between text-[11px] text-stone-400 mt-0.5">
                  <span>{rev.role}</span>
                  <span className="text-gold-300/80">{rev.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
