import React, { useState } from 'react';
import { X, Check, BedDouble, Maximize2, Users, Eye, ArrowRight, Sparkles } from 'lucide-react';

export default function RoomModal({ room, onClose, onBookRoom }) {
  if (!room) return null;

  const [activeImage, setActiveImage] = useState(room.image);
  const allImages = [room.image, ...(room.additionalImages || [])];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full text-stone-500 hover:text-stone-900 bg-white/90 backdrop-blur-md border border-stone-200 transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
          {/* Main Visual */}
          <div className="space-y-3">
            <div className="relative h-64 sm:h-[400px] rounded-2xl overflow-hidden bg-stone-100">
              <img
                src={activeImage}
                alt={room.name}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-4 left-4 bg-[#123326]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C58F58]" />
                <span>{room.category}</span>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      activeImage === img ? 'border-[#123326] scale-105' : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Heading & Rates */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200/80 pb-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C58F58] font-semibold block mb-1">
                {room.category}
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-[#191C21] font-normal">
                {room.name}
              </h3>
              <p className="text-stone-500 text-xs sm:text-sm font-light mt-1">
                {room.tagline || room.headline}
              </p>
            </div>
            <div className="text-left sm:text-right flex-shrink-0">
              <span className="text-[11px] text-stone-400 uppercase tracking-wider block">Direct Booking</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl font-normal text-[#123326]">
                  ₹{room.price.toLocaleString()}
                </span>
                <span className="text-xs text-stone-500">/ night</span>
              </div>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-b border-stone-200/80 text-xs text-stone-700">
            <div className="p-3 bg-[#FAF8F5] rounded-xl flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-[#123326]" />
              <div>
                <span className="text-[10px] text-stone-400 block uppercase">Area</span>
                <span className="font-medium">{room.size}</span>
              </div>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-[#123326]" />
              <div>
                <span className="text-[10px] text-stone-400 block uppercase">Bed</span>
                <span className="font-medium">{room.bed}</span>
              </div>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl flex items-center gap-2">
              <Users className="w-4 h-4 text-[#123326]" />
              <div>
                <span className="text-[10px] text-stone-400 block uppercase">Guests</span>
                <span className="font-medium">{room.occupancy}</span>
              </div>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#123326]" />
              <div>
                <span className="text-[10px] text-stone-400 block uppercase">View</span>
                <span className="font-medium">{room.view}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900 mb-2">
              Room Overview & Amenities
            </h4>
            <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-4">
              {room.description}
            </p>
            {room.highlights && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#555C68] pt-2">
                {room.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#123326] flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Action */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-200">
            <button
              onClick={onClose}
              className="px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900"
            >
              Close
            </button>
            <button
              onClick={() => onBookRoom(room.id)}
              className="px-8 py-3.5 rounded-full bg-[#123326] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1b4a38] transition-all flex items-center gap-2 shadow-sm"
            >
              <span>Reserve {room.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
