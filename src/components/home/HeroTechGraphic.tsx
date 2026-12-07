"use client";

import React from "react";

/**
 * HeroTechGraphic
 * Multi-layered studio-shaded 3D futuristic neural core & skeletal visor shell
 * designed to float natively on the muted cool blue-grey (#D4DBE6) canvas.
 */
export default function HeroTechGraphic() {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px] lg:max-w-[540px] aspect-square flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Soft Cool Cyan/Blue Ambient Glow Behind Core */}
      <div
        className="absolute inset-[14%] rounded-full blur-3xl opacity-75 dark:opacity-55"
        style={{
          background:
            "radial-gradient(circle at 46% 48%, rgba(43, 148, 255, 0.38) 0%, rgba(43, 78, 255, 0.16) 46%, transparent 74%)",
        }}
      />

      {/* Soft Elliptical Ground Cast Shadow */}
      <div
        className="absolute bottom-[5%] left-[18%] right-[16%] h-10 rounded-full blur-2xl opacity-55 dark:opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(24, 34, 56, 0.42) 0%, rgba(24, 34, 56, 0) 72%)",
        }}
      />

      <svg
        viewBox="0 0 560 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-[0_28px_36px_rgba(18,28,48,0.22)] animate-float-slow"
      >
        <defs>
          {/* Titanium / Cool Metallic Outer Shell Gradients */}
          <linearGradient id="shellMainLight" x1="80" y1="60" x2="470" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAC4D4" />
            <stop offset="28%" stopColor="#8592A8" />
            <stop offset="68%" stopColor="#465369" />
            <stop offset="100%" stopColor="#263042" />
          </linearGradient>

          <linearGradient id="shellRidgeTop" x1="160" y1="50" x2="430" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E9F2" />
            <stop offset="45%" stopColor="#A6B2C6" />
            <stop offset="100%" stopColor="#65738B" />
          </linearGradient>

          <linearGradient id="innerCavityDark" x1="160" y1="130" x2="390" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0C1322" />
            <stop offset="55%" stopColor="#142238" />
            <stop offset="100%" stopColor="#0A101C" />
          </linearGradient>

          <linearGradient id="glassPlateGrad" x1="120" y1="120" x2="440" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#94A8C7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E2B44" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="chromeRim" x1="100" y1="90" x2="450" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F8FD" />
            <stop offset="50%" stopColor="#8C9BB3" />
            <stop offset="100%" stopColor="#485770" />
          </linearGradient>

          {/* Electric Cyan / Cobalt Core Glow */}
          <radialGradient id="cyanNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="40%" stopColor="#38BDF8" />
            <stop offset="78%" stopColor="#2B4EFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2B4EFF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="coreAtmosphere" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#2B4EFF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
          </radialGradient>

          <filter id="nodeBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Outer Brushed Chrome Halo Ring */}
        <ellipse
          cx="282"
          cy="278"
          rx="212"
          ry="198"
          transform="rotate(-14 282 278)"
          stroke="url(#chromeRim)"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />

        {/* Deep Neural Core Chamber Shadow Volume */}
        <path
          d="M276 88C164 88 94 176 98 286C101 368 156 446 238 462C282 470 318 446 318 408C318 380 296 364 294 334C292 296 334 274 366 294C398 314 388 370 362 414C348 438 366 456 392 444C458 412 486 330 474 246C458 140 374 88 276 88Z"
          fill="url(#innerCavityDark)"
        />

        {/* Internal Cyan/Blue Energy Mist Inside Chamber */}
        <circle cx="256" cy="272" r="142" fill="url(#coreAtmosphere)" />
        <circle cx="338" cy="236" r="112" fill="url(#coreAtmosphere)" />

        {/* Glowing Optical Neural Nodes & Synaptic Beams Deep Inside Shell */}
        <g>
          {/* Ambient Glow Halos */}
          <circle cx="206" cy="226" r="28" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />
          <circle cx="272" cy="182" r="24" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />
          <circle cx="192" cy="308" r="26" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />
          <circle cx="318" cy="242" r="30" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />
          <circle cx="378" cy="306" r="22" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />
          <circle cx="252" cy="364" r="24" fill="url(#cyanNodeGlow)" filter="url(#nodeBlur)" />

          {/* Synaptic Filaments */}
          <path
            d="M174 268L206 226L272 182L346 196L318 242L378 306M206 226L192 308L252 364L318 242M192 308L150 326M272 182L252 364"
            stroke="#38BDF8"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />

          {/* Crisp Inner LED Core Dots */}
          <circle cx="206" cy="226" r="5" fill="#E0F2FE" />
          <circle cx="272" cy="182" r="4.5" fill="#E0F2FE" />
          <circle cx="192" cy="308" r="4.5" fill="#BAE6FD" />
          <circle cx="318" cy="242" r="5.5" fill="#E0F2FE" />
          <circle cx="378" cy="306" r="4" fill="#7DD3FC" />
          <circle cx="252" cy="364" r="4.5" fill="#BAE6FD" />
        </g>

        {/* Sculpted Upper-Right Metallic Canopy Dome */}
        <path
          d="M214 96C296 74 398 102 448 182C482 238 486 312 456 368C446 334 422 302 384 292C344 282 322 238 306 202C290 166 250 138 214 96Z"
          fill="url(#shellMainLight)"
          stroke="url(#chromeRim)"
          strokeWidth="1.2"
        />

        {/* Polished Specular Upper Ridge */}
        <path
          d="M226 100C298 82 390 108 436 178C406 142 350 116 286 116C258 116 240 108 226 100Z"
          fill="url(#shellRidgeTop)"
          opacity="0.88"
        />

        {/* Lower-Right Architectural Armor Wing */}
        <path
          d="M352 312C398 300 444 330 456 374C436 422 396 452 352 464C328 430 330 374 352 312Z"
          fill="url(#shellMainLight)"
          stroke="url(#chromeRim)"
          strokeWidth="1.1"
        />

        {/* Faceted Hexagonal & Geometric Recessed Socket Modules (Echoing Reference Texture) */}
        <g>
          {/* Module A (Upper Center-Left Socket) */}
          <g transform="translate(152 152) rotate(-14)">
            <rect width="74" height="74" rx="16" fill="#2A364B" stroke="url(#chromeRim)" strokeWidth="1.2" />
            <rect x="11" y="11" width="52" height="52" rx="11" fill="#111A2C" stroke="#536582" strokeWidth="0.9" />
            <circle cx="37" cy="37" r="11" fill="#183254" stroke="#38BDF8" strokeOpacity="0.8" strokeWidth="1.2" />
            <circle cx="37" cy="37" r="4" fill="#BAE6FD" />
          </g>

          {/* Module B (Mid-Left Socket) */}
          <g transform="translate(120 250) rotate(8)">
            <rect width="84" height="84" rx="18" fill="url(#shellMainLight)" stroke="url(#chromeRim)" strokeWidth="1.3" />
            <rect x="12" y="12" width="60" height="60" rx="12" fill="#0F1829" stroke="#647794" strokeWidth="1" />
            <circle cx="42" cy="42" r="14" fill="url(#glassPlateGrad)" stroke="#38BDF8" strokeWidth="1.2" />
            <circle cx="42" cy="42" r="4.5" fill="#E0F2FE" />
          </g>

          {/* Module C (Upper Right Recessed Module) */}
          <g transform="translate(274 128) rotate(12)">
            <rect width="78" height="78" rx="16" fill="#324059" stroke="url(#chromeRim)" strokeWidth="1.2" />
            <rect x="12" y="12" width="54" height="54" rx="11" fill="#101828" stroke="#5E708F" strokeWidth="0.9" />
            <circle cx="39" cy="39" r="11" fill="#1A365D" stroke="#60A5FA" strokeWidth="1.2" />
            <circle cx="39" cy="39" r="3.8" fill="#E0F2FE" />
          </g>

          {/* Module D (Center Neural Hub Lens) */}
          <g transform="translate(230 226) rotate(-6)">
            <rect width="82" height="82" rx="20" fill="url(#glassPlateGrad)" stroke="url(#chromeRim)" strokeWidth="1.4" />
            <rect x="13" y="13" width="56" height="56" rx="13" fill="#0D1627" fillOpacity="0.88" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.1" />
            <circle cx="41" cy="41" r="15" fill="url(#cyanNodeGlow)" />
            <circle cx="41" cy="41" r="5.5" fill="#FFFFFF" />
          </g>

          {/* Module E (Lower Left Curved Shell Plate) */}
          <g transform="translate(178 352) rotate(-18)">
            <rect width="88" height="80" rx="18" fill="url(#shellMainLight)" stroke="url(#chromeRim)" strokeWidth="1.2" />
            <rect x="13" y="13" width="62" height="54" rx="12" fill="#121C2E" stroke="#6B7D99" strokeWidth="0.9" />
            <circle cx="44" cy="40" r="12" fill="#193357" stroke="#38BDF8" strokeWidth="1.1" />
            <circle cx="44" cy="40" r="4" fill="#BAE6FD" />
          </g>

          {/* Module F (Lower Right Exposed Core Block) */}
          <g transform="translate(344 268) rotate(20)">
            <rect width="74" height="74" rx="16" fill="#2F3D54" stroke="url(#chromeRim)" strokeWidth="1.2" />
            <rect x="11" y="11" width="52" height="52" rx="11" fill="#0F1829" stroke="#5A6C8A" strokeWidth="0.9" />
            <circle cx="37" cy="37" r="10" fill="#1A3A63" stroke="#38BDF8" strokeWidth="1.1" />
            <circle cx="37" cy="37" r="3.5" fill="#E0F2FE" />
          </g>
        </g>

        {/* Translucent Glass & Brushed Chrome Orbital Ribbing Overlays */}
        <path
          d="M114 236C146 146 232 96 322 108C406 119 462 184 468 264"
          stroke="url(#chromeRim)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M142 364C198 440 296 468 386 426"
          stroke="url(#chromeRim)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Fine Specular Glass Edge Highlights */}
        <circle
          cx="280"
          cy="280"
          r="152"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeDasharray="6 10"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
