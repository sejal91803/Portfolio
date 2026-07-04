import React, { useEffect, useRef } from 'react';

interface RadialCanvasProps {
  mousePos: { x: number; y: number };
}

interface Node {
  angle: number;
  radius: number;
  size: number;
  pulsePhase: number;
  pulseSpeed: number;
  iconType: number;
  connections: number[];
}

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  opacity: number;
}

export const RadialCanvas: React.FC<RadialCanvasProps> = ({ mousePos }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize nodes
    const nodeCount = 24;
    const nodes: Node[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const ring = Math.floor(i / 8) + 1;
      const angle = (i % 8) * (Math.PI * 2 / 8) + (ring * 0.3);
      nodes.push({
        angle,
        radius: 80 + ring * 70 + Math.random() * 30,
        size: 6 + Math.random() * 4,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.5 + Math.random() * 1.5,
        iconType: Math.floor(Math.random() * 4),
        connections: [],
      });
    }
    // Connect nearby nodes
    nodes.forEach((node, i) => {
      nodes.forEach((other, j) => {
        if (i !== j) {
          const dx = Math.cos(node.angle) * node.radius - Math.cos(other.angle) * other.radius;
          const dy = Math.sin(node.angle) * node.radius - Math.sin(other.angle) * other.radius;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            node.connections.push(j);
          }
        }
      });
    });
    nodesRef.current = nodes;

    // Initialize particles
    const particles: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: 50 + Math.random() * 300,
        speed: 0.2 + Math.random() * 1.5,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.7,
      });
    }
    particlesRef.current = particles;

    const draw = () => {
      timeRef.current += 0.016;
      const time = timeRef.current;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const mouseOffsetX = (mousePos.x - 0.5) * 30;
      const mouseOffsetY = (mousePos.y - 0.5) * 30;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw concentric rings
      const ringCount = 6;
      for (let r = 1; r <= ringCount; r++) {
        const radius = 60 + r * 55;
        ctx.beginPath();
        ctx.arc(cx + mouseOffsetX, cy + mouseOffsetY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.05 + r * 0.02})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Ring segments
        const segments = 12 + r * 4;
        for (let s = 0; s < segments; s++) {
          const startAngle = (s / segments) * Math.PI * 2 + time * 0.05 * (r % 2 === 0 ? 1 : -1);
          const endAngle = startAngle + 0.1;
          ctx.beginPath();
          ctx.arc(cx + mouseOffsetX, cy + mouseOffsetY, radius, startAngle, endAngle);
          ctx.strokeStyle = `rgba(220, 38, 38, ${0.1 + Math.sin(time + s) * 0.05})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw radial lines
      const radialLines = 24;
      for (let i = 0; i < radialLines; i++) {
        const angle = (i / radialLines) * Math.PI * 2 + time * 0.02;
        const innerR = 50;
        const outerR = 350 + Math.sin(time * 0.5 + i) * 20;
        ctx.beginPath();
        ctx.moveTo(cx + mouseOffsetX + Math.cos(angle) * innerR, cy + mouseOffsetY + Math.sin(angle) * innerR);
        ctx.lineTo(cx + mouseOffsetX + Math.cos(angle) * outerR, cy + mouseOffsetY + Math.sin(angle) * outerR);
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.05 + Math.sin(time + i * 0.5) * 0.03})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw connections between nodes
      nodesRef.current.forEach((node, i) => {
        const nx = cx + mouseOffsetX + Math.cos(node.angle + time * 0.01) * node.radius;
        const ny = cy + mouseOffsetY + Math.sin(node.angle + time * 0.01) * node.radius;
        
        node.connections.forEach(j => {
          if (j > i) {
            const other = nodesRef.current[j];
            const ox = cx + mouseOffsetX + Math.cos(other.angle + time * 0.01) * other.radius;
            const oy = cy + mouseOffsetY + Math.sin(other.angle + time * 0.01) * other.radius;
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(ox, oy);
            ctx.strokeStyle = `rgba(220, 38, 38, 0.15)`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      // Draw particles
      particlesRef.current.forEach(p => {
        p.angle += p.speed * 0.01;
        const px = cx + mouseOffsetX + Math.cos(p.angle) * p.radius;
        const py = cy + mouseOffsetY + Math.sin(p.angle) * p.radius;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 38, 38, ${p.opacity * (0.5 + Math.sin(time * 2 + p.angle) * 0.5)})`;
        ctx.fill();
      });

      // Draw nodes
      nodesRef.current.forEach((node, i) => {
        const pulse = Math.sin(time * node.pulseSpeed + node.pulsePhase) * 0.5 + 0.5;
        const nx = cx + mouseOffsetX + Math.cos(node.angle + time * 0.01) * node.radius;
        const ny = cy + mouseOffsetY + Math.sin(node.angle + time * 0.01) * node.radius;
        
        // Glow
        const glowSize = node.size * 3 + pulse * 4;
        const gradient = ctx.createRadialGradient(nx, ny, 0, nx, ny, glowSize);
        gradient.addColorStop(0, `rgba(220, 38, 38, ${0.4 + pulse * 0.3})`);
        gradient.addColorStop(0.5, `rgba(220, 38, 38, ${0.1 + pulse * 0.1})`);
        gradient.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.beginPath();
        ctx.arc(nx, ny, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Outer ring
        ctx.beginPath();
        ctx.arc(nx, ny, node.size + 2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.6 + pulse * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner fill
        ctx.beginPath();
        ctx.arc(nx, ny, node.size - 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 38, 38, ${0.3 + pulse * 0.3})`;
        ctx.fill();

        // Icon inside node
        ctx.strokeStyle = `rgba(255, 100, 100, ${0.7 + pulse * 0.3})`;
        ctx.lineWidth = 1;
        const iconSize = node.size * 0.6;
        if (node.iconType === 0) {
          // Circle
          ctx.beginPath();
          ctx.arc(nx, ny, iconSize * 0.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (node.iconType === 1) {
          // Cross
          ctx.beginPath();
          ctx.moveTo(nx - iconSize * 0.4, ny);
          ctx.lineTo(nx + iconSize * 0.4, ny);
          ctx.moveTo(nx, ny - iconSize * 0.4);
          ctx.lineTo(nx, ny + iconSize * 0.4);
          ctx.stroke();
        } else if (node.iconType === 2) {
          // Diamond
          ctx.beginPath();
          ctx.moveTo(nx, ny - iconSize * 0.5);
          ctx.lineTo(nx + iconSize * 0.4, ny);
          ctx.lineTo(nx, ny + iconSize * 0.5);
          ctx.lineTo(nx - iconSize * 0.4, ny);
          ctx.closePath();
          ctx.stroke();
        } else {
          // Triangle
          ctx.beginPath();
          ctx.moveTo(nx, ny - iconSize * 0.5);
          ctx.lineTo(nx + iconSize * 0.4, ny + iconSize * 0.3);
          ctx.lineTo(nx - iconSize * 0.4, ny + iconSize * 0.3);
          ctx.closePath();
          ctx.stroke();
        }
      });

      // Center vortex
      const vortexGradient = ctx.createRadialGradient(cx + mouseOffsetX, cy + mouseOffsetY, 0, cx + mouseOffsetX, cy + mouseOffsetY, 80);
      vortexGradient.addColorStop(0, 'rgba(10, 15, 26, 1)');
      vortexGradient.addColorStop(0.3, 'rgba(20, 10, 30, 0.9)');
      vortexGradient.addColorStop(0.6, 'rgba(40, 10, 30, 0.5)');
      vortexGradient.addColorStop(1, 'rgba(40, 10, 30, 0)');
      ctx.beginPath();
      ctx.arc(cx + mouseOffsetX, cy + mouseOffsetY, 80, 0, Math.PI * 2);
      ctx.fillStyle = vortexGradient;
      ctx.fill();

      // Center spinning lines
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + time * 0.3;
        const r1 = 15;
        const r2 = 35 + Math.sin(time * 2 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(cx + mouseOffsetX + Math.cos(angle) * r1, cy + mouseOffsetY + Math.sin(angle) * r1);
        ctx.lineTo(cx + mouseOffsetX + Math.cos(angle) * r2, cy + mouseOffsetY + Math.sin(angle) * r2);
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.3 + Math.sin(time * 3 + i) * 0.2})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [mousePos]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ zIndex: 2 }}
    />
  );
};
