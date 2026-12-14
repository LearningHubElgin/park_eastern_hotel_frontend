import React, { useState } from 'react';
import { MapPin, Compass, Clock, Navigation, Sparkles, MessageSquare, ArrowRight, ExternalLink } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

export default function CityAttractionsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const attractions = [
    {
      id: 'victoria-memorial',
      name: 'Victoria Memorial & The Maidan',
      category: 'Heritage & Culture',
      duration: '20-25 mins',
      tagline: 'Kolkata’s iconic white marble monument & sprawling colonial parklands.',
      description: 'One of India’s most celebrated architectural landmarks, housing 25 galleries of rare art, surrounded by reflective pools, horse-drawn carriage rides, and lush gardens.',
      image: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'park-street',
      name: 'Park Street & Flurys Heritage Corridor',
      category: 'Dining & Nightlife',
      duration: '18-20 mins',
      tagline: 'The legendary culinary artery that never sleeps.',
      description: 'The pulsating heart of Kolkata’s dining, famous for tearooms dating back to 1927, heritage British restaurants, cocktail lounges, and iconic live jazz institutions.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'howrah-bridge',
      name: 'Howrah Bridge & Hooghly River Cruises',
      category: 'Sightseeing',
      duration: '25-30 mins',
      tagline: 'The world-famous cantilever bridge & sacred river ghats.',
      description: 'An engineering marvel spanning the Hooghly River. Board sunset river ferries from the historic ghats or watch the bridge illuminate under starry night skies.',
      image: 'https://images.unsplash.com/photo-1600100397608-f010f4438fa7?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'eco-park',
      name: 'Eco Park & Salt Lake Sector V',
      category: 'Leisure & Business',
      duration: '15 mins',
      tagline: 'Eastern India’s largest 480-acre urban park & tech corridor.',
      description: 'Featuring 7 Wonders of the World replicas, boating lakes, Japanese gardens, and open-air golf right beside Kolkata’s high-tech business and IT district.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'dakshineswar',
      name: 'Dakshineswar Temple & Belur Math',
      category: 'Heritage & Culture',
      duration: '30-35 mins',
      tagline: 'Sacred architectural gems along the sacred riverbanks.',
      description: 'Marvel at traditional 9-spired navaratna temple architecture on the eastern bank of the Hooghly, paired with the tranquil spiritual sanctuaries of Belur Math.',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'science-city',
      name: 'Science City & Milan Mela',
      category: 'Exhibitions & Events',
      duration: '12-15 mins',
      tagline: 'Premier international trade fair convention centers & interactive planetariums.',
      description: 'Ideally situated for delegates attending global trade expos, corporate summits, and science exhibitions at Milan Mela and Science City.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const categories = ['All', 'Heritage & Culture', 'Dining & Nightlife', 'Sightseeing', 'Leisure & Business'];

  const filteredAttractions = activeCategory === 'All'
    ? attractions
    : attractions.filter(a => a.category === activeCategory);

  return (
    <section id="city-guide" className="py-24 sm:py-32 bg-white text-[#191C21] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Compass className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>Explore Kolkata from Park Eastern</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              The City of Joy <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">at Your Doorstep.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            Positioned seamlessly between Kolkata’s historic cultural soul and vibrant modern commercial corridors — your ideal sanctuary for exploring the best of the city.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#123326] text-white shadow-sm'
                  : 'bg-[#FAF8F5] text-stone-600 hover:text-stone-900 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredAttractions.map((att) => (
            <div
              key={att.id}
              className="bg-[#FAF8F5] rounded-3xl p-5 sm:p-6 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(18,51,38,0.07)] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden h-52 bg-stone-200 mb-5">
                  <img
                    src={att.image}
                    alt={att.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#123326]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-medium text-white flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#C58F58]" />
                    <span>{att.duration} away</span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] text-white/90">
                    {att.category}
                  </div>
                </div>

                <h4 className="font-serif text-xl text-stone-900 font-normal mb-1.5">
                  {att.name}
                </h4>
                <p className="text-xs text-[#C58F58] font-medium mb-3">
                  {att.tagline}
                </p>
                <p className="text-xs text-[#555C68] font-light leading-relaxed mb-4">
                  {att.description}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs">
                <span className="text-stone-500 font-light flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#123326]" />
                  Direct transit
                </span>
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Concierge,%20I%20would%20like%20to%20plan%20a%20visit%20to%20${encodeURIComponent(att.name)}%20during%20my%20stay.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#123326] hover:text-[#1b4a38] flex items-center gap-1 uppercase tracking-wider text-[11px]"
                >
                  <span>Ask Concierge</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Concierge Private Tour & Chauffeur Banner */}
        <div className="bg-[#123326] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block">
                Personalized City Exploration
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-normal leading-tight">
                Let Our Concierge Curate Your Kolkata Itinerary
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed max-w-2xl">
                Whether you wish to experience historic colonial architecture, private evening Hooghly boat charters, authentic Bengali sweet trails, or seamless business commutes, our front-office concierge arranges private air-conditioned chauffeurs and expert local insights.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Hotel%20Park%20Eastern,%20I%20would%20like%20to%20inquire%20about%20a%20curated%20Kolkata%20city%20tour.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-[#C58F58] hover:bg-[#b07d49] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Plan Kolkata Tour via WhatsApp</span>
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white border border-white/30 hover:border-white transition-colors text-center"
              >
                Inquire at Front Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
