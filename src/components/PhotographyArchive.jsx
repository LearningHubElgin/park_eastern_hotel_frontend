import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Filter } from 'lucide-react';
import { imageInventory } from '../data/imageInventory';

export default function PhotographyArchive() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const filterOptions = [
    { label: 'All Photos', value: 'All', count: imageInventory.length },
    { label: 'Architecture & Arrival', value: 'Architecture', count: imageInventory.filter(i => i.category === 'Architecture').length },
    { label: 'Suites & Rooms', value: 'Rooms', count: imageInventory.filter(i => i.category === 'Rooms').length },
    { label: 'Dining & Sky Lounge', value: 'Dining', count: imageInventory.filter(i => i.category === 'Dining').length },
    { label: 'Culinary Craft', value: 'Culinary', count: imageInventory.filter(i => i.category === 'Culinary').length },
    { label: 'Hospitality & Staff', value: 'Hospitality', count: imageInventory.filter(i => i.category === 'Hospitality').length },
    { label: 'Banquets & Music', value: 'Events', count: imageInventory.filter(i => i.category === 'Events').length },
  ];

  const filteredImages = activeFilter === 'All'
    ? imageInventory
    : imageInventory.filter((img) => img.category === activeFilter);

  const openLightbox = (item) => {
    const idx = filteredImages.findIndex((i) => i.id === item.id);
    setActiveLightboxIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    }
  }, [activeLightboxIndex, filteredImages.length]);

  const showPrev = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    }
  }, [activeLightboxIndex, filteredImages.length]);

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

  const activePhoto = activeLightboxIndex !== null ? filteredImages[activeLightboxIndex] : null;

  return (
    <section id="photography" className="py-24 sm:py-32 bg-white text-[#191C21] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>06 / Verified Photo Archive</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              The Hotel in <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">49 Authentic Photographs.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            Every photograph is taken directly on property — zero stock images, zero digital mockups. Explore our spaces in their authentic light.
          </p>
        </div>

        {/* Clean Pill Filter Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pb-6 mb-12 border-b border-stone-200/80">
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-stone-500 uppercase tracking-wider mr-2">
            <Filter className="w-3.5 h-3.5 text-[#123326]" />
            <span>Filter:</span>
          </div>
          {filterOptions.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all ${
                activeFilter === f.value
                  ? 'bg-[#123326] text-white shadow-sm'
                  : 'bg-[#FAF8F5] text-stone-600 hover:text-stone-900 border border-stone-200/80 hover:border-stone-400'
              }`}
            >
              {f.label} <span className="opacity-60 text-[11px] ml-1">({f.count})</span>
            </button>
          ))}
        </div>

        {/* Natural Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((photo) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(photo)}
              className="break-inside-avoid bg-[#FAF8F5] rounded-3xl p-3 border border-stone-200/80 shadow-sm hover:shadow-[0_15px_40px_rgba(18,51,38,0.06)] hover:border-stone-400 transition-all group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden bg-stone-200 mb-3">
                <img
                  src={photo.url || photo.src}
                  alt={photo.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="flex items-center justify-between w-full text-white">
                    <span className="text-xs font-medium">{photo.title}</span>
                    <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-md">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-2 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C58F58]">
                    {photo.category}
                  </span>
                  <span className="text-[10px] text-stone-400">View photo</span>
                </div>
                <h4 className="font-medium text-xs sm:text-sm text-stone-800 truncate mt-0.5">
                  {photo.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-stone-950/95 backdrop-blur-md"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
            <div className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white/90 border border-white/10">
              <span>{activePhoto.title}</span>
              <span className="opacity-50 mx-2">•</span>
              <span className="text-[#C58F58]">{activeLightboxIndex + 1} of {filteredImages.length}</span>
            </div>

            <button
              onClick={closeLightbox}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/10 transition-colors"
              aria-label="Close photo view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Previous / Next Arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/10 transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/10 transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Center Image Container */}
          <div
            className="relative max-w-5xl max-h-[80vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.url || activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain"
            />
            <div className="text-center mt-3 text-white/80 text-xs">
              <span className="font-semibold text-white">{activePhoto.title}</span>
              {activePhoto.caption && <span className="opacity-70 ml-2">— {activePhoto.caption}</span>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
