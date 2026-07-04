import React from 'react';

interface CloudOverlayProps {
  mousePos: { x: number; y: number };
}

export const CloudOverlay: React.FC<CloudOverlayProps> = ({ mousePos }) => {
  const offsetX = (mousePos.x - 0.5) * 40;
  const offsetY = (mousePos.y - 0.5) * 40;

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      {/* Top left cloud */}
      <div
        className="absolute"
        style={{
          top: '-5%',
          left: '-5%',
          width: '50%',
          height: '40%',
          background: 'radial-gradient(ellipse at 30% 40%, rgba(80, 140, 160, 0.25) 0%, rgba(60, 100, 120, 0.15) 40%, transparent 70%)',
          transform: `translate(${offsetX * 0.8}px, ${offsetY * 0.8}px)`,
          filter: 'blur(40px)',
        }}
      />
      
      {/* Top center cloud */}
      <div
        className="absolute"
        style={{
          top: '-10%',
          left: '30%',
          width: '40%',
          height: '35%',
          background: 'radial-gradient(ellipse at 50% 50%, rgba(70, 130, 150, 0.2) 0%, rgba(50, 90, 110, 0.1) 50%, transparent 70%)',
          transform: `translate(${offsetX * 0.6}px, ${offsetY * 0.6}px)`,
          filter: 'blur(50px)',
        }}
      />

      {/* Bottom cloud */}
      <div
        className="absolute"
        style={{
          bottom: '-10%',
          left: '20%',
          width: '60%',
          height: '40%',
          background: 'radial-gradient(ellipse at 50% 60%, rgba(40, 70, 90, 0.3) 0%, rgba(20, 40, 60, 0.15) 50%, transparent 70%)',
          transform: `translate(${offsetX * 0.4}px, ${offsetY * 0.4}px)`,
          filter: 'blur(60px)',
        }}
      />

      {/* Right side mist */}
      <div
        className="absolute"
        style={{
          top: '20%',
          right: '-10%',
          width: '35%',
          height: '60%',
          background: 'radial-gradient(ellipse at 70% 50%, rgba(30, 60, 80, 0.2) 0%, transparent 60%)',
          transform: `translate(${offsetX * 0.3}px, ${offsetY * 0.3}px)`,
          filter: 'blur(50px)',
        }}
      />

      {/* Subtle fog particles */}
      <div
        className="absolute"
        style={{
          top: '10%',
          left: '60%',
          width: '25%',
          height: '30%',
          background: 'radial-gradient(ellipse at 50% 50%, rgba(60, 100, 120, 0.1) 0%, transparent 60%)',
          transform: `translate(${-offsetX * 0.5}px, ${offsetY * 0.5}px)`,
          filter: 'blur(40px)',
        }}
      />
    </div>
  );
};
