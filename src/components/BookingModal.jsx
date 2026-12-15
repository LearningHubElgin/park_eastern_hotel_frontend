import React, { useState, useEffect } from 'react';
import { X, Calendar, Check, MessageSquare, ChevronRight, ArrowLeft, ArrowRight, Sparkles, BedDouble, Maximize2, Users } from 'lucide-react';
import { rooms, hotelInfo } from '../data/hotelData';

export default function BookingModal({ isOpen, onClose, initialData = {} }) {
  const [step, setStep] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(initialData.roomId || rooms[0].id);
  const [checkIn, setCheckIn] = useState(initialData.checkIn || (() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }));
  const [checkOut, setCheckOut] = useState(initialData.checkOut || (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }));
  const [guests, setGuests] = useState(initialData.guests || '2');
  const [roomCount, setRoomCount] = useState(1);

  const [addons, setAddons] = useState({
    airportTransfer: false,
    highFloor: true,
    celebrationSetup: false,
  });

  const [guestInfo, setGuestInfo] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequest: '',
  });

  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      const matchedRoom = rooms.find((r) => r.id === initialData.roomId) || rooms[0];
      setSelectedRoomId(matchedRoom.id);
      const parsedCount = parseInt(initialData.rooms, 10);
      const initialCount = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 1;
      setRoomCount(Math.min(initialCount, matchedRoom.totalRooms || 1));
      if (initialData.checkIn) setCheckIn(initialData.checkIn);
      if (initialData.checkOut) setCheckOut(initialData.checkOut);
      if (initialData.guests) setGuests(initialData.guests);
    }
  }, [isOpen, initialData.roomId, initialData.checkIn, initialData.checkOut, initialData.guests, initialData.rooms]);

  if (!isOpen) return null;

  const currentRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  const handleSelectRoom = (room) => {
    setSelectedRoomId(room.id);
    if (roomCount > room.totalRooms) {
      setRoomCount(room.totalRooms);
    }
  };

  const calculateNights = () => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const baseTotal = currentRoom.price * nights * roomCount;
  const directDiscount = Math.round(baseTotal * 0.10);
  const gst = Math.round((baseTotal - directDiscount) * 0.12);
  const grandTotal = baseTotal - directDiscount + gst;

  const handleProceedToDetails = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const ref = `PEH-${Math.floor(10000 + Math.random() * 90000)}`;
    setBookingRef(ref);
    setStep(3);
  };

  const whatsappMessage = `*HOTEL PARK EASTERN RESERVATION REQUEST*%0A` +
    `Reference: ${bookingRef}%0A` +
    `Room: ${currentRoom.name} (${roomCount} Room${roomCount > 1 ? 's' : ''})%0A` +
    `Dates: ${checkIn} to ${checkOut} (${nights} night${nights > 1 ? 's' : ''})%0A` +
    `Guests: ${guests}%0A` +
    `Guest Name: ${guestInfo.name}%0A` +
    `Phone: ${guestInfo.phone}%0A` +
    `Estimated Total: ₹${grandTotal.toLocaleString()}%0A` +
    `Special Requests: ${guestInfo.specialRequest || 'None'}`;

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-white flex flex-col overflow-hidden animate-fade-in">
      <div className="relative w-full h-full bg-white flex flex-col animate-modal-up">
        {/* Header */}
        <div className="border-b border-stone-200 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#123326]" />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C58F58] block">
                  Direct Reservation Desk
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-stone-900 font-normal">
                  {step === 1 && "Select Stay Dates & Room"}
                  {step === 2 && "Guest Information"}
                  {step === 3 && "Reservation Request Confirmed"}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step Progress Pill */}
        <div className="bg-stone-50 border-b border-stone-200 text-xs">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-10 py-2.5">
            <div className="flex items-center gap-4 sm:gap-6">
              <span className={`font-medium ${step >= 1 ? 'text-[#123326]' : 'text-stone-400'}`}>
                1. Dates & Room
              </span>
              <span className="text-stone-300">/</span>
              <span className={`font-medium ${step >= 2 ? 'text-[#123326]' : 'text-stone-400'}`}>
                2. Guest Info
              </span>
              <span className="text-stone-300">/</span>
              <span className={`font-medium ${step >= 3 ? 'text-[#123326]' : 'text-stone-400'}`}>
                3. Confirmation
              </span>
            </div>

            <span className="text-[11px] text-[#123326] font-semibold bg-[#123326]/10 px-2.5 py-0.5 rounded-full">
              10% Direct Booking Discount Applied
            </span>
          </div>
        </div>

        {/* Full-Width Body */}
        <div className="w-full bg-[#FAF8F5] px-5 sm:px-8 lg:px-10 py-6 overflow-y-auto text-xs flex-1">
          {/* STEP 1: DATES & ROOM */}
          {step === 1 && (
            <form key="step-1" onSubmit={handleProceedToDetails} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-slide-up">
              {/* Left Column: Date/Room Controls & Room Grid */}
              <div className="lg:col-span-8 space-y-5">
                {/* Date, Room Count & Guest pickers */}
                <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-sm grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-stone-600 mb-1">
                      Check-In Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-stone-600 mb-1">
                      Check-Out Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-stone-600 mb-1">
                      Rooms (Max {currentRoom.totalRooms}) *
                    </label>
                    <select
                      value={roomCount}
                      onChange={(e) => setRoomCount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                    >
                      {Array.from({ length: currentRoom.totalRooms }, (_, idx) => idx + 1).map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Room' : 'Rooms'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-stone-600 mb-1">
                      Guests *
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults (with extra bed)</option>
                      <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                    </select>
                  </div>
                </div>

                {/* Room Cards Selector (2x2 clean grid) */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="text-[11px] uppercase tracking-wider font-semibold text-stone-700">
                      Select Room Category
                    </label>
                    <span className="text-[11px] text-stone-500">
                      Click any room to select or adjust quantity
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {rooms.map((room) => {
                      const isSelected = room.id === selectedRoomId;
                      const cardRoomCount = isSelected ? roomCount : 1;
                      return (
                        <div
                          key={room.id}
                          onClick={() => handleSelectRoom(room)}
                          className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between bg-white ${isSelected
                            ? 'border-[#123326] ring-1 ring-[#123326]/20 shadow-md'
                            : 'border-stone-200/90 hover:border-stone-300 shadow-sm'
                            }`}
                        >
                          <div>
                            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-stone-100 mb-3 relative">
                              <img src={room.image} alt={room.name} className="w-full h-full object-cover object-center" />
                              <span className="absolute top-2 left-2 bg-[#123326]/90 text-white text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full">
                                {room.category}
                              </span>
                              <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                                {room.totalRooms} Rooms Available
                              </span>
                            </div>

                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-serif text-base text-stone-900 leading-snug">
                                {room.name}
                              </h4>
                              {isSelected && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#123326] bg-[#123326]/10 px-2 py-0.5 rounded-full shrink-0">
                                  <Check className="w-3 h-3" />
                                  Selected
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] text-stone-500 leading-relaxed mb-2.5 line-clamp-2">
                              {room.tagline}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-600">
                              <span className="inline-flex items-center gap-1">
                                <BedDouble className="w-3 h-3 text-[#123326]" />
                                {room.bed}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Maximize2 className="w-3 h-3 text-[#123326]" />
                                {room.size}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Users className="w-3 h-3 text-[#123326]" />
                                {room.occupancy}
                              </span>
                            </div>
                          </div>

                          <div
                            className="pt-2.5 mt-3 border-t border-stone-100 flex items-center justify-between gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div>
                              <span className="font-semibold text-stone-900 text-sm">
                                ₹{room.price.toLocaleString()}
                              </span>
                              <span className="text-[10px] text-stone-500 ml-1">+ GST / night</span>
                            </div>

                            <select
                              aria-label={`Number of ${room.name}`}
                              value={cardRoomCount}
                              onChange={(e) => {
                                setSelectedRoomId(room.id);
                                setRoomCount(Number(e.target.value));
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] border border-stone-200 text-stone-800 text-[11px] font-medium focus:outline-none focus:border-[#123326]"
                            >
                              {Array.from({ length: room.totalRooms }, (_, idx) => idx + 1).map((num) => (
                                <option key={num} value={num}>
                                  {num} {num === 1 ? 'Room' : 'Rooms'}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Reservation Summary */}
              <div className="lg:col-span-4 lg:sticky lg:top-0">
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/90 shadow-sm space-y-4">
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-stone-100">
                    <img
                      key={currentRoom.id}
                      src={currentRoom.image}
                      alt={currentRoom.name}
                      className="w-full h-full object-cover object-center animate-fade-in"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                      Reservation Summary
                    </span>
                    <h4 className="font-serif text-xl text-stone-900 leading-snug">
                      {currentRoom.name}
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-1">
                      {roomCount} {roomCount === 1 ? 'Room' : 'Rooms'} • {nights} {nights === 1 ? 'Night' : 'Nights'} • {guests} {guests === '1' ? 'Guest' : 'Guests'}
                    </p>
                  </div>

                  <div className="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Check-In:</span>
                      <span className="font-medium text-stone-900">{checkIn}</span>
                    </div>
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Check-Out:</span>
                      <span className="font-medium text-stone-900">{checkOut}</span>
                    </div>
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Rate per night:</span>
                      <span className="font-medium text-stone-900">₹{currentRoom.price.toLocaleString()} + GST</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs pt-1">
                    <div className="flex items-center justify-between text-stone-600">
                      <span>
                        Room Charge ({roomCount} × {nights}n):
                      </span>
                      <span className="font-medium text-stone-900">₹{baseTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-[#123326] font-medium">
                      <span>10% Direct Discount:</span>
                      <span>- ₹{directDiscount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Estimated Taxes (12% GST):</span>
                      <span>₹{gst.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-stone-200 font-semibold text-stone-900 text-sm">
                      <span>Estimated Total:</span>
                      <span key={grandTotal} className="font-serif text-2xl text-[#123326] animate-fade-in">
                        ₹{grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-gold-sheen w-full py-3.5 px-6 rounded-full bg-[#123326] hover:bg-[#1b4a38] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Continue to Guest Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10px] text-center text-stone-400">
                    No prepayment required now • Pay at check-in
                  </p>
                </div>
              </div>
            </form>
          )}

          {/* STEP 2: GUEST INFO */}
          {step === 2 && (
            <form key="step-2" onSubmit={handleConfirmBooking} className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-5 animate-fade-slide-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                    Primary Guest Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestInfo.name}
                    onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={guestInfo.phone}
                    onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                    placeholder="+91 99031 80800"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={guestInfo.email}
                  onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                  Special Requests / Arrival Time
                </label>
                <textarea
                  rows={3}
                  value={guestInfo.specialRequest}
                  onChange={(e) => setGuestInfo({ ...guestInfo, specialRequest: e.target.value })}
                  placeholder="Estimated time of arrival, dietary preferences, or celebration occasion..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326] resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-[#123326] hover:bg-[#1b4a38] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>Confirm Reservation Request</span>
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: CONFIRMATION */}
          {step === 3 && (
            <div key="step-3" className="max-w-2xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 shadow-sm text-center space-y-6 animate-fade-slide-up">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#123326]/10 text-[#123326] flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                  Reference: {bookingRef}
                </span>
                <h4 className="font-serif text-3xl text-stone-900 font-normal mb-2">
                  Thank You, {guestInfo.name}
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                  Your reservation request for <strong>{roomCount} × {currentRoom.name}</strong> from <strong>{checkIn}</strong> to <strong>{checkOut}</strong> has been logged with our Front Office concierge.
                </p>
              </div>

              <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-stone-200 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Room:</span>
                  <span className="font-medium text-stone-900">{currentRoom.name} ({roomCount} {roomCount === 1 ? 'Room' : 'Rooms'})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Duration:</span>
                  <span className="font-medium text-stone-900">{nights} Night{nights > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Estimated Total:</span>
                  <span className="font-medium text-[#123326]">₹{grandTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Payment:</span>
                  <span className="text-stone-900">Pay At Check-In (Card / UPI / Cash)</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-[#1E7E34] hover:bg-[#18682b] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Confirmation via WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-700 bg-stone-100 hover:bg-stone-200"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
