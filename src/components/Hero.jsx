import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Play, Pause, Film, Check, Calendar, ChevronDown, Plus } from 'lucide-react';
import { rooms, hotelInfo } from '../data/hotelData';

export default function Hero({ onOpenBooking }) {
  // Carousel slides: index 0 is video, 1..4 are authentic photo perspectives
  const slides = [
    {
      type: 'video',
      title: 'HOTEL PARK EASTERN, KOLKATA',
      subtitle: 'Central Kolkata • Rooftop Sky Lounge • Panoramic Suites • Live Music Sessions',
      label: 'Hotel Film',
    },
    {
      type: 'photo',
      url: '/images/exterior_facade_twilight.jpg',
      title: 'HOTEL PARK EASTERN, KOLKATA',
      subtitle: 'Central Kolkata • Illuminated Portico & Architectural Distinction',
      label: 'Twilight Facade',
    },
    {
      type: 'photo',
      url: '/images/sky_lounge_illuminated_pergola.jpg',
      title: 'PARK SKY LOUNGE, KOLKATA',
      subtitle: '7th Floor Rooftop • Open-Air Pergola, Live Music & Twilight Mixology',
      label: 'Park Sky Lounge',
    },
    {
      type: 'photo',
      url: '/images/room_presidential_suite_view.jpg',
      title: 'PRESIDENTIAL SKYLINE SUITE',
      subtitle: '580 Sq Ft • Soundproof Floor-to-Ceiling Panoramic Glass',
      label: 'Skyline Suites',
    },
    {
      type: 'photo',
      url: '/images/dining_wave_velvet_interior.jpg',
      title: 'THE WAVE RESTAURANT',
      subtitle: 'Botanical Velvet Dining • Authentic North Indian & Bengali Delicacies',
      label: 'The Wave Dining',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  // Booking form states
  const [checkIn, setCheckIn] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [checkOut, setCheckOut] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [roomsCount, setRoomsCount] = useState('1');
  const [guestsCount, setGuestsCount] = useState('2');
  const [specialRate, setSpecialRate] = useState('Direct Offer (10% Off)');

  const currentSlide = slides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatDateParts = (dateStr) => {
    if (!dateStr) return { day: '21', monthYear: 'NOV 2026' };
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return { day: '21', monthYear: 'NOV 2026' };
    const day = d.getDate().toString().padStart(2, '0');
    const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = d.getFullYear();
    return { day, monthYear: `${month} ${year}` };
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    onOpenBooking({
      checkIn,
      checkOut,
      guests: guestsCount,
      roomId: rooms[0].id,
    });
  };

  return (
    <section className="relative w-full select-none bg-[#FAF8F5]">
      {/* 1. HERO CANVASS: Crystal Clear, 100% Unshaded Visual Stage */}
      <div className="relative w-full h-[76vh] sm:h-[82vh] lg:h-[86vh] min-h-[540px] max-h-[860px] flex flex-col justify-between overflow-hidden bg-black">
        
        {/* --- BACKGROUND VISUALS --- */}
        {/* Video Slide (index 0) */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentIndex === 0 ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            poster="/images/exterior_facade_twilight.jpg"
            className="w-full h-full object-cover object-center"
          >
            <source src="/videos/hero_video.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        </div>

        {/* Photo Slides (index 1..4) */}
        {slides.slice(1).map((slide, idx) => {
          const slideIndex = idx + 1;
          const isActive = currentIndex === slideIndex;
          return (
            <div
              key={slide.label}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img
                src={slide.url}
                alt={slide.title}
                className={`w-full h-full object-cover object-center ${isActive ? 'animate-ken-burns' : ''}`}
                loading="lazy"
              />
            </div>
          );
        })}

        {/* --- TOP ROW: Pill Switcher & Media Audio Controls --- */}
        <div className="relative z-30 pt-24 sm:pt-28 px-3 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-2">
          {/* Subtle Media Perspective Pills */}
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/20 text-[10px] sm:text-[11px] font-medium text-white shadow-lg">
            {slides.map((s, idx) => (
              <button
                key={s.label}
                onClick={() => setCurrentIndex(idx)}
                className={`px-2.5 sm:px-3 py-1 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  currentIndex === idx
                    ? 'bg-[#B38E5D] text-white shadow-sm font-semibold'
                    : 'text-stone-300 hover:text-white hover:bg-white/10'
                } ${idx > 2 ? 'hidden md:inline-flex' : ''}`}
              >
                {idx === 0 && <Film className="w-3 h-3 shrink-0" />}
                <span>{s.label}</span>
              </button>
            ))}
          </div>

          {/* Sound & Play Controls (Active when on Film) */}
          {currentIndex === 0 && (
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-white text-[11px] shadow-lg">
              <button
                onClick={togglePlayPause}
                className="hover:text-[#DFB77C] transition-colors flex items-center"
                title={isPlaying ? 'Pause film' : 'Play film'}
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>

              <span className="text-white/20">|</span>

              <button
                onClick={toggleSound}
                className="hover:text-[#DFB77C] transition-colors flex items-center gap-1.5"
                title={isMuted ? 'Turn sound on' : 'Mute sound'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#DFB77C]" />}
                <span className="hidden sm:inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
              </button>
            </div>
          )}
        </div>

        {/* --- MIDDLE ROW: Left/Right Taj Chevrons --- */}
        <div className="relative z-20 flex-1 flex items-center justify-between px-3 sm:px-6 pointer-events-none">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/35 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-md border border-white/25 transition-all hover:scale-110 active:scale-95 shadow-xl"
            aria-label="Previous Perspective"
            title="Previous perspective"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/35 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-md border border-white/25 transition-all hover:scale-110 active:scale-95 shadow-xl"
            aria-label="Next Perspective"
            title="Next perspective"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* --- BOTTOM STAGE: Title & Floating Gallery Badge (With breathing space for the overlap below) --- */}
        <div className="relative z-30 w-full px-4 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            {/* Property Title with hairline gold accent and high-contrast text shadow */}
            <div key={currentIndex} className="flex items-start text-white animate-fade-slide-up">
              <span className="w-8 sm:w-12 h-[1px] bg-[#DFB77C] inline-block mt-3.5 sm:mt-4 mr-3 sm:mr-4 flex-shrink-0 shadow-sm" />
              <div>
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light tracking-[0.08em] uppercase text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] leading-tight">
                  {currentSlide.title}
                </h1>
                <p className="text-xs sm:text-sm text-white font-normal tracking-wide mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] max-w-xl">
                  {currentSlide.subtitle}
                </p>
              </div>
            </div>

            {/* Floating GALLERY Badge with 3 Thumbnails */}
            <a
              href="#photography"
              className="self-end sm:self-auto bg-white/95 hover:bg-white text-[#191C21] px-4 py-2.5 shadow-2xl flex items-center gap-3 transition-transform hover:scale-105 border border-stone-200 backdrop-blur-sm"
              title="Open Photographic Archive"
            >
              <div className="flex items-center -space-x-1.5">
                <img
                  src="/images/exterior_facade_twilight.jpg"
                  alt="Facade preview"
                  className="w-7 h-5 object-cover border border-white shadow-xs"
                />
                <img
                  src="/images/sky_lounge_illuminated_pergola.jpg"
                  alt="Rooftop preview"
                  className="w-7 h-5 object-cover border border-white shadow-xs"
                />
                <img
                  src="/images/room_presidential_suite_view.jpg"
                  alt="Suite preview"
                  className="w-7 h-5 object-cover border border-white shadow-xs"
                />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-stone-800">
                GALLERY (49)
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. OVERLAPPING LUXURY BOOKING BAR: Trident / Oberoi Floating Card Style */}
      {/* Sits 50% overlapping the hero visual and 50% on the page content below */}
      <div className="relative z-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 lg:-mt-14 animate-fade-slide-up">
        <div className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-stone-200/90 rounded-none sm:rounded-sm overflow-hidden">
          <form
            onSubmit={handleBookingSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-stretch divide-y sm:divide-y-0 sm:divide-x divide-stone-200"
          >
            {/* Field 1: Destination / Hotel Name (Trident Style: Column span 3) */}
            <div className="lg:col-span-3 py-3 px-4 sm:px-5 flex flex-col justify-center bg-stone-50/60 lg:bg-white">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#B38E5D] font-bold block leading-none mb-1">
                HOTEL / DESTINATION
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-serif font-bold text-stone-900 tracking-wide uppercase truncate">
                  Hotel Park Eastern, Kolkata
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0 ml-1" />
              </div>
            </div>

            {/* Field 2: Arrival Date (Trident Style with large bold date number) */}
            <div className="lg:col-span-2 py-3 px-4 sm:px-5 relative flex items-center justify-between cursor-pointer group hover:bg-stone-50 transition-colors">
              <div className="flex-1">
                <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block leading-none mb-1">
                  ARRIVAL
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-[#B38E5D] transition-colors leading-none">
                    {formatDateParts(checkIn).day}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-600 uppercase tracking-wide">
                    {formatDateParts(checkIn).monthYear}
                  </span>
                </div>
              </div>
              <Calendar className="w-4 h-4 text-stone-400 group-hover:text-[#B38E5D] transition-colors ml-2 shrink-0" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Arrival Date"
              />
            </div>

            {/* Field 3: Departure Date (Trident Style with large bold date number) */}
            <div className="lg:col-span-2 py-3 px-4 sm:px-5 relative flex items-center justify-between cursor-pointer group hover:bg-stone-50 transition-colors">
              <div className="flex-1">
                <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block leading-none mb-1">
                  DEPARTURE
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-[#B38E5D] transition-colors leading-none">
                    {formatDateParts(checkOut).day}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-600 uppercase tracking-wide">
                    {formatDateParts(checkOut).monthYear}
                  </span>
                </div>
              </div>
              <Calendar className="w-4 h-4 text-stone-400 group-hover:text-[#B38E5D] transition-colors ml-2 shrink-0" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Departure Date"
              />
            </div>

            {/* Field 4: Room Selector */}
            <div className="lg:col-span-1 py-3 px-4 relative flex flex-col justify-center cursor-pointer group hover:bg-stone-50 transition-colors">
              <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block leading-none mb-1">
                ROOM
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-[#B38E5D] transition-colors leading-none">
                  {roomsCount}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#B38E5D] transition-colors" />
              </div>
              <select
                value={roomsCount}
                onChange={(e) => setRoomsCount(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Number of Rooms"
              >
                <option value="1">1 Room</option>
                <option value="2">2 Rooms</option>
                <option value="3">3 Rooms</option>
                <option value="4+">4+ Rooms</option>
              </select>
            </div>

            {/* Field 5: Guest Selector */}
            <div className="lg:col-span-1 py-3 px-4 relative flex flex-col justify-center cursor-pointer group hover:bg-stone-50 transition-colors">
              <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block leading-none mb-1">
                GUEST
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-[#B38E5D] transition-colors leading-none">
                  {guestsCount}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#B38E5D] transition-colors" />
              </div>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Number of Guests"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Guests</option>
              </select>
            </div>

            {/* Field 6: Special Offer / Promo */}
            <div className="lg:col-span-1 py-3 px-3 relative flex flex-col justify-center cursor-pointer group hover:bg-stone-50 transition-colors">
              <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block leading-none mb-1 truncate">
                PROMO
              </span>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-stone-700 group-hover:text-[#B38E5D] truncate">
                  {specialRate.includes('10%') ? '10% OFF' : 'STANDARD'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#B38E5D] transition-colors shrink-0 ml-0.5" />
              </div>
              <select
                value={specialRate}
                onChange={(e) => setSpecialRate(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Special Offers"
              >
                <option value="Direct Offer (10% Off)">Direct Offer (10% Off)</option>
                <option value="Weekend Rooftop Live Music">Weekend Rooftop Package</option>
                <option value="Corporate Executive Package">Corporate Rate</option>
              </select>
            </div>

            {/* Field 7: Trident Style BOOK NOW Button with Plus Icon */}
            <div className="lg:col-span-2 p-2 sm:p-2.5 flex items-center justify-center">
              <button
                type="submit"
                className="btn-gold-sheen w-full h-full min-h-[46px] bg-[#B38E5D] hover:bg-[#9E7B4D] active:scale-[0.98] text-white font-semibold text-xs tracking-[0.22em] uppercase transition-all shadow-md flex items-center justify-center gap-2 px-4 py-3 whitespace-nowrap"
              >
                <span>BOOK NOW</span>
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 3. Micro Trust & Direct Booking Perks Strip (Directly below the overlapping card) */}
      <div className="pt-6 sm:pt-8 pb-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-[11px] text-stone-600 font-light">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#B38E5D]" />
            Best Direct Rate Guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#B38E5D]" />
            Traditional Aarti Welcome & Refreshment
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#B38E5D]" />
            Flexible 24-Hour Free Cancellation
          </span>
        </div>
      </div>
    </section>
  );
}
