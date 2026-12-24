import React from 'react';

export default function BrandLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shankari-s-grad" x1="6" y1="42" x2="40" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9C4DFF" />
          <stop offset="50%" stopColor="#6D4CFF" />
          <stop offset="100%" stopColor="#00E5FF" />
        </linearGradient>
        <linearGradient id="shankari-spark-grad" x1="31" y1="18" x2="44" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#00E5FF" />
        </linearGradient>
        <filter id="logo-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Dynamic futuristic stylized S */}
      <path
        d="M31.5 13.5C28.8 11.4 24.7 10.6 20.8 11.6C16.2 12.8 13.4 16 13.9 19.7C14.5 23.6 18.8 24.9 23.4 25.9C27.9 26.9 31.6 28.5 31 32.8C30.4 36.8 25.9 39.4 20.4 39.1C15.9 38.8 12.5 37.1 10.5 34.8"
        stroke="url(#shankari-s-grad)"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#logo-glow)"
      />
      {/* Four-point AI sparkle star */}
      <path
        d="M36.5 6.5L38 11L42.5 12.5L38 14L36.5 18.5L35 14L30.5 12.5L35 11L36.5 6.5Z"
        fill="url(#shankari-spark-grad)"
      />
    </svg>
  );
}
