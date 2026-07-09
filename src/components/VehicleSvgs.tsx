import React from 'react';
import { TintValues } from '../types';

interface ViewSvgProps {
  bodyColor: string;
  tintValues: TintValues;
  getTintOpacity: (vlt: number) => number;
  setHoveredWindow?: (window: string | null) => void;
}

// Helper SVG Gradients & Definitions
export function SvgDefs({ bodyColor }: { bodyColor: string }) {
  return (
    <defs>
      {/* Dynamic body paint gradient */}
      <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={bodyColor} />
        <stop offset="50%" stopColor={`${bodyColor}ee`} />
        <stop offset="100%" stopColor={`${bodyColor}bb`} />
      </linearGradient>

      {/* Glossy highlight overlays */}
      <linearGradient id="glassGloss" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
        <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
      </linearGradient>

      {/* Wheel rim gradient */}
      <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e4e4e7" />
        <stop offset="50%" stopColor="#52525b" />
        <stop offset="100%" stopColor="#09090b" />
      </linearGradient>

      <linearGradient id="caliperGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>

      <linearGradient id="ledGlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f43f5e" />
        <stop offset="50%" stopColor="#ef4444" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>

      <radialGradient id="xenonLight" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#93c5fd" stopOpacity="1" />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

// -------------------------------------------------------------
// SIDE VIEW COMPONENT
// -------------------------------------------------------------
export function SideViewSvg({ bodyColor, tintValues, getTintOpacity, setHoveredWindow, carType }: ViewSvgProps & { carType: string }) {
  const handler = (name: string | null) => setHoveredWindow && handler && setHoveredWindow(name);

  // 1. SEDAN
  if (carType === 'sedan') {
    return (
      <svg viewBox="0 0 600 240" fill="none" className="w-full h-auto">
        <SvgDefs bodyColor={bodyColor} />
        {/* Background Interior seats */}
        <g opacity={1 - getTintOpacity(tintValues.frontDriver) * 0.9}>
          <rect x="235" y="72" width="22" height="26" rx="8" fill="#111" />
          <path d="M215 106 C215 106, 222 84, 238 82 C254 80, 260 106, 260 106" fill="#111" />
          <circle cx="180" cy="100" r="14" stroke="#222" strokeWidth="4" fill="none" />
        </g>
        <g opacity={1 - getTintOpacity(tintValues.rearDriver) * 0.9}>
          <rect x="345" y="75" width="20" height="24" rx="7" fill="#111" />
          <path d="M325 108 C325 108, 332 87, 348 85 C364 83, 370 108, 370 108" fill="#111" />
        </g>

        {/* Sedan Body */}
        <path
          d="M60 160 C70 155, 95 145, 115 135 C125 130, 135 110, 150 90 C165 72, 205 52, 280 50 C355 48, 435 60, 465 78 C485 90, 500 115, 520 120 C535 125, 555 135, 570 155 C580 170, 582 185, 565 190 C545 195, 490 195, 490 195 C480 180, 450 170, 420 175 C390 180, 380 195, 370 195 L230 195 C220 180, 190 170, 160 175 C130 180, 120 195, 110 195 L45 190 C35 188, 50 165, 60 160 Z"
          fill="url(#bodyGrad)"
          stroke="#1e293b"
          strokeWidth="1.5"
        />

        {/* Headlights & Taillights */}
        <path d="M565 155 C575 160, 578 168, 570 174 L555 164 Z" fill="#ef4444" opacity="0.9" />
        <path d="M50 162 C40 164, 45 174, 55 174 L65 165 Z" fill="#60a5fa" opacity="0.9" />

        {/* Windows Glass */}
        <path
          d="M170 95 L272 95 L272 135 L190 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.frontDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Front Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M278 95 L375 95 L360 135 L278 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M381 97 L418 108 L410 135 L366 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M138 115 L172 94 L185 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.windshield)}
          onMouseEnter={() => handler('Windshield')}
          onMouseLeave={() => handler(null)}
        />

        {/* Gloss / Pillar */}
        <path d="M170 95 L418 108 L410 135 L190 135 Z" fill="url(#glassGloss)" pointerEvents="none" style={{ mixBlendMode: 'screen' }} />
        <line x1="275" y1="92" x2="275" y2="138" stroke="#111" strokeWidth="6" />
        <line x1="378" y1="94" x2="378" y2="138" stroke="#111" strokeWidth="5" />

        <path
          d="M230 49 L320 49 L315 52 L235 52 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.sunroof)}
          onMouseEnter={() => handler('Sunroof')}
          onMouseLeave={() => handler(null)}
        />

        {/* Wheels */}
        <circle cx="160" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
        <circle cx="160" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="160" cy="185" r="14" fill="#09090b" />
        <path d="M160 153 L160 217 M128 185 L192 185" stroke="#222" strokeWidth="2.5" />
        <path d="M148 165 A 24 24 0 0 1 172 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <circle cx="420" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
        <circle cx="420" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="420" cy="185" r="14" fill="#09090b" />
        <path d="M420 153 L420 217 M388 185 L452 185" stroke="#222" strokeWidth="2.5" />
        <path d="M408 165 A 24 24 0 0 1 432 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <rect x="250" y="142" width="16" height="5" rx="2.5" fill="#111" />
        <rect x="345" y="142" width="16" height="5" rx="2.5" fill="#111" />
      </svg>
    );
  }

  // 2. SUV
  if (carType === 'suv') {
    return (
      <svg viewBox="0 0 600 240" fill="none" className="w-full h-auto">
        <SvgDefs bodyColor={bodyColor} />
        {/* Background Interior seats */}
        <g opacity={1 - getTintOpacity(tintValues.frontDriver) * 0.9}>
          <rect x="235" y="62" width="22" height="28" rx="8" fill="#111" />
          <path d="M215 96 C215 96, 222 74, 238 72 C254 70, 260 96, 260 96" fill="#111" />
          <circle cx="180" cy="90" r="14" stroke="#222" strokeWidth="4" fill="none" />
        </g>
        <g opacity={1 - getTintOpacity(tintValues.rearDriver) * 0.9}>
          <rect x="345" y="65" width="20" height="26" rx="7" fill="#111" />
          <path d="M325 98 C325 98, 332 77, 348 75 C364 73, 370 98, 370 98" fill="#111" />
        </g>

        {/* SUV Body */}
        <path
          d="M60 160 C70 155, 95 145, 115 135 C125 130, 135 110, 150 95 C160 85, 180 70, 220 65 C260 60, 440 60, 470 60 C485 60, 495 70, 505 85 C515 100, 520 120, 525 135 C530 145, 545 150, 555 155 C565 160, 570 170, 565 185 C560 195, 490 195, 490 195 C480 180, 450 170, 420 175 C390 180, 380 195, 370 195 L230 195 C220 180, 190 170, 160 175 C130 180, 120 195, 110 195 L45 190 C35 188, 50 165, 60 160 Z"
          fill="url(#bodyGrad)"
          stroke="#1e293b"
          strokeWidth="1.5"
        />

        {/* Headlights & Taillights */}
        <path d="M555 145 C562 148, 565 158, 560 168 L545 158 Z" fill="#ef4444" opacity="0.9" />
        <path d="M50 155 C40 158, 45 168, 55 168 L65 158 Z" fill="#60a5fa" opacity="0.9" />

        {/* Windows Glass SUV */}
        <path
          d="M185 80 L272 80 L272 135 L195 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.frontDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Front Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M278 80 L375 80 L375 135 L278 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M381 80 L465 80 L455 135 L381 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          onMouseEnter={() => handler('Rear Cargo Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M138 110 L172 80 L188 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.windshield)}
          onMouseEnter={() => handler('Windshield')}
          onMouseLeave={() => handler(null)}
        />

        {/* Gloss / Pillars */}
        <path d="M185 80 L465 80 L455 135 L195 135 Z" fill="url(#glassGloss)" pointerEvents="none" style={{ mixBlendMode: 'screen' }} />
        <line x1="275" y1="76" x2="275" y2="138" stroke="#111" strokeWidth="6" />
        <line x1="378" y1="76" x2="378" y2="138" stroke="#111" strokeWidth="6" />

        <path
          d="M240 59 L360 59 L350 62 L250 62 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.sunroof)}
          onMouseEnter={() => handler('Sunroof')}
          onMouseLeave={() => handler(null)}
        />

        {/* Roof Rails */}
        <path d="M260 58 L450 58" stroke="#444" strokeWidth="2.5" strokeLinecap="round" />

        {/* Wheels SUV (Higher Clearance, beefier Tires) */}
        <circle cx="160" cy="185" r="45" fill="#050505" stroke="#111" strokeWidth="2" />
        <circle cx="160" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="160" cy="185" r="14" fill="#09090b" />
        <path d="M160 153 L160 217 M128 185 L192 185" stroke="#222" strokeWidth="2.5" />
        <path d="M148 165 A 24 24 0 0 1 172 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <circle cx="420" cy="185" r="45" fill="#050505" stroke="#111" strokeWidth="2" />
        <circle cx="420" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="420" cy="185" r="14" fill="#09090b" />
        <path d="M420 153 L420 217 M388 185 L452 185" stroke="#222" strokeWidth="2.5" />
        <path d="M408 165 A 24 24 0 0 1 432 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <rect x="250" y="142" width="16" height="5" rx="2.5" fill="#111" />
        <rect x="345" y="142" width="16" height="5" rx="2.5" fill="#111" />
      </svg>
    );
  }

  // 3. TRUCK
  if (carType === 'truck') {
    return (
      <svg viewBox="0 0 600 240" fill="none" className="w-full h-auto">
        <SvgDefs bodyColor={bodyColor} />
        {/* Interior seats */}
        <g opacity={1 - getTintOpacity(tintValues.frontDriver) * 0.9}>
          <rect x="235" y="65" width="22" height="28" rx="8" fill="#111" />
          <path d="M215 99 C215 99, 222 77, 238 75 C254 73, 260 99, 260 99" fill="#111" />
          <circle cx="180" cy="93" r="14" stroke="#222" strokeWidth="4" fill="none" />
        </g>
        <g opacity={1 - getTintOpacity(tintValues.rearDriver) * 0.9}>
          <rect x="325" y="65" width="20" height="26" rx="7" fill="#111" />
        </g>

        {/* Truck Body */}
        <path
          d="M60 160 C70 155, 95 145, 115 135 C125 130, 135 110, 150 95 C160 85, 180 75, 210 70 C240 65, 330 65, 360 65 C370 65, 375 75, 375 85 C375 95, 375 125, 375 135 L560 135 C570 135, 572 145, 570 155 C565 170, 562 185, 555 190 C545 195, 490 195, 490 195 C480 180, 450 170, 420 175 C390 180, 380 195, 370 195 L230 195 C220 180, 190 170, 160 175 C130 180, 120 195, 110 195 L45 190 C35 188, 50 165, 60 160 Z"
          fill="url(#bodyGrad)"
          stroke="#1e293b"
          strokeWidth="1.5"
        />

        {/* Lights */}
        <path d="M560 138 C568 142, 568 152, 560 158 Z" fill="#ef4444" opacity="0.9" />
        <path d="M50 155 C40 158, 45 168, 55 168 L65 158 Z" fill="#60a5fa" opacity="0.9" />

        {/* Windows Glass Truck */}
        <path
          d="M198 82 L268 82 L268 135 L198 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.frontDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Front Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M274 82 L355 82 L355 135 L274 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M142 110 L176 82 L192 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.windshield)}
          onMouseEnter={() => handler('Windshield')}
          onMouseLeave={() => handler(null)}
        />

        {/* Gloss / Pillars */}
        <path d="M198 82 L355 82 L355 135 L198 135 Z" fill="url(#glassGloss)" pointerEvents="none" style={{ mixBlendMode: 'screen' }} />
        <line x1="271" y1="80" x2="271" y2="138" stroke="#111" strokeWidth="6" />
        <line x1="358" y1="80" x2="358" y2="138" stroke="#111" strokeWidth="5" />

        <path
          d="M220 64 L300 64 L295 67 L225 67 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.sunroof)}
          onMouseEnter={() => handler('Sunroof')}
          onMouseLeave={() => handler(null)}
        />

        {/* Heavy Truck Wheels */}
        <circle cx="160" cy="185" r="47" fill="#030303" stroke="#111" strokeWidth="3" />
        <circle cx="160" cy="185" r="30" fill="url(#rimGrad)" />
        <circle cx="160" cy="185" r="14" fill="#09090b" />
        <path d="M160 153 L160 217 M128 185 L192 185" stroke="#222" strokeWidth="2.5" />

        <circle cx="420" cy="185" r="47" fill="#030303" stroke="#111" strokeWidth="3" />
        <circle cx="420" cy="185" r="30" fill="url(#rimGrad)" />
        <circle cx="420" cy="185" r="14" fill="#09090b" />
        <path d="M420 153 L420 217 M388 185 L452 185" stroke="#222" strokeWidth="2.5" />

        <rect x="230" y="142" width="16" height="5" rx="2.5" fill="#111" />
        <rect x="315" y="142" width="16" height="5" rx="2.5" fill="#111" />
      </svg>
    );
  }

  // 4. COUPE
  if (carType === 'coupe') {
    return (
      <svg viewBox="0 0 600 240" fill="none" className="w-full h-auto">
        <SvgDefs bodyColor={bodyColor} />
        {/* Background Interior seats */}
        <g opacity={1 - getTintOpacity(tintValues.frontDriver) * 0.9}>
          <rect x="235" y="72" width="22" height="26" rx="8" fill="#111" />
          <path d="M215 106 C215 106, 222 84, 238 82 C254 80, 260 106, 260 106" fill="#111" />
          <circle cx="180" cy="100" r="14" stroke="#222" strokeWidth="4" fill="none" />
        </g>

        {/* Coupe Body */}
        <path
          d="M60 165 C70 160, 95 150, 115 140 C125 135, 135 115, 150 95 C165 75, 200 55, 260 52 C320 50, 410 58, 440 75 C460 85, 485 115, 510 120 C525 125, 555 135, 570 155 C580 170, 582 185, 565 190 C545 195, 490 195, 490 195 C480 180, 450 170, 420 175 C390 180, 380 195, 370 195 L230 195 C220 180, 190 170, 160 175 C130 180, 120 195, 110 195 L45 190 C35 188, 50 165, 60 165 Z"
          fill="url(#bodyGrad)"
          stroke="#1e293b"
          strokeWidth="1.5"
        />

        {/* Lights */}
        <path d="M565 155 C575 160, 578 168, 570 174 L555 164 Z" fill="#ef4444" opacity="0.9" />
        <path d="M50 165 C40 167, 45 174, 55 174 L65 166 Z" fill="#60a5fa" opacity="0.9" />

        {/* Windows Glass Coupe (Single Long Side Door Window) */}
        <path
          d="M190 95 L315 95 L305 135 L190 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.frontDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Front Side Window (Long)')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M320 95 L395 108 L385 135 L310 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer"
          onMouseEnter={() => handler('Rear Quarter Window')}
          onMouseLeave={() => handler(null)}
        />
        <path
          d="M138 115 L172 94 L185 135 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.windshield)}
          onMouseEnter={() => handler('Windshield')}
          onMouseLeave={() => handler(null)}
        />

        {/* Gloss / Pillars */}
        <path d="M190 95 L395 108 L385 135 L190 135 Z" fill="url(#glassGloss)" pointerEvents="none" style={{ mixBlendMode: 'screen' }} />
        <line x1="312" y1="92" x2="312" y2="138" stroke="#111" strokeWidth="5" />

        <path
          d="M230 51 L310 51 L305 54 L235 54 Z"
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.sunroof)}
          onMouseEnter={() => handler('Sunroof')}
          onMouseLeave={() => handler(null)}
        />

        {/* Wheels Sporty Rim design */}
        <circle cx="160" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
        <circle cx="160" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="160" cy="185" r="14" fill="#09090b" />
        <path d="M160 153 L160 217 M128 185 L192 185 M137 162 L183 208 M137 208 L183 162" stroke="#222" strokeWidth="2.5" />
        <path d="M148 165 A 24 24 0 0 1 172 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <circle cx="420" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
        <circle cx="420" cy="185" r="32" fill="url(#rimGrad)" />
        <circle cx="420" cy="185" r="14" fill="#09090b" />
        <path d="M420 153 L420 217 M388 185 L452 185 M397 162 L443 208 M397 208 L443 162" stroke="#222" strokeWidth="2.5" />
        <path d="M408 165 A 24 24 0 0 1 432 165" stroke="url(#caliperGrad)" strokeWidth="6" fill="none" />

        <rect x="250" y="142" width="18" height="5" rx="2.5" fill="#111" />
      </svg>
    );
  }

  // 5. EV (FUTURISTIC)
  return (
    <svg viewBox="0 0 600 240" fill="none" className="w-full h-auto">
      <SvgDefs bodyColor={bodyColor} />
      {/* Background Interior seats */}
      <g opacity={1 - getTintOpacity(tintValues.frontDriver) * 0.9}>
        <rect x="235" y="75" width="22" height="26" rx="8" fill="#111" />
        <circle cx="180" cy="100" r="14" stroke="#222" strokeWidth="4" fill="none" />
      </g>

      {/* EV Body - Sleek geometric continuous arch */}
      <path
        d="M50 170 C55 160, 85 145, 110 130 C120 120, 140 85, 180 65 C220 45, 290 40, 370 45 C440 50, 495 80, 520 110 C535 120, 560 130, 575 155 C582 170, 582 185, 565 190 C545 195, 490 195, 490 195 C480 180, 450 170, 420 175 C390 180, 380 195, 370 195 L230 195 C220 180, 190 170, 160 175 C130 180, 120 195, 110 195 L45 190 C35 188, 45 175, 50 170 Z"
        fill="url(#bodyGrad)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* Futuristic cyan/blue cyber light stripes */}
      <path d="M50 170 L65 171 L60 175 Z" fill="#22d3ee" opacity="0.9" />
      <path d="M565 155 C575 158, 575 168, 568 174 L558 164 Z" fill="#22d3ee" opacity="0.9" />

      {/* Windows Glass Geometric EV */}
      <path
        d="M200 135 L180 88 L272 88 L272 135 Z"
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.frontDriver)}
        className="transition-all duration-200 cursor-pointer"
        onMouseEnter={() => handler('Front Side Window')}
        onMouseLeave={() => handler(null)}
      />
      <path
        d="M278 88 L380 88 L365 135 L278 135 Z"
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.rearDriver)}
        className="transition-all duration-200 cursor-pointer"
        onMouseEnter={() => handler('Rear Side Window')}
        onMouseLeave={() => handler(null)}
      />
      <path
        d="M385 91 L430 108 L420 135 L372 135 Z"
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.rearDriver)}
        onMouseEnter={() => handler('Rear Side Window')}
        onMouseLeave={() => handler(null)}
      />
      <path
        d="M145 110 L180 88 L195 135 Z"
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.windshield)}
        onMouseEnter={() => handler('Windshield')}
        onMouseLeave={() => handler(null)}
      />

      {/* Gloss / Pillars */}
      <path d="M195 88 L430 108 L420 135 L195 135 Z" fill="url(#glassGloss)" pointerEvents="none" style={{ mixBlendMode: 'screen' }} />
      <line x1="275" y1="86" x2="275" y2="138" stroke="#111" strokeWidth="5" />
      <line x1="382" y1="88" x2="382" y2="138" stroke="#111" strokeWidth="4" />

      <path
        d="M230 45 L340 47 L335 50 L235 48 Z"
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.sunroof)}
        onMouseEnter={() => handler('Sunroof')}
        onMouseLeave={() => handler(null)}
      />

      {/* Turbine Aero Wheels */}
      <circle cx="160" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
      <circle cx="160" cy="185" r="32" fill="#1c1917" />
      <circle cx="160" cy="185" r="14" fill="#22d3ee" fillOpacity="0.2" />
      {/* Dynamic EV fan spokes */}
      <path d="M160 153 L160 217 M128 185 L192 185 M137 162 L183 208" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />

      <circle cx="420" cy="185" r="42" fill="#09090b" stroke="#222" strokeWidth="2" />
      <circle cx="420" cy="185" r="32" fill="#1c1917" />
      <circle cx="420" cy="185" r="14" fill="#22d3ee" fillOpacity="0.2" />
      <path d="M420 153 L420 217 M388 185 L452 185 M397 162 L443 208" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />

      {/* Hidden geometric handles */}
      <line x1="250" y1="140" x2="265" y2="140" stroke="#111" strokeWidth="2.5" />
      <line x1="345" y1="140" x2="360" y2="140" stroke="#111" strokeWidth="2.5" />
    </svg>
  );
}

