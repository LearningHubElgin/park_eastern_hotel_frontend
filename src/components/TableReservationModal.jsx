import React, { useState } from 'react';
import { X, Check, MessageSquare, Utensils, Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

export default function TableReservationModal({ isOpen, onClose, initialVenue = 'Park Sky Lounge' }) {
  if (!isOpen) return null;

  const [venue, setVenue] = useState(initialVenue || 'Park Sky Lounge');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('Dinner & Rooftop Night (7:30 PM – 10:30 PM)');
  const [guests, setGuests] = useState('2');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConfirmed(true);
  };

  const whatsappMsg = `*DINING TABLE RESERVATION REQUEST*%0A` +
    `Venue: ${venue}%0A` +
    `Date: ${date}%0A` +
    `Time Slot: ${timeSlot}%0A` +
    `Guests: ${guests}%0A` +
    `Guest Name: ${guestName}%0A` +
    `Phone: ${phone}%0A` +
    `Notes: ${notes || 'None'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-2xl my-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100 bg-[#FAF8F5]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#123326]" />
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C58F58] block">
                Culinary Experience
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-stone-900 font-normal">
                {isConfirmed ? "Table Confirmed" : "Table Reservation"}
              </h3>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full text-stone-400 hover:text-stone-800 hover:bg-stone-200/50 transition-colors" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto text-xs">
          {isConfirmed ? (
            <div className="text-center space-y-6 py-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#123326]/10 text-[#123326] flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                  Table Reserved
                </span>
                <h4 className="font-serif text-3xl text-stone-900 font-normal mb-2">
                  We Look Forward to Welcoming You
                </h4>
                <p className="text-stone-600 text-xs sm:text-sm font-light">
                  Reserved at <strong className="text-stone-900">{venue}</strong> for {guestName} on {date} ({timeSlot}).
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-[#1E7E34] hover:bg-[#18682b] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Request via WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-700 bg-stone-100 hover:bg-stone-200"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-2">
                  Select Dining Venue
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVenue('Park Sky Lounge')}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      venue === 'Park Sky Lounge'
                        ? 'border-[#123326] bg-[#123326]/5'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <span className="font-serif text-sm font-normal text-stone-900 block">Park Sky Lounge</span>
                    <span className="text-[10px] text-stone-500">Rooftop Pergola Deck</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVenue('The Wave Restaurant')}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      venue === 'The Wave Restaurant'
                        ? 'border-[#123326] bg-[#123326]/5'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <span className="font-serif text-sm font-normal text-stone-900 block">The Wave</span>
                    <span className="text-[10px] text-stone-500">Lobby All-Day Dining</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                    Guests *
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  >
                    <option value="2 Guests">2 Guests (Table for 2)</option>
                    <option value="4 Guests">4 Guests (Booth / Terrace)</option>
                    <option value="6 Guests">6 Guests (Family Table)</option>
                    <option value="8+ Guests (Celebration)">8+ Guests (Celebration)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                  Seating Time Slot *
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                >
                  <option value="Sunset Cocktail Hour (5:30 PM – 7:30 PM)">Sunset Cocktail Hour (5:30 PM – 7:30 PM)</option>
                  <option value="Dinner & Rooftop Night (7:30 PM – 10:30 PM)">Dinner & Rooftop Night (7:30 PM – 10:30 PM)</option>
                  <option value="Late Night Lounging (10:30 PM – 12:30 AM)">Late Night Lounging (10:30 PM – 12:30 AM)</option>
                  <option value="Morning Breakfast Buffet (7:30 AM – 10:30 AM)">Morning Breakfast Buffet (7:30 AM – 10:30 AM)</option>
                  <option value="Executive Lunch (12:30 PM – 3:30 PM)">Executive Lunch (12:30 PM – 3:30 PM)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Guest Name"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 Phone"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                  Seating Preference / Special Notes
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Near live music stage, corner booth, anniversary occasion..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#123326] hover:bg-[#1b4a38] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Reserve Table Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
