import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Plane, Train, Building2, Send, Check, Sparkles, ArrowRight } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

export default function LocationContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Suite Reservation',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
  };

  const transitDistances = [
    { destination: 'Netaji Subhash Chandra Bose Airport (CCU)', duration: '30-35 mins', icon: Plane },
    { destination: 'Howrah & Sealdah Railway Terminals', duration: '20-25 mins', icon: Train },
    { destination: 'Salt Lake Sector V & New Town IT Hub', duration: '15-20 mins', icon: Building2 },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FBF9F5] text-[#191C21] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123326]/5 text-[#123326] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#123326]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C58F58]" />
              <span>07 / Location & Inquiries</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#191C21] tracking-tight leading-[1.15]">
              Seamless Arrival. <br className="hidden sm:inline" />
              <span className="italic font-light text-[#123326]">Direct Concierge.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555C68] font-light max-w-md leading-relaxed">
            Ideally positioned in Kolkata with fast access to international airport terminals, key railway junctions, and commercial business districts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Address, Transit Distances & Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
                Property Address
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-2">
                Hotel Park Eastern
              </h3>
              <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed mb-6">
                {hotelInfo.address}
              </p>

              {/* Transit Distances */}
              <div className="space-y-3 pt-4 border-t border-stone-100 mb-6">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#123326] block">
                  Transit Times
                </span>
                {transitDistances.map((d, idx) => {
                  const Icon = d.icon;
                  return (
                    <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-stone-100 last:border-0">
                      <div className="flex items-center gap-2.5 text-stone-600">
                        <Icon className="w-4 h-4 text-[#123326]" />
                        <span>{d.destination}</span>
                      </div>
                      <span className="text-stone-900 font-semibold">{d.duration}</span>
                    </div>
                  );
                })}
              </div>

              {/* Direct Telephone & Email */}
              <div className="space-y-3 pt-4 border-t border-stone-100 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">24/7 Front Desk:</span>
                  <a href={`tel:${hotelInfo.phone.replace(/\s+/g, '')}`} className="text-stone-900 font-semibold hover:text-[#123326]">
                    {hotelInfo.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Official Email:</span>
                  <a href={`mailto:${hotelInfo.email}`} className="text-stone-900 font-semibold hover:text-[#123326]">
                    {hotelInfo.email}
                  </a>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-stone-500">Standard Check-In / Out:</span>
                  <span className="text-stone-900 font-medium">{hotelInfo.checkIn} / {hotelInfo.checkOut}</span>
                </div>
              </div>

              {/* WhatsApp Quick Action */}
              <div className="pt-6">
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Hotel%20Park%20Eastern,%20I%20would%20like%20to%20inquire%20about%20a%20reservation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#1E7E34] hover:bg-[#18682b] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58] block mb-1">
              Direct Inquiries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#191C21] font-normal mb-2">
              Send a Direct Concierge Message
            </h3>
            <p className="text-xs sm:text-sm text-[#555C68] font-light mb-8">
              We respond promptly to room reservations, event bookings, and special requests.
            </p>

            {isSent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#123326]/10 text-[#123326] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-2xl text-stone-900 font-normal">
                  Thank You, {formData.name || 'Valued Guest'}
                </h4>
                <p className="text-xs sm:text-sm text-[#555C68] max-w-md mx-auto">
                  Your inquiry regarding <strong>{formData.inquiryType}</strong> has been received by our Front Office team. We will contact you shortly.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="mt-4 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#123326] border border-stone-300 hover:border-[#123326]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                {/* Inquiry Type Selector Pills */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-2">
                    Inquiry Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Suite Reservation', 'Park Sky Lounge Table', 'Private Banquet / Event', 'Corporate Stay'].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setFormData({ ...formData, inquiryType: type })}
                        className={`px-3.5 py-2 rounded-full text-xs transition-all ${
                          formData.inquiryType === type
                            ? 'bg-[#123326] text-white shadow-sm'
                            : 'bg-stone-100 text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sen"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 99031 80800"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326] transition-colors"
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1.5">
                    Your Message / Specific Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Dates of stay, guest count, dietary preferences, or celebration requirements..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-800 text-xs focus:outline-none focus:border-[#123326] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#123326] hover:bg-[#1b4a38] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Concierge Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
