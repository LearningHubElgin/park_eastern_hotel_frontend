import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperiencesSection from './components/ExperiencesSection';
import HotelIntroduction from './components/HotelIntroduction';
import Accommodations from './components/Accommodations';
import DiningSection from './components/DiningSection';
import CityAttractionsSection from './components/CityAttractionsSection';
import HospitalitySection from './components/HospitalitySection';
import FacilitiesSection from './components/FacilitiesSection';
import PhotographyArchive from './components/PhotographyArchive';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import TableReservationModal from './components/TableReservationModal';
import CancellationPolicyPage from './components/CancellationPolicyPage';
import LegalPolicyPage from './components/LegalPolicyPage';
import RevealOnScroll from './components/RevealOnScroll';
import { MessageSquare } from 'lucide-react';
import { hotelInfo } from './data/hotelData';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialData, setBookingInitialData] = useState({});
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [tableInitialVenue, setTableInitialVenue] = useState('Park Sky Lounge');
  const getPageFromHash = (hash) => {
    if (hash === '#cancellation-policy') return 'cancellation-policy';
    if (hash === '#privacy-policy') return 'privacy-policy';
    if (hash === '#terms-and-conditions') return 'terms-conditions';
    return 'home';
  };

  const [activePage, setActivePage] = useState(() =>
    getPageFromHash(window.location.hash)
  );

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const nextPage = getPageFromHash(window.location.hash);
      setActivePage(nextPage);
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncRouteFromLocation);
    window.addEventListener('popstate', syncRouteFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation);
      window.removeEventListener('popstate', syncRouteFromLocation);
    };
  }, []);

  const openPolicyPage = (page, hash) => {
    setActivePage(page);
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCancellationPolicy = () => openPolicyPage('cancellation-policy', '#cancellation-policy');
  const handleOpenPrivacyPolicy = () => openPolicyPage('privacy-policy', '#privacy-policy');
  const handleOpenTermsConditions = () => openPolicyPage('terms-conditions', '#terms-and-conditions');

  const handleNavigateHome = (targetHash = '') => {
    setActivePage('home');
    if (targetHash) {
      window.history.pushState(null, '', targetHash);
      setTimeout(() => {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.history.pushState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (initialData = {}) => {
    setBookingInitialData(initialData);
    setBookingModalOpen(true);
  };

  const handleOpenTableReservation = (venue = 'Park Sky Lounge') => {
    setTableInitialVenue(venue);
    setTableModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1F26] font-sans selection:bg-[#1B3B30] selection:text-white">
      {/* 1. Clean, Elegant Header */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onNavigateHome={handleNavigateHome}
        activePage={activePage}
      />

      {activePage === 'cancellation-policy' ? (
        <main>
          <CancellationPolicyPage
            onBackHome={() => handleNavigateHome('')}
            onOpenBooking={handleOpenBooking}
            onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
            onOpenTermsConditions={handleOpenTermsConditions}
          />
        </main>
      ) : activePage === 'privacy-policy' || activePage === 'terms-conditions' ? (
        <main>
          <LegalPolicyPage
            type={activePage === 'privacy-policy' ? 'privacy' : 'terms'}
            onBackHome={() => handleNavigateHome('')}
            onOpenBooking={handleOpenBooking}
            onOpenCancellationPolicy={handleOpenCancellationPolicy}
            onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
            onOpenTermsConditions={handleOpenTermsConditions}
          />
        </main>
      ) : (
        <main>
          {/* 2. Hero: Natural Daylight Exterior & Integrated Booking Strip */}
          <Hero onOpenBooking={handleOpenBooking} />

          {/* 3. Signature Visitor Attractions & Experiences (The Wow Factor) */}
          <RevealOnScroll>
            <ExperiencesSection
              onOpenBooking={handleOpenBooking}
              onOpenTableReservation={handleOpenTableReservation}
            />
          </RevealOnScroll>

          {/* 4. Welcome Experience: Architecture & First Impressions */}
          <RevealOnScroll>
            <HotelIntroduction onOpenBooking={handleOpenBooking} />
          </RevealOnScroll>

          {/* 5. Accommodations: Authentic Suites & Rooms */}
          <RevealOnScroll>
            <Accommodations onOpenBooking={handleOpenBooking} />
          </RevealOnScroll>

          {/* 6. Dining: Park Sky Lounge (Rooftop) & The Wave (Ground Floor) */}
          <RevealOnScroll>
            <DiningSection onOpenTableReservation={handleOpenTableReservation} />
          </RevealOnScroll>

          {/* 7. Gateway to Kolkata: Iconic City Attractions Guide */}
          <RevealOnScroll>
            <CityAttractionsSection />
          </RevealOnScroll>

          {/* 8. Hospitality: Front Office Concierge, Aarti Greeting & Room Staff */}
          <RevealOnScroll>
            <HospitalitySection />
          </RevealOnScroll>

          {/* 9. Facilities: Private Banquets, Live Rooftop Music & Atrium */}
          <RevealOnScroll>
            <FacilitiesSection onOpenTableReservation={handleOpenTableReservation} />
          </RevealOnScroll>

          {/* 10. Photographic Collection: Full 49-Photo Categorized Masonry */}
          <RevealOnScroll>
            <PhotographyArchive />
          </RevealOnScroll>

          {/* 11. Location & Concierge Inquiries */}
          <RevealOnScroll>
            <LocationContact />
          </RevealOnScroll>
        </main>
      )}

      {/* 12. Warm, Elegant Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenTableReservation={() => handleOpenTableReservation()}
        onOpenCancellationPolicy={handleOpenCancellationPolicy}
        onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
        onOpenTermsConditions={handleOpenTermsConditions}
        onNavigateHome={handleNavigateHome}
      />

      {/* Signature Taj Floating Gold Chat / Concierge Button */}
      <a
        href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Hotel%20Park%20Eastern,%20I%20would%20like%20to%20inquire%20about%20a%20stay.`}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-soft-pulse fixed bottom-6 right-6 z-40 w-12 h-12 bg-[#B38E5D] hover:bg-[#9E7B4D] text-white rounded-full shadow-[0_10px_30px_rgba(179,142,93,0.45)] hover:scale-110 transition-all flex items-center justify-center border-2 border-white/30 group"
        title="Chat with Hotel Concierge on WhatsApp"
        aria-label="WhatsApp Concierge"
      >
        <MessageSquare className="w-5 h-5 fill-white" />
        <span className="sr-only">Concierge Chat</span>
      </a>

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialData={bookingInitialData}
      />

      {/* Interactive Table Reservation Modal */}
      <TableReservationModal
        isOpen={tableModalOpen}
        onClose={() => setTableModalOpen(false)}
        initialVenue={tableInitialVenue}
      />
    </div>
  );
}
