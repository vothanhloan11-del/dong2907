import React, { useState } from 'react';
import { Leaf } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  svgVariant?: 'kraft-bowl' | 'plant-straws';
  fallbackLabel?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  svgVariant,
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (svgVariant && (!src || failed)) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#ECF2EC] via-[#F7F9F6] to-[#E1ECE3] flex items-center justify-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        {svgVariant === 'kraft-bowl' ? <KraftBowlIllustration /> : <PlantStrawsIllustration />}
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#E9F0EA] to-[#DCE7DE] flex flex-col items-center justify-center gap-2 p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center text-[#14452F] shadow-sm">
          <Leaf className="w-5 h-5" />
        </div>
        <span className="text-sm font-medium text-[#14452F] max-w-[20ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAEFEA] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
};

const KraftBowlIllustration: React.FC = () => (
  <svg
    viewBox="0 0 400 300"
    className="w-full h-full"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="400" height="300" fill="url(#kraftBg)" />
    <ellipse cx="200" cy="232" rx="126" ry="18" fill="#14452F" fillOpacity="0.09" />
    {/* Bowl body */}
    <path
      d="M84 126C84 126 102 214 134 224C166 234 234 234 266 224C298 214 316 126 316 126H84Z"
      fill="url(#kraftBody)"
      stroke="#8D6E48"
      strokeWidth="2"
    />
    {/* Bowl rim */}
    <ellipse cx="200" cy="126" rx="116" ry="22" fill="#D5B387" stroke="#8D6E48" strokeWidth="2" />
    <ellipse cx="200" cy="126" rx="102" ry="16" fill="#F2E4CE" />
    {/* Clear PLA Lid lifted */}
    <ellipse
      cx="200"
      cy="98"
      rx="112"
      ry="20"
      fill="#FFFFFF"
      fillOpacity="0.58"
      stroke="#9DB5A3"
      strokeWidth="1.5"
    />
    <ellipse
      cx="200"
      cy="96"
      rx="88"
      ry="13"
      fill="#FFFFFF"
      fillOpacity="0.35"
      stroke="#B7CBB9"
      strokeWidth="1"
    />
    {/* Subtle botanical emblem */}
    <path
      d="M193 176C193 166 205 158 214 161C212 171 203 179 193 176Z"
      fill="#14452F"
      fillOpacity="0.72"
    />
    <path d="M193 176L187 183" stroke="#14452F" strokeWidth="1.75" strokeLinecap="round" />
    <text
      x="200"
      y="202"
      textAnchor="middle"
      fill="#5C4428"
      fontSize="11"
      fontWeight="600"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      750 ML · KRAFT FSC + PLA
    </text>
    <defs>
      <linearGradient id="kraftBg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F5F7F4" />
        <stop offset="1" stopColor="#E4ECE5" />
      </linearGradient>
      <linearGradient id="kraftBody" x1="84" y1="126" x2="316" y2="234" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C9A272" />
        <stop offset="0.55" stopColor="#B88E5B" />
        <stop offset="1" stopColor="#A07746" />
      </linearGradient>
    </defs>
  </svg>
);

const PlantStrawsIllustration: React.FC = () => (
  <svg
    viewBox="0 0 400 300"
    className="w-full h-full"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="400" height="300" fill="url(#strawBg)" />
    <ellipse cx="200" cy="236" rx="124" ry="16" fill="#14452F" fillOpacity="0.08" />
    {/* Kraft sleeve bundle */}
    <g transform="rotate(-14 200 155)">
      <rect x="115" y="72" width="18" height="166" rx="9" fill="#5D8C5A" stroke="#396038" strokeWidth="1.5" />
      <rect x="142" y="62" width="18" height="176" rx="9" fill="#73A16A" stroke="#396038" strokeWidth="1.5" />
      <rect x="169" y="68" width="22" height="170" rx="11" fill="#E3D4B4" stroke="#9B8662" strokeWidth="1.5" />
      <rect x="200" y="64" width="22" height="174" rx="11" fill="#D5C19B" stroke="#9B8662" strokeWidth="1.5" />
      <rect x="232" y="74" width="18" height="164" rx="9" fill="#82AE79" stroke="#396038" strokeWidth="1.5" />
      <rect x="258" y="80" width="18" height="158" rx="9" fill="#63935E" stroke="#396038" strokeWidth="1.5" />
      {/* Natural hemp tie */}
      <rect x="108" y="152" width="176" height="22" rx="4" fill="#C9A87C" stroke="#7A5E3B" strokeWidth="1.5" />
      <text
        x="196"
        y="167"
        textAnchor="middle"
        fill="#3B2B18"
        fontSize="10"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        MINH ĐÔNG ECO
      </text>
    </g>
    <defs>
      <linearGradient id="strawBg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F4F7F3" />
        <stop offset="1" stopColor="#DFEAE1" />
      </linearGradient>
    </defs>
  </svg>
);