// -------------------------------------------------------------
// FRONT VIEW COMPONENT
// -------------------------------------------------------------
export function FrontViewSvg({ bodyColor, tintValues, getTintOpacity, setHoveredWindow, carType }: ViewSvgProps & { carType: string }) {
  const handler = (name: string | null) => setHoveredWindow && handler && setHoveredWindow(name);

  // Default layout structure that modulates cabin height, bumpers, and lights based on style
  let bodyHeight = 242;
  let groundShadowRx = 160;
  let headlightY = 178;
  let bodyPath = '';
  let glassPath = '';
  let sunroofPath = '';
  let grillPath = '';

  if (carType === 'suv') {
    // Taller roof SUV profile
    bodyPath = "M100 65 C120 55, 160 50, 200 50 C240 50, 280 55, 300 65 C330 80, 365 110, 375 160 C380 190, 380 230, 375 250 C368 260, 345 264, 335 264 L290 264 C280 252, 270 242, 200 242 C130 242, 120 252, 110 264 L65 264 C55 264, 32 260, 25 250 C20 230, 20 190, 25 160 C35 110, 70 80, 100 65 Z";
    glassPath = "M122 70 C145 60, 255 60, 278 70 L296 142 C260 148, 140 148, 104 142 Z";
    sunroofPath = "M165 51 L235 51 L230 54 L170 54 Z";
    grillPath = "M130 180 C150 175, 250 175, 270 180 L260 220 C240 226, 160 226, 140 220 Z";
  } else if (carType === 'truck') {
    // Wide rugged truck profile
    bodyPath = "M90 65 C110 58, 150 52, 200 52 C250 52, 290 58, 310 65 C340 80, 375 110, 382 160 C388 190, 388 230, 382 258 C375 268, 350 270, 340 270 L300 270 C290 254, 280 244, 200 244 C120 244, 110 254, 100 270 L60 270 C50 270, 25 268, 18 258 C12 230, 12 190, 18 160 C28 110, 60 80, 90 65 Z";
    glassPath = "M115 70 C140 62, 260 62, 285 70 L300 142 C260 148, 140 148, 100 142 Z";
    sunroofPath = "M160 53 L240 53 L235 56 L165 56 Z";
    grillPath = "M110 175 L290 175 L285 224 L115 224 Z";
  } else if (carType === 'coupe') {
    // Low aggressive sports coupe profile
    bodyPath = "M100 90 C120 80, 160 75, 200 75 C240 75, 280 80, 300 90 C330 102, 358 128, 368 174 C372 200, 372 230, 368 244 C363 252, 345 254, 335 254 L290 254 C280 246, 270 238, 200 238 C130 238, 120 246, 110 254 L65 254 C55 254, 37 252, 32 244 C28 230, 28 200, 32 174 C40 128, 70 102, 100 90 Z";
    glassPath = "M126 92 C150 84, 250 84, 274 92 L291 146 C255 152, 145 152, 109 146 Z";
    sunroofPath = "M170 76 L230 76 L226 79 L174 79 Z";
    grillPath = "M145 195 C165 190, 235 190, 255 195 L245 220 C230 224, 170 224, 155 220 Z";
  } else if (carType === 'ev') {
    // Ultra aerodynamic minimalist EV
    bodyPath = "M100 75 C125 65, 165 60, 200 60 C235 60, 275 65, 300 75 C328 90, 358 118, 368 168 C372 195, 372 225, 368 242 C363 250, 345 252, 335 252 L290 252 C280 242, 270 235, 200 235 C130 235, 120 242, 110 252 L65 252 C55 252, 37 250, 32 242 C28 225, 28 195, 32 168 C40 118, 72 90, 100 75 Z";
    glassPath = "M124 77 C150 68, 250 68, 276 77 L292 142 C255 147, 145 147, 108 142 Z";
    sunroofPath = "M170 61 L230 61 L225 64 L175 64 Z";
    grillPath = "M160 205 L240 205 L230 216 L170 216 Z"; // Solid aerodynamic vent slot only
  } else {
    // Default Sedan Front view
    bodyPath = "M100 80 C120 70, 160 65, 200 65 C240 65, 280 70, 300 80 C330 95, 360 120, 370 170 C375 200, 375 230, 370 245 C365 255, 345 258, 335 258 L290 258 C280 250, 270 242, 200 242 C130 242, 120 250, 110 258 L65 258 C55 258, 35 255, 30 245 C25 230, 25 200, 30 170 C40 120, 70 95, 100 80 Z";
    glassPath = "M125 82 C150 74, 250 74, 275 82 L294 145 C260 150, 140 150, 106 145 Z";
    sunroofPath = "M170 66 L230 66 L225 69 L175 69 Z";
    grillPath = "M140 190 C160 185, 240 185, 260 190 L250 215 C230 220, 170 220, 150 215 Z";
  }

  return (
    <svg viewBox="0 0 400 300" fill="none" className="w-full h-auto">
      <SvgDefs bodyColor={bodyColor} />
      {/* Ground Shadow */}
      <ellipse cx="200" cy="275" rx={carType === 'truck' ? 180 : 160} ry="15" fill="#000" opacity="0.8" />

      {/* Interior seat silhouettes visible based on tint */}
      <g opacity={1 - getTintOpacity(tintValues.windshield) * 0.9}>
        <ellipse cx="270" cy="155" rx="16" ry="10" stroke="#1c1917" strokeWidth="4.5" fill="none" />
        <rect x="260" y="125" width="20" height="20" rx="6" fill="#111" />
        <circle cx="270" cy="115" r="7" fill="#1c1917" />
        <rect x="120" y="125" width="20" height="20" rx="6" fill="#111" />
      </g>

      {/* Main Front Body */}
      <path d={bodyPath} fill="url(#bodyFrontGrad)" stroke="#1e293b" strokeWidth="2" />
      <linearGradient id="bodyFrontGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={`${bodyColor}dd`} />
        <stop offset="60%" stopColor={bodyColor} />
        <stop offset="100%" stopColor={`${bodyColor}44`} />
      </linearGradient>

      {/* WINDSHIELD */}
      <path
        d={glassPath}
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.windshield)}
        className="transition-all duration-200 cursor-pointer"
        onMouseEnter={() => handler('Windshield')}
        onMouseLeave={() => handler(null)}
      />
      <path d={glassPath} fill="url(#glassGloss)" pointerEvents="none" opacity="0.35" style={{ mixBlendMode: 'screen' }} />

      {/* Sunroof peak */}
      {sunroofPath && (
        <path
          d={sunroofPath}
          fill="#000"
          fillOpacity={getTintOpacity(tintValues.sunroof)}
          onMouseEnter={() => handler('Sunroof')}
          onMouseLeave={() => handler(null)}
        />
      )}

      {/* Headlights and glowing details */}
      {carType === 'ev' ? (
        // Full width LED cyber strip
        <g>
          <path d="M40 178 L360 178 L360 183 L40 183 Z" fill="#09090b" />
          <path d="M42 179 L358 179 C360 179, 360 181, 358 181 L42 181" stroke="#22d3ee" strokeWidth="2" fill="none" />
          <rect x="35" y="176" width="330" height="9" rx="4.5" fill="#22d3ee" opacity="0.15" />
        </g>
      ) : (
        // Classic high-fidelity headlights
        <g>
          <path d="M35 178 L95 184 L90 200 L30 190 Z" fill="#18181b" stroke="#3b82f6" strokeWidth="1" />
          <path d="M43 181 L90 185 L85 194" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9" />
          <ellipse cx="45" cy="186" rx="8" ry="4" fill="url(#xenonLight)" />

          <path d="M365 178 L305 184 L310 200 L370 190 Z" fill="#18181b" stroke="#3b82f6" strokeWidth="1" />
          <path d="M357 181 L310 185 L315 194" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9" />
          <ellipse cx="355" cy="186" rx="8" ry="4" fill="url(#xenonLight)" />
        </g>
      )}

      {/* Center Tech Grill / Bumper */}
      <path d={grillPath} fill="#09090b" stroke="#222" />

      {/* Side mirrors */}
      <path d="M72 154 C55 145, 50 152, 55 160 L70 159 Z" fill={bodyColor} stroke="#111" />
      <path d="M328 154 C345 145, 350 152, 345 160 L330 159 Z" fill={bodyColor} stroke="#111" />
    </svg>
  );
}

