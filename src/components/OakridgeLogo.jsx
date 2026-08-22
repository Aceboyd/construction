import React from 'react';

const OakridgeLogo = ({ 
  variant = 'dark', // 'dark' (white text) or 'light' (dark text)
  size = 'md', // 'sm', 'md', 'lg', 'xl'
  showText = true,
  className = '' 
}) => {
  // Dimensions based on size
  const sizeMap = {
    sm: { icon: 'w-8 h-8', textTitle: 'text-base', textSub: 'text-[9px]', spacing: 'space-x-2.5' },
    md: { icon: 'w-11 h-11', textTitle: 'text-xl', textSub: 'text-[10.5px]', spacing: 'space-x-3.5' },
    lg: { icon: 'w-14 h-14', textTitle: 'text-2xl', textSub: 'text-xs', spacing: 'space-x-4' },
    xl: { icon: 'w-20 h-20', textTitle: 'text-4xl', textSub: 'text-sm', spacing: 'space-x-5' },
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center ${currentSize.spacing} group cursor-pointer ${className}`}>
      {/* Icon Emblem Container */}
      <div className={`relative ${currentSize.icon} flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
        {/* Glow effect on hover */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-600 rounded-xl blur-md opacity-30 group-hover:opacity-70 transition duration-500" />
        
        {/* Unique Vector SVG Emblem */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Outer Hexagon / Shield Gradient */}
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>

            {/* Oak & Pillar Left Gradient (Emerald) */}
            <linearGradient id="emeraldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>

            {/* Oak & Pillar Right Gradient (Sapphire Blue) */}
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>

            {/* Golden Keystone Accent */}
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FCD34D" />
            </linearGradient>

            {/* Metallic Border Gradient */}
            <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Background Base Shield - Hexagonal Geometric Frame */}
          <path
            d="M50 5 L88 25 L88 75 L50 95 L12 75 L12 25 Z"
            fill="url(#shieldGrad)"
            stroke="url(#borderGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Infrastructure Foundation Beam (Base) */}
          <path
            d="M26 73 H74 L68 67 H32 Z"
            fill="url(#goldGrad)"
            opacity="0.9"
          />

          {/* Left Arch & Leaf Vein Element (Oak / Structure) */}
          <path
            d="M50 20 C35 20 25 35 25 54 C25 65 30 70 34 70 C40 70 44 58 48 45 L50 20 Z"
            fill="url(#emeraldGrad)"
          />

          {/* Right Arch & Leaf Vein Element (Oak / Structure) */}
          <path
            d="M50 20 C65 20 75 35 75 54 C75 65 70 70 66 70 C60 70 56 58 52 45 L50 20 Z"
            fill="url(#blueGrad)"
          />

          {/* Central Pillar & Oak Leaf Core Stem */}
          <path
            d="M50 22 L50 67"
            stroke="url(#goldGrad)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Geometric Truss / Branch Ribs (Infrastructure Bridge & Oak Leaf fusion) */}
          <path
            d="M50 32 L36 44 M50 42 L33 55 M50 52 L36 65"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M50 32 L64 44 M50 42 L67 55 M50 52 L64 65"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Apex Golden Star/Diamond Keystone */}
          <polygon
            points="50,11 54,18 50,22 46,18"
            fill="url(#goldGrad)"
          />
        </svg>
      </div>

      {/* Typography */}
      {showText && (
        <div className="flex flex-col">
          <span 
            className={`font-black tracking-wider uppercase leading-none ${currentSize.textTitle} ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
            style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.08em' }}
          >
            OAKRIDGE
          </span>
          <span 
            className={`font-bold tracking-[0.28em] uppercase leading-tight ${currentSize.textSub} mt-1 ${
              isDark ? 'text-emerald-400' : 'text-emerald-600'
            }`}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            INFRASTRUCTURE
          </span>
        </div>
      )}
    </div>
  );
};

export default OakridgeLogo;
