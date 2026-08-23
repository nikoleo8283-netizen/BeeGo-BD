import React from 'react';

interface BeegoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'emblem' | 'full' | 'badge-only' | 'image';
  showText?: boolean;
}

export const BeegoLogo: React.FC<BeegoLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  showText = true,
}) => {
  // Dimensions based on size
  const dimensions = {
    sm: { height: 32, imgSize: 32, textSize: 'text-lg', subSize: 'text-[8px]' },
    md: { height: 42, imgSize: 42, textSize: 'text-2xl', subSize: 'text-[9px]' },
    lg: { height: 56, imgSize: 56, textSize: 'text-3xl', subSize: 'text-[10px]' },
    xl: { height: 72, imgSize: 72, textSize: 'text-4xl', subSize: 'text-xs' },
  }[size];

  // If pure image variant is requested
  if (variant === 'image') {
    return (
      <div className={`relative inline-flex items-center group ${className}`}>
        <img
          src="/src/assets/images/beego_logo_emblem_1787448822157.jpg"
          alt="Beego Electric Mobility Logo"
          referrerPolicy="no-referrer"
          className="rounded-2xl object-contain shadow-lg border border-[#FFD100]/30 transition-transform duration-300 group-hover:scale-105"
          style={{ height: dimensions.height, width: 'auto' }}
        />
      </div>
    );
  }

  // Vector Stitched Badge Logo (faithfully recreating the user's emblem)
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* The Contoured Beego Emblem Badge */}
      <div
        className="relative group transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
        style={{ height: dimensions.height }}
      >
        <svg
          viewBox="0 0 240 120"
          className="h-full w-auto drop-shadow-[0_4px_12px_rgba(255,209,0,0.25)] transition-all duration-300 group-hover:drop-shadow-[0_6px_16px_rgba(255,209,0,0.45)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Definitions for Gradients & Textures */}
          <defs>
            {/* Outer Badge Yellow Gradient */}
            <linearGradient id="badgeYellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE033" />
              <stop offset="50%" stopColor="#FFD100" />
              <stop offset="100%" stopColor="#E5B800" />
            </linearGradient>

            {/* Inner Recessed Base Gradient */}
            <linearGradient id="badgeInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5C700" />
              <stop offset="100%" stopColor="#D9A700" />
            </linearGradient>

            {/* 3D Black Embossed Letters Gradient */}
            <linearGradient id="letterBlackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2A2A2E" />
              <stop offset="40%" stopColor="#141416" />
              <stop offset="100%" stopColor="#0B0B0C" />
            </linearGradient>

            {/* Subtle Drop Shadow */}
            <filter id="badgeShadow" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.5" />
            </filter>
            <filter id="letterShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* 1. OUTER CONTOURED PATCH BASE (Hugs Beego shape) */}
          <path
            d="M 52 14 
               C 85 14, 98 42, 114 42 
               C 124 42, 134 32, 148 26 
               C 168 18, 204 18, 222 36 
               C 238 52, 238 78, 222 94 
               C 204 112, 168 112, 146 100 
               C 134 94, 122 84, 110 84 
               C 96 84, 88 106, 60 110 
               C 28 114, 10 94, 10 66 
               C 10 38, 28 14, 52 14 Z"
            fill="url(#badgeYellowGrad)"
            stroke="#C49200"
            strokeWidth="2.5"
            filter="url(#badgeShadow)"
          />

          {/* 2. PERIMETER STITCHING (Dotted/Dashed Line around border) */}
          <path
            d="M 52 18 
               C 83 18, 96 44, 112 44 
               C 122 44, 132 35, 146 29 
               C 165 21, 200 21, 217 38 
               C 232 53, 232 76, 217 91 
               C 200 108, 165 108, 144 96 
               C 132 90, 120 81, 108 81 
               C 94 81, 86 102, 58 106 
               C 30 110, 14 91, 14 65 
               C 14 39, 30 18, 52 18 Z"
            fill="url(#badgeInnerGrad)"
            stroke="#8A6700"
            strokeWidth="1.6"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />

          {/* 3. INNER EMBOSSED LETTERING & BEE-STRIPE 'B' */}
          <g filter="url(#letterShadow)">
            {/* The 'B' Letter Outer Stroke */}
            <path
              d="M 64 28 
                 C 54 28, 44 33, 38 41 
                 C 32 50, 24 64, 25 78 
                 C 26 92, 38 100, 52 98 
                 C 66 96, 75 84, 78 72 
                 C 81 58, 76 46, 68 38 
                 C 74 34, 78 30, 72 26 
                 C 66 22, 60 26, 56 30 
                 C 50 35, 46 45, 45 56 
                 C 44 68, 48 80, 54 84 
                 C 58 87, 66 84, 68 76 
                 C 71 67, 68 56, 60 50 
                 C 54 45, 48 48, 46 54 
                 Z"
              fill="url(#letterBlackGrad)"
              stroke="#111113"
              strokeWidth="1.5"
            />

            {/* BEE ABDOMEN STRIPES INSIDE LOWER 'B' LOOP */}
            {/* White stripe 1 */}
            <path
              d="M 45 68 C 50 67, 56 68, 62 70 C 60 74, 55 76, 50 75 C 47 74, 45 71, 45 68 Z"
              fill="#FFFFFF"
              stroke="#D4D4D8"
              strokeWidth="0.8"
            />
            {/* Yellow stripe 2 */}
            <path
              d="M 47 76 C 52 75, 57 76, 61 78 C 59 82, 54 84, 50 83 C 48 82, 47 79, 47 76 Z"
              fill="#FFD100"
              stroke="#B39200"
              strokeWidth="0.8"
            />
            {/* White stripe 3 */}
            <path
              d="M 49 84 C 52 83, 56 84, 59 86 C 57 89, 53 91, 50 90 C 49 89, 49 86, 49 84 Z"
              fill="#FFFFFF"
              stroke="#D4D4D8"
              strokeWidth="0.8"
            />

            {/* The cursive connected 'ee' */}
            {/* First 'e' */}
            <path
              d="M 85 64 
                 C 85 54, 94 48, 102 48 
                 C 111 48, 117 55, 115 65 
                 C 104 66, 90 66, 88 74 
                 C 87 79, 91 84, 97 84 
                 C 103 84, 108 79, 111 74 
                 L 117 77 
                 C 113 86, 105 91, 95 91 
                 C 85 91, 78 83, 78 72 
                 C 78 61, 85 54, 92 50 
                 Z 
                 M 92 60 
                 C 98 60, 105 59, 106 55 
                 C 105 52, 100 50, 96 50 
                 C 92 50, 89 54, 88 60 Z"
              fill="url(#letterBlackGrad)"
            />

            {/* Second 'e' */}
            <path
              d="M 120 64 
                 C 120 54, 129 48, 137 48 
                 C 146 48, 152 55, 150 65 
                 C 139 66, 125 66, 123 74 
                 C 122 79, 126 84, 132 84 
                 C 138 84, 143 79, 146 74 
                 L 152 77 
                 C 148 86, 140 91, 130 91 
                 C 120 91, 113 83, 113 72 
                 C 113 61, 120 54, 127 50 
                 Z 
                 M 127 60 
                 C 133 60, 140 59, 141 55 
                 C 140 52, 135 50, 131 50 
                 C 127 50, 124 54, 123 60 Z"
              fill="url(#letterBlackGrad)"
            />

            {/* The cursive 'g' */}
            <path
              d="M 172 50 
                 L 172 56 
                 C 168 51, 162 48, 155 48 
                 C 144 48, 137 57, 137 68 
                 C 137 80, 145 88, 156 88 
                 C 162 88, 168 85, 172 80 
                 L 172 85 
                 C 172 96, 165 102, 154 102 
                 C 146 102, 141 98, 139 93 
                 L 133 97 
                 C 137 105, 145 110, 155 110 
                 C 172 110, 180 99, 180 84 
                 L 180 50 
                 Z 
                 M 158 56 
                 C 165 56, 171 61, 171 68 
                 C 171 76, 165 81, 158 81 
                 C 151 81, 145 76, 145 68 
                 C 145 61, 151 56, 158 56 Z"
              fill="url(#letterBlackGrad)"
            />

            {/* The bold circular 'o' with accent insert */}
            <path
              d="M 200 48 
                 C 188 48, 178 58, 178 70 
                 C 178 82, 188 92, 200 92 
                 C 212 92, 222 82, 222 70 
                 C 222 58, 212 48, 200 48 Z 
                 M 200 56 
                 C 207 56, 213 62, 213 70 
                 C 213 78, 207 84, 200 84 
                 C 193 84, 187 78, 187 70 
                 C 187 62, 193 56, 200 56 Z"
              fill="url(#letterBlackGrad)"
            />

            {/* Yellow Chevron/Stinger Accent inside 'o' */}
            <path
              d="M 197 66 L 206 70 L 197 74 Z"
              fill="#FFD100"
              stroke="#B39200"
              strokeWidth="0.8"
            />
          </g>
        </svg>
      </div>

      {/* Typography Label */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black tracking-wider text-white font-display uppercase ${dimensions.textSize}`}
            >
              BEEGO
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD100] shadow-[0_0_8px_#FFD100]" />
          </div>
          <span
            className={`font-extrabold text-zinc-400 tracking-widest uppercase mt-0.5 ${dimensions.subSize}`}
          >
            Electric Performance
          </span>
        </div>
      )}
    </div>
  );
};