// -------------------------------------------------------------
// REAR VIEW COMPONENT
// -------------------------------------------------------------
export function RearViewSvg({ bodyColor, tintValues, getTintOpacity, setHoveredWindow, carType }: ViewSvgProps & { carType: string }) {
  const handler = (name: string | null) => setHoveredWindow && handler && setHoveredWindow(name);

  let bodyPath = '';
  let glassPath = '';
  let lightbarPath = '';
  let ledStripPath = '';
  let exhausts: React.ReactNode = null;

  if (carType === 'suv') {
    // Large SUV trunk
    bodyPath = "M100 65 C120 55, 160 50, 200 50 C240 50, 280 55, 300 65 C330 80, 365 110, 375 160 C380 190, 380 230, 375 250 C368 260, 345 264, 335 264 L295 264 C285 245, 275 240, 200 240 C125 240, 115 245, 105 258 L65 258 C55 258, 32 260, 25 250 C20 230, 20 190, 25 160 C35 110, 70 80, 100 65 Z";
    glassPath = "M122 70 C145 60, 255 60, 278 70 L294 138 C255 142, 145 142, 106 138 Z";
    lightbarPath = "M32 175 L368 175 L368 183 L32 183 Z";
    ledStripPath = "M35 177 L365 177 C367 177, 367 181, 365 181 L35 181";
    exhausts = (
      <>
        <circle cx="85" cy="246" r="10" fill="#222" stroke="#d4d4d8" strokeWidth="2" />
        <circle cx="315" cy="246" r="10" fill="#222" stroke="#d4d4d8" strokeWidth="2" />
      </>
    );
  } else if (carType === 'truck') {
    // Flat truck tailgate wall
    bodyPath = "M90 65 C110 58, 150 52, 200 52 C250 52, 290 58, 310 65 C340 80, 375 110, 382 160 C388 190, 388 230, 382 258 C375 268, 350 270, 340 270 L300 270 C290 254, 280 244, 200 244 C120 244, 110 254, 100 270 L60 270 C50 270, 25 268, 18 258 C12 230, 12 190, 18 160 C28 110, 60 80, 90 65 Z";
    glassPath = "M120 70 C140 64, 260 64, 280 70 L292 118 C260 122, 140 122, 108 118 Z";
    lightbarPath = "M22 185 L378 185 L378 195 L22 195 Z";
    ledStripPath = "M25 188 L375 188 C377 188, 377 192, 375 192 L25 192";
    exhausts = (
      <>
        <rect x="75" y="240" width="18" height="10" rx="2" fill="#222" stroke="#888" strokeWidth="2" />
        <rect x="305" y="240" width="18" height="10" rx="2" fill="#222" stroke="#888" strokeWidth="2" />
      </>
    );
  } else if (carType === 'coupe') {
    // Wide performance coupe rear
    bodyPath = "M100 90 C120 80, 160 75, 200 75 C240 75, 280 80, 300 90 C330 102, 358 128, 368 174 C372 200, 372 230, 368 244 C363 252, 345 254, 335 254 L295 254 C285 242, 275 238, 200 238 C125 238, 115 242, 105 254 L65 254 C55 254, 37 252, 32 244 C28 230, 28 200, 32 174 C40 128, 70 102, 100 90 Z";
    glassPath = "M125 92 C150 84, 250 84, 275 92 L290 142 C255 146, 145 146, 110 142 Z";
    lightbarPath = "M32 178 L368 178 L368 185 L32 185 Z";
    ledStripPath = "M35 180 L365 180 C367 180, 367 183, 365 183 L35 183";
    exhausts = (
      <>
        <circle cx="95" cy="245" r="9" fill="#222" stroke="#fff" strokeWidth="2" />
        <circle cx="80" cy="245" r="9" fill="#222" stroke="#fff" strokeWidth="2" />
        <circle cx="305" cy="245" r="9" fill="#222" stroke="#fff" strokeWidth="2" />
        <circle cx="320" cy="245" r="9" fill="#222" stroke="#fff" strokeWidth="2" />
      </>
    );
  } else if (carType === 'ev') {
    // Sleek geometric electric rear
    bodyPath = "M100 75 C125 65, 165 60, 200 60 C235 60, 275 65, 300 75 C328 90, 358 118, 368 168 C372 195, 372 225, 368 242 C363 250, 345 252, 335 252 L295 252 C285 242, 275 235, 200 235 C125 235, 115 242, 105 252 L65 252 C55 252, 37 250, 32 242 C28 225, 28 195, 32 168 C40 118, 72 90, 100 75 Z";
    glassPath = "M125 77 C150 68, 250 68, 275 77 L291 138 C255 142, 145 142, 109 138 Z";
    lightbarPath = "M32 174 L368 174 L368 180 L32 180 Z";
    ledStripPath = "M35 176 L365 176 C367 176, 367 178, 365 178 L35 178";
    exhausts = null; // Clean electric diffuser (no exhaust pipes!)
  } else {
    // Classic sedan rear view
    bodyPath = "M100 80 C120 70, 160 65, 200 65 C240 65, 280 70, 300 80 C330 95, 360 125, 368 175 C372 200, 372 230, 368 245 C362 255, 345 258, 335 258 L295 258 C285 245, 275 240, 200 240 C125 240, 115 245, 105 258 L65 258 C55 258, 38 255, 32 245 C28 230, 28 200, 32 175 C40 125, 70 95, 100 80 Z";
    glassPath = "M125 82 C150 74, 250 74, 275 82 L292 142 C255 146, 145 146, 108 142 Z";
    lightbarPath = "M35 175 L365 175 L365 182 L35 182 Z";
    ledStripPath = "M38 177 L362 177 C364 177, 364 180, 362 180 L38 180";
    exhausts = (
      <>
        <circle cx="95" cy="245" r="9" fill="#222" stroke="#d4d4d8" strokeWidth="2.5" />
        <circle cx="80" cy="245" r="9" fill="#222" stroke="#d4d4d8" strokeWidth="2.5" />
        <circle cx="305" cy="245" r="9" fill="#222" stroke="#d4d4d8" strokeWidth="2.5" />
        <circle cx="320" cy="245" r="9" fill="#222" stroke="#d4d4d8" strokeWidth="2.5" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 400 300" fill="none" className="w-full h-auto">
      <SvgDefs bodyColor={bodyColor} />
      {/* Ground Shadow */}
      <ellipse cx="200" cy="275" rx="160" ry="15" fill="#000" opacity="0.8" />

      {/* Interior seats */}
      <g opacity={1 - getTintOpacity(tintValues.rearWindshield) * 0.9}>
        <rect x="180" y="85" width="40" height="4" rx="2" fill="#ef4444" opacity="0.6" />
        <rect x="135" y="105" width="20" height="20" rx="5" fill="#111" />
        <rect x="245" y="105" width="20" height="20" rx="5" fill="#111" />
      </g>

      {/* Body shell */}
      <path d={bodyPath} fill="url(#bodyRearGrad)" stroke="#1e293b" strokeWidth="2" />
      <linearGradient id="bodyRearGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={`${bodyColor}ee`} />
        <stop offset="60%" stopColor={bodyColor} />
        <stop offset="100%" stopColor="#18181b" />
      </linearGradient>

      {/* REAR GLASS */}
      <path
        d={glassPath}
        fill="#000000"
        fillOpacity={getTintOpacity(tintValues.rearWindshield)}
        className="transition-all duration-200 cursor-pointer"
        onMouseEnter={() => handler('Rear Windshield')}
        onMouseLeave={() => handler(null)}
      />
      <path d={glassPath} fill="url(#glassGloss)" pointerEvents="none" opacity="0.3" style={{ mixBlendMode: 'screen' }} />

      {/* Sporty Rear LED Lightbar */}
      {lightbarPath && <path d={lightbarPath} fill="#09090b" />}
      {ledStripPath && <path d={ledStripPath} fill="url(#ledGlow)" />}

      {/* Lightbar neon bloom */}
      <rect x="30" y="174" width="340" height="9" rx="4.5" fill="#ef4444" opacity="0.12" />

      {/* Exhaust Pipes */}
      {exhausts}

      {/* License plate */}
      <rect x="150" y="196" width="100" height="30" rx="3" fill="#0a0a0a" stroke="#1e293b" />
      <text x="200" y="214" fill={carType === 'ev' ? '#22d3ee' : '#60a5fa'} fontSize="8" fontFamily="monospace" textAnchor="middle" letterSpacing="2">
        TINTVISION
      </text>

      {/* Side mirrors */}
      <path d="M72 150 L50 144 L54 153 Z" fill={bodyColor} stroke="#111" />
      <path d="M328 150 L350 144 L346 153 Z" fill={bodyColor} stroke="#111" />
    </svg>
  );
}

// -------------------------------------------------------------
// INTERACTIVE WINDOW OVERLAYS FOR THE AI PHOTOREALISTIC RENDERINGS
// This maps precise window shapes for each of the 5 generated 16:9 images
// so they tint perfectly in real-time right on top of the photorealistic side-views!
// -------------------------------------------------------------
export function AiGlassOverlay({
  tintValues,
  getTintOpacity,
  setHoveredWindow,
  carType
}: {
  tintValues: TintValues;
  getTintOpacity: (vlt: number) => number;
  setHoveredWindow?: (window: string | null) => void;
  carType: string;
}) {
  const handler = (name: string | null) => setHoveredWindow && setHoveredWindow(name);

  // Default coordinate scale is 16:9 box (640 x 360) overlaying the AI image container perfectly
  let frontGlassPath = '';
  let rearGlassPath = '';
  let quarterGlassPath = '';
  let windshieldPath = '';

  if (carType === 'sedan') {
    // Aligns beautifully with the generated sedan photo windows
    frontGlassPath = "M242 165 L324 165 L324 210 L256 210 Z";
    rearGlassPath = "M328 165 L404 165 L392 210 L328 210 Z";
    quarterGlassPath = "M408 167 L444 178 L438 210 L398 210 Z";
    windshieldPath = "M198 185 L234 164 L244 210 Z";
  } else if (carType === 'suv') {
    // Aligns with the SUV photo windows
    frontGlassPath = "M235 155 L315 155 L315 208 L245 208 Z";
    rearGlassPath = "M320 155 L395 155 L395 208 L320 208 Z";
    quarterGlassPath = "M400 155 L458 155 L450 208 L400 208 Z";
    windshieldPath = "M188 180 L226 155 L238 208 Z";
  } else if (carType === 'truck') {
    // Aligns with the Truck cabin
    frontGlassPath = "M240 155 L300 155 L300 208 L240 208 Z";
    rearGlassPath = "M305 155 L365 155 L365 208 L305 208 Z";
    quarterGlassPath = "";
    windshieldPath = "M195 180 L232 155 L242 208 Z";
  } else if (carType === 'coupe') {
    // Aligns with Coupe (single long door)
    frontGlassPath = "M232 165 L345 165 L335 210 L242 210 Z";
    rearGlassPath = "M350 165 L412 176 L404 210 L340 210 Z";
    quarterGlassPath = "";
    windshieldPath = "M188 185 L224 165 L234 210 Z";
  } else {
    // Futuristic EV continuous glass dome arch
    frontGlassPath = "M252 158 L314 158 L314 206 L262 206 Z";
    rearGlassPath = "M318 158 L390 158 L378 206 L318 206 Z";
    quarterGlassPath = "M394 160 L430 174 L422 206 L384 206 Z";
    windshieldPath = "M210 178 L244 158 L254 206 Z";
  }

  return (
    <svg viewBox="0 0 640 360" className="absolute inset-0 w-full h-full pointer-events-auto z-10">
      <defs>
        <linearGradient id="glassGlossStudio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Front Side Tint */}
      {frontGlassPath && (
        <path
          d={frontGlassPath}
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.frontDriver)}
          className="transition-all duration-200 cursor-pointer hover:fill-zinc-950"
          onMouseEnter={() => handler('Front Side Window')}
          onMouseLeave={() => handler(null)}
        />
      )}

      {/* Rear Side Tint */}
      {rearGlassPath && (
        <path
          d={rearGlassPath}
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer hover:fill-zinc-950"
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
      )}

      {/* Rear Quarter Tint */}
      {quarterGlassPath && (
        <path
          d={quarterGlassPath}
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.rearDriver)}
          className="transition-all duration-200 cursor-pointer hover:fill-zinc-950"
          onMouseEnter={() => handler('Rear Side Window')}
          onMouseLeave={() => handler(null)}
        />
      )}

      {/* Windshield Peak Tint */}
      {windshieldPath && (
        <path
          d={windshieldPath}
          fill="#000000"
          fillOpacity={getTintOpacity(tintValues.windshield)}
          className="transition-all duration-200 cursor-pointer hover:fill-zinc-950"
          onMouseEnter={() => handler('Windshield')}
          onMouseLeave={() => handler(null)}
        />
      )}

      {/* Shared reflection flare layer */}
      <path
        d={`${frontGlassPath} ${rearGlassPath} ${quarterGlassPath}`.trim()}
        fill="url(#glassGlossStudio)"
        pointerEvents="none"
        style={{ mixBlendMode: 'screen' }}
      />
    </svg>
  );
}
