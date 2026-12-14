import React, { useState, useEffect, useCallback } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Filter } from 'lucide-react';
import { galleryItems } from '../data/hotelData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const categories = [
    'All',
    'Rooms & Suites',
    'Rooftop & Dining',
    'Architecture',
    'Culinary Delights',
    'Events & Celebrations'
  ];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.categoryLabel === activeFilter);

  const openLightbox = (item) => {
    const idx = filteredItems.findIndex((it) => it.id === item.id);
    setActiveLightboxIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [activeLightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [activeLightboxIndex, filteredItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, showNext, showPrev]);

  const activeItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-navy-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-gold-500/30 mb-4">
            <Camera className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-300">
              Visual Narrative
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight leading-tight mb-4">
            A Glimpse Into <br />
            <span className="font-serif italic font-normal text-gold-gradient">
              Hotel Park Eastern Life
            </span>
          </h2>
          <p className="text-stone-300 font-light text-base max-w-xl mx-auto leading-relaxed">
            Every photograph is an authentic snapshot of our property, bespoke accommodations, artisan culinary creations, and vibrant rooftop evenings.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 bg-navy-900/90 p-1.5 rounded-full border border-stone-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 text-navy-950 shadow-gold-glow'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer border border-stone-800/80 hover:border-gold-500/50 bg-navy-900 shadow-luxury transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                loading="lazy"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold-300 mb-1">
                  {item.categoryLabel}
                </span>
                <h4 className="font-serif text-lg text-white font-normal mb-1">
                  {item.title}
                </h4>
                <p className="text-stone-300 text-[11px] font-light line-clamp-2">
                  {item.description}
                </p>

                <div className="absolute top-4 right-4 p-2 rounded-full bg-navy-950/80 text-gold-300 border border-gold-500/30">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div 
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between z-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-300 bg-navy-900 border border-gold-500/30">
                {activeItem.categoryLabel}
              </span>
              <span className="text-xs text-stone-400">
                {activeLightboxIndex + 1} of {filteredItems.length}
              </span>
            </div>

            <button
              onClick={closeLightbox}
              className="p-2.5 rounded-full bg-navy-900 text-stone-300 hover:text-white border border-stone-800 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Central Image with Navigation */}
          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4" onClick={(e) => e.stopPropagation()}>
            {/* Prev Button */}
            <button
              onClick={showPrev}
              className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-navy-900/80 text-stone-200 hover:text-white border border-stone-800 hover:border-gold-500/40 backdrop-blur-md transition-all"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Displayed Image */}
            <div className="max-h-[72vh] max-w-full rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl bg-navy-900">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] max-w-full object-contain"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={showNext}
              className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-navy-900/80 text-stone-200 hover:text-white border border-stone-800 hover:border-gold-500/40 backdrop-blur-md transition-all"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="text-center max-w-xl z-10" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-1">
              {activeItem.title}
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm font-light">
              {activeItem.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
