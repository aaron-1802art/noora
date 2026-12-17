import React from 'react';

interface NajdiArchProps {
  className?: string;
}

/**
 * Thin brushed champagne-gold Saudi Najdi stepped geometric arch framing
 * inspired by traditional Diriyah / AlUla architectural motifs.
 */
export const NajdiArchFrame: React.FC<NajdiArchProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 1200 760"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer hairline border */}
      <path
        d="M28 732 V136 L76 88 L124 88 L124 52 L176 52 L176 28 H1024 V52 H1076 V88 H1124 L1172 136 V732 H28 Z"
        stroke="#C89D54"
        strokeOpacity="0.34"
        strokeWidth="1.1"
      />
      {/* Inner recessed hairline */}
      <path
        d="M44 716 V144 L88 102 L138 102 L138 68 L190 68 L190 44 H1010 V68 H1062 V102 H1112 L1156 144 V716 H44 Z"
        stroke="#C89D54"
        strokeOpacity="0.18"
        strokeWidth="0.9"
      />
      {/* Subtle Najdi diamond rosettes at top corners */}
      <g stroke="#C89D54" strokeOpacity="0.38" strokeWidth="1">
        <polygon points="92,48 102,58 92,68 82,58" />
        <polygon points="1108,48 1118,58 1108,68 1098,58" />
        <polygon points="600,18 608,28 600,38 592,28" />
      </g>
    </svg>
  );
};

export const NajdiCornerAccent: React.FC<NajdiArchProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M2 78 V26 L26 2 H78"
        stroke="#C89D54"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M12 78 V32 L32 12 H78"
        stroke="#C89D54"
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />
      <polygon
        points="20,20 25,25 20,30 15,25"
        stroke="#C89D54"
        strokeOpacity="0.5"
        strokeWidth="0.9"
      />
    </svg>
  );
};
