import React from 'react';

interface CircuitOverlayProps {
  mousePos: { x: number; y: number };
}

export const CircuitOverlay: React.FC<CircuitOverlayProps> = ({ mousePos }) => {
  const offsetX = (mousePos.x - 0.5) * 15;
  const offsetY = (mousePos.y - 0.5) * 15;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 3 }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top right circuit pattern */}
      <g transform={`translate(${offsetX}, ${offsetY})`} opacity="0.4">
        <path
          d="M 60% 5% L 60% 15% L 55% 20% L 55% 25% M 65% 5% L 65% 12% L 70% 17% L 70% 22% M 75% 5% L 75% 10% L 80% 15% L 80% 30%"
          stroke="rgba(100, 160, 180, 0.5)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
        />
        {/* Circuit dots */}
        <circle cx="60%" cy="15%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="55%" cy="20%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="70%" cy="17%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="80%" cy="15%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        
        {/* Binary-like text */}
        <text x="62%" y="8%" fill="rgba(100, 160, 180, 0.3)" fontSize="8" fontFamily="monospace">
          01001101
        </text>
        <text x="72%" y="8%" fill="rgba(100, 160, 180, 0.3)" fontSize="8" fontFamily="monospace">
          10110010
        </text>
      </g>

      {/* Bottom left circuit pattern */}
      <g transform={`translate(${-offsetX}, ${-offsetY})`} opacity="0.35">
        <path
          d="M 5% 70% L 15% 70% L 20% 65% L 25% 65% M 5% 75% L 12% 75% L 17% 80% L 22% 80% M 5% 85% L 10% 85% L 15% 90% L 30% 90%"
          stroke="rgba(100, 160, 180, 0.5)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
        />
        <circle cx="15%" cy="70%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="20%" cy="65%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="17%" cy="80%" r="2" fill="rgba(100, 160, 180, 0.6)" />
        <circle cx="15%" cy="90%" r="2" fill="rgba(100, 160, 180, 0.6)" />
      </g>

      {/* Left side circuit */}
      <g transform={`translate(${offsetX * 0.5}, ${offsetY * 0.5})`} opacity="0.3">
        <path
          d="M 2% 30% L 8% 30% L 12% 35% L 18% 35% M 2% 40% L 10% 40% L 14% 45% L 20% 45%"
          stroke="rgba(100, 160, 180, 0.4)"
          strokeWidth="0.8"
          fill="none"
        />
        <circle cx="8%" cy="30%" r="1.5" fill="rgba(100, 160, 180, 0.5)" />
        <circle cx="12%" cy="35%" r="1.5" fill="rgba(100, 160, 180, 0.5)" />
      </g>

      {/* Right side circuit */}
      <g transform={`translate(${offsetX * 0.5}, ${offsetY * 0.5})`} opacity="0.3">
        <path
          d="M 98% 60% L 92% 60% L 88% 55% L 82% 55% M 98% 70% L 90% 70% L 86% 65% L 80% 65%"
          stroke="rgba(100, 160, 180, 0.4)"
          strokeWidth="0.8"
          fill="none"
        />
        <circle cx="92%" cy="60%" r="1.5" fill="rgba(100, 160, 180, 0.5)" />
        <circle cx="88%" cy="55%" r="1.5" fill="rgba(100, 160, 180, 0.5)" />
      </g>

      {/* Corner decorative elements */}
      <g opacity="0.25">
        <rect x="3%" y="3%" width="20" height="20" fill="none" stroke="rgba(100, 160, 180, 0.5)" strokeWidth="0.5" />
        <rect x="95%" y="3%" width="20" height="20" fill="none" stroke="rgba(100, 160, 180, 0.5)" strokeWidth="0.5" />
        <rect x="3%" y="93%" width="20" height="20" fill="none" stroke="rgba(100, 160, 180, 0.5)" strokeWidth="0.5" />
        <rect x="95%" y="93%" width="20" height="20" fill="none" stroke="rgba(100, 160, 180, 0.5)" strokeWidth="0.5" />
      </g>
    </svg>
  );
};
