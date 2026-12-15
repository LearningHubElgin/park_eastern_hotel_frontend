import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck, ArrowRight, FileText } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { hotelInfo } from '../data/hotelData';

export default function Footer({
  onOpenBooking,
  onOpenTableReservation,
  onOpenCancellationPolicy,
  onOpenPrivacyPolicy,
  onOpenTermsConditions,
  onNavigateHome,
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionLink = (e, href) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <footer className="bg-[#123326] text-stone-300 text-xs pt-20 pb-12 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="brightness-0 invert opacity-95">
              <BrandLogo size="lg" />
            </div>
            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm pt-2">
              A boutique luxury hotel in Kolkata celebrating contemporary architectural distinction, rooftop skyline living at Park Sky Lounge, and heartfelt Indian hospitality.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[#C58F58] font-semibold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#C58F58]" />
              <span>Best Direct Booking Rate Guarantee</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs uppercase tracking-wider font-semibold text-white block mb-4">
              Explore The Hotel
            </span>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li>
                <a href="#experiences" onClick={(e) => handleSectionLink(e, '#experiences')} className="hover:text-white transition-colors">Signature Experiences</a>
              </li>
              <li>
                <a href="#accommodations" onClick={(e) => handleSectionLink(e, '#accommodations')} className="hover:text-white transition-colors">Suites &amp; Rooms</a>
              </li>
              <li>
                <a href="#dining" onClick={(e) => handleSectionLink(e, '#dining')} className="hover:text-white transition-colors">Park Sky Lounge &amp; The Wave</a>
              </li>
              <li>
                <a href="#city-guide" onClick={(e) => handleSectionLink(e, '#city-guide')} className="hover:text-white transition-colors">Kolkata City Exploration Guide</a>
              </li>
              <li>
                <a href="#hospitality" onClick={(e) => handleSectionLink(e, '#hospitality')} className="hover:text-white transition-colors">Genuine Hospitality &amp; Team</a>
              </li>
              <li>
                <a href="#facilities" onClick={(e) => handleSectionLink(e, '#facilities')} className="hover:text-white transition-colors">Banquets &amp; Live Music</a>
              </li>
              <li>
                <a href="#photography" onClick={(e) => handleSectionLink(e, '#photography')} className="hover:text-white transition-colors">49-Photo Archive</a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCancellationPolicy}
                  className="text-[#DFB77C] hover:text-white transition-colors font-medium"
                >
                  Cancellation &amp; Refund Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="text-[#DFB77C] hover:text-white transition-colors font-medium"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTermsConditions}
                  className="text-[#DFB77C] hover:text-white transition-colors font-medium"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Reservations */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-white block mb-4">
              Direct Reservation Desk
            </span>
            <div className="bg-white/5 rounded-2xl p-5 space-y-3 text-xs border border-white/10 backdrop-blur-sm">
              <div className="flex items-start gap-2.5 text-stone-300">
                <MapPin className="w-4 h-4 text-[#C58F58] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{hotelInfo.address}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-stone-400">Front Desk:</span>
                <a href={`tel:${hotelInfo.phone.replace(/\s+/g, '')}`} className="font-medium text-white hover:text-[#C58F58]">
                  {hotelInfo.phone}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Email:</span>
                <a href={`mailto:${hotelInfo.email}`} className="font-medium text-white hover:text-[#C58F58]">
                  {hotelInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="flex-1 py-3 rounded-none text-xs font-semibold uppercase tracking-[0.2em] text-white bg-[#B38E5D] hover:bg-[#9E7B4D] transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>BOOK A STAY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTableReservation()}
                className="flex-1 py-3 rounded-none text-xs font-semibold uppercase tracking-[0.2em] text-white border border-white/30 hover:border-white transition-colors"
              >
                BOOK TABLE
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCancellationPolicy}
              className="w-full py-2.5 px-4 rounded-none text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB77C] bg-white/5 hover:bg-white/10 border border-[#C58F58]/40 hover:border-[#DFB77C] transition-colors flex items-center justify-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Cancellation Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenPrivacyPolicy}
                className="py-2.5 px-3 rounded-none text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-200 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#DFB77C] hover:text-[#DFB77C] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={onOpenTermsConditions}
                className="py-2.5 px-3 rounded-none text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-200 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#DFB77C] hover:text-[#DFB77C] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Terms &amp; Conditions</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <p>© {new Date().getFullYear()} {hotelInfo.name}. All rights reserved.</p>
            <span className="hidden sm:inline text-white/20">•</span>
            <button
              type="button"
              onClick={onOpenCancellationPolicy}
              className="text-stone-300 hover:text-[#DFB77C] underline underline-offset-4 transition-colors"
            >
              Cancellation Policy
            </button>
            <span className="hidden sm:inline text-white/20">•</span>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="text-stone-300 hover:text-[#DFB77C] underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="hidden sm:inline text-white/20">•</span>
            <button
              type="button"
              onClick={onOpenTermsConditions}
              className="text-stone-300 hover:text-[#DFB77C] underline underline-offset-4 transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-stone-300 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
