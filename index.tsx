import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RadialCanvas } from './components/RadialCanvas';
import { CircuitOverlay } from './components/CircuitOverlay';
import { CloudOverlay } from './components/CloudOverlay';
import { DataPanel } from './components/DataPanel';
import { ScanLines } from './components/ScanLines';
import { AIGate } from './components/AIGate';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: '#0a0f1a' }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(30,80,100,0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(10,20,40,0.8) 0%, transparent 50%)',
        }}
      />
      
      {/* Cloud overlay */}
      <CloudOverlay mousePos={mousePos} />
      
      {/* Main radial canvas */}
      <RadialCanvas mousePos={mousePos} />

      {/* AI Gate */}
      <AIGate mousePos={mousePos} />
      
      {/* Circuit board overlay */}
      <CircuitOverlay mousePos={mousePos} />
      
      {/* Data panel */}
      <DataPanel />
      
      {/* Scan lines overlay */}
      <ScanLines />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(5,10,20,0.7) 100%)',
        }}
      />
    </div>
  );
}
