import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { hotelInfo } from '../data/hotelData';

export default function Navbar({ onOpenBooking, onNavigateHome, activePage = 'home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const handleNavClick = (e, href) => {
    if (activePage !== 'home' && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'DESTINATIONS', href: '#city-guide' },
    { name: 'HOTELS', href: '#overview' },
    { name: 'EXPERIENCES', href: '#experiences' },
    { name: 'OFFERS', href: '#experiences' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled || activePage !== 'home'
          ? 'bg-[#0E1014]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-2.5 sm:py-4'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent border-b border-white/10 py-3 sm:py-5'
      }`}
    >
      <div className="w-full px-3 sm:px-6 xl:px-12 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-4 xl:gap-8 min-w-0 flex-1 lg:flex-initial">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '')}
            aria-label="Park Eastern Hotel, Kolkata Home"
            className="flex items-center min-w-0"
          >
            <BrandLogo size="md" light={true} />
          </a>

          {/* Taj-Style Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-6 text-[11px] font-medium tracking-[0.14em] xl:tracking-[0.16em] uppercase text-white/95">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-[#DFB77C] transition-colors py-1 relative group"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#DFB77C] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* MEMBERSHIPS / DINING */}
            <a
              href="#dining"
              onClick={(e) => handleNavClick(e, '#dining')}
              className="hover:text-[#DFB77C] transition-colors py-1 flex items-center gap-1"
            >
              <span>DINING</span>
            </a>

            {/* MORE ▾ Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onMouseEnter={() => setMoreDropdownOpen(true)}
                className="flex items-center gap-1 hover:text-[#DFB77C] transition-colors uppercase tracking-[0.16em]"
              >
                <span>MORE</span>
                <ChevronDown className="w-3 h-3 text-[#DFB77C]" />
              </button>

              {moreDropdownOpen && (
                <div
                  onMouseLeave={() => setMoreDropdownOpen(false)}
                  className="absolute top-full left-0 mt-3 w-52 bg-[#12141A] border border-white/10 shadow-2xl py-2 rounded-none text-left z-50 text-[11px] tracking-[0.14em]"
                >
                  <a
                    href="#accommodations"
                    onClick={(e) => {
                      setMoreDropdownOpen(false);
                      handleNavClick(e, '#accommodations');
                    }}
                    className="block px-4 py-2.5 text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    SUITES & ROOMS
                  </a>
                  <a
                    href="#hospitality"
                    onClick={(e) => {
                      setMoreDropdownOpen(false);
                      handleNavClick(e, '#hospitality');
                    }}
                    className="block px-4 py-2.5 text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    HOSPITALITY & STAFF
                  </a>
                  <a
                    href="#facilities"
                    onClick={(e) => {
                      setMoreDropdownOpen(false);
                      handleNavClick(e, '#facilities');
                    }}
                    className="block px-4 py-2.5 text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    BANQUET & EVENTS
                  </a>
                  <a
                    href="#photography"
                    onClick={(e) => {
                      setMoreDropdownOpen(false);
                      handleNavClick(e, '#photography');
                    }}
                    className="block px-4 py-2.5 text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    PHOTO GALLERY (49)
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      setMoreDropdownOpen(false);
                      handleNavClick(e, '#contact');
                    }}
                    className="block px-4 py-2.5 text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    LOCATION & TRANSIT
                  </a>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right Actions: LOGIN / JOIN & Solid Gold BOOK A STAY Button */}
        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <a
            href={`tel:${hotelInfo.phone.replace(/\s+/g, '')}`}
            className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-white/90 hover:text-[#DFB77C] font-medium transition-colors whitespace-nowrap"
          >
            LOGIN / JOIN
          </a>

          {/* Signature Taj Solid Gold Button */}
          <button
            onClick={() => onOpenBooking()}
            className="btn-gold-sheen bg-[#B38E5D] hover:bg-[#9E7B4D] active:scale-95 text-white text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase px-3 sm:px-6 lg:px-7 py-2 sm:py-2.5 transition-all shadow-md rounded-none whitespace-nowrap"
          >
            BOOK A STAY
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-white hover:text-[#DFB77C] lg:hidden transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E1014] border-t border-white/10 px-6 py-6 space-y-4 text-xs uppercase tracking-[0.18em] text-stone-300">
          <a
            href="#city-guide"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#city-guide');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            DESTINATIONS
          </a>
          <a
            href="#overview"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#overview');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            HOTELS
          </a>
          <a
            href="#experiences"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#experiences');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            EXPERIENCES
          </a>
          <a
            href="#accommodations"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#accommodations');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            SUITES & ROOMS
          </a>
          <a
            href="#dining"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#dining');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            DINING & SKY LOUNGE
          </a>
          <a
            href="#photography"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#photography');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors border-b border-white/5"
          >
            GALLERY
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#contact');
            }}
            className="block py-2 hover:text-[#DFB77C] transition-colors"
          >
            CONTACT
          </a>

          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-[#B38E5D] text-white py-3.5 text-center font-semibold tracking-[0.22em] uppercase rounded-none"
            >
              BOOK A STAY
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
