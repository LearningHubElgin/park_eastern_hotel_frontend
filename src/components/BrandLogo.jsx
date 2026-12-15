import React from 'react';

export default function BrandLogo({ size = "md", light = false }) {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  const archClass = isSm ? 'w-5 h-7' : isLg ? 'w-9 h-11' : 'w-5 h-7 sm:w-7 sm:h-9';
  const titleClass = isSm ? 'text-sm' : isLg ? 'text-xl sm:text-2xl' : 'text-[13px] sm:text-lg';
  const sublineClass = isSm ? 'text-[8px]' : isLg ? 'text-[10px]' : 'text-[7.5px] sm:text-[9.5px]';
  const textTitleColor = light ? 'text-white' : 'text-[#111317]';
  const sublineColor = light ? 'text-[#DFB77C]/90' : 'text-stone-600';

  return (
    <div className="flex items-center gap-2 sm:gap-2.5 select-none group min-w-0">
      {/* Sleek Golden Arch Portal */}
      <div className={`relative flex-shrink-0 ${archClass} transition-transform duration-300 group-hover:scale-105`}>
        <svg viewBox="0 0 100 120" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="modernGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFB77C" />
              <stop offset="50%" stopColor="#C59B63" />
              <stop offset="100%" stopColor="#9C7440" />
            </linearGradient>
          </defs>
          <path d="M 12 110 L 12 50 C 12 25 30 8 50 8 C 70 8 88 25 88 50 L 88 110" 
                stroke="url(#modernGold)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 28 110 L 28 50 C 28 35 38 23 50 23 C 62 23 72 35 72 50 L 72 110" 
                stroke="url(#modernGold)" strokeWidth="5" strokeLinecap="round" />
          <path d="M 44 110 L 44 50 C 44 44 47 38 50 38 C 53 38 56 44 56 50 L 56 110" 
                stroke="url(#modernGold)" strokeWidth="4" strokeLinecap="round" />
          <line x1="8" y1="110" x2="92" y2="110" stroke="url(#modernGold)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-col min-w-0">
        <span className={`font-serif italic font-normal ${textTitleColor} ${titleClass} leading-tight tracking-tight sm:whitespace-nowrap transition-colors`}>
          Park Eastern Hotel, Kolkata
        </span>
        <span className={`${sublineClass} ${sublineColor} font-medium tracking-[0.03em] sm:tracking-[0.04em] leading-tight sm:whitespace-nowrap mt-0.5`}>
          A unit of Vanyukt Hospitality Management Private Limited
        </span>
      </div>
    </div>
  );
}
