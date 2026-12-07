"use client";

import React from "react";

/**
 * HeroLatticeVisual
 * Architectural crystalline white & pearl-silver 3D voxel ribbon sculpture
 * rendered on a cool pale blue-grey gradient for the Hero Featured Editorial Panel.
 */
export default function HeroLatticeVisual() {
  const shards = [
    { x: 46, y: 174, w: 22, h: 14, r: -28, op: 0.55 },
    { x: 74, y: 158, w: 26, h: 16, r: -18, op: 0.72 },
    { x: 102, y: 146, w: 28, h: 16, r: -12, op: 0.85 },
    { x: 126, y: 130, w: 24, h: 18, r: 8, op: 0.78 },
    { x: 94, y: 126, w: 20, h: 14, r: -22, op: 0.65 },
    { x: 146, y: 112, w: 28, h: 16, r: 14, op: 0.9 },
    { x: 112, y: 104, w: 24, h: 16, r: -16, op: 0.82 },
    { x: 164, y: 92, w: 26, h: 18, r: 22, op: 0.94 },
    { x: 132, y: 84, w: 28, h: 14, r: -8, op: 0.86 },
    { x: 96, y: 74, w: 22, h: 15, r: -26, op: 0.7 },
    { x: 178, y: 66, w: 30, h: 16, r: 16, op: 0.92 },
    { x: 144, y: 58, w: 26, h: 18, r: -14, op: 0.88 },
    { x: 108, y: 46, w: 24, h: 16, r: -28, op: 0.78 },
    { x: 204, y: 44, w: 28, h: 16, r: 18, op: 0.96 },
    { x: 168, y: 34, w: 30, h: 14, r: -6, op: 0.85 },
    { x: 128, y: 24, w: 24, h: 14, r: -22, op: 0.72 },
    { x: 226, y: 20, w: 26, h: 16, r: 12, op: 0.9 },
  ];

  return (
    <div
      className="relative w-full h-44 sm:h-48 rounded-[20px] overflow-hidden border border-[#B9C4D6]/80 dark:border-[#263148] select-none"
      style={{
        background:
          "linear-gradient(135deg, #CDD5E3 0%, #DDE4F0 48%, #B8C4D8 100%)",
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 dark:opacity-80"
        style={{
          background:
            "radial-gradient(circle at 76% 24%, rgba(255,255,255,0.68), transparent 58%), radial-gradient(circle at 22% 85%, rgba(43,78,255,0.16), transparent 62%)",
        }}
      />

      <svg
        viewBox="0 0 280 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
      >
        <defs>
          <linearGradient id="crystalFaceLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E6ECF6" />
            <stop offset="100%" stopColor="#B8C4D9" />
          </linearGradient>
          <linearGradient id="crystalSpine" x1="40" y1="190" x2="245" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E9CB4" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#2B4EFF" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Subtle Helical Architectural Curves */}
        <path
          d="M36 188C98 158 188 122 146 82C112 49 180 34 252 10"
          stroke="url(#crystalSpine)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M68 194C130 162 214 114 156 66C116 32 190 22 264 4"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Crisp Crystalline Voxel Shards */}
        {shards.map((s, idx) => (
          <g
            key={idx}
            transform={`translate(${s.x} ${s.y}) rotate(${s.r})`}
            opacity={s.op}
          >
            <rect
              x="0"
              y="0"
              width={s.w}
              height={s.h}
              rx="2.5"
              fill="url(#crystalFaceLight)"
              stroke="#FFFFFF"
              strokeOpacity="0.75"
              strokeWidth="0.75"
            />
            <rect
              x="2"
              y="2"
              width={s.w * 0.45}
              height={s.h - 4}
              rx="1.5"
              fill="#FFFFFF"
              fillOpacity="0.45"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
