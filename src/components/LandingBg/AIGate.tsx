import React, { useEffect, useRef } from 'react';

interface AIGateProps {
  mousePos: { x: number; y: number };
  openProgress: number;
}

export const AIGate: React.FC<AIGateProps> = ({ mousePos, openProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef(0);
  const timeRef = useRef(0);
  const openProgressRef = useRef(openProgress);

  useEffect(() => {
    openProgressRef.current = openProgress;
  }, [openProgress]);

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

    const draw = () => { // NOSONAR
      timeRef.current += 0.016;
      const time = timeRef.current;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const mouseOffsetX = (mousePos.x - 0.5) * 20;
      const mouseOffsetY = (mousePos.y - 0.5) * 20;
      const openProgress = openProgressRef.current;
      const isMobile = canvas.width <= 768;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gateRadius = isMobile ? 76 : 100;
      const cxm = cx + mouseOffsetX;
      const cym = cy + mouseOffsetY;
      const alpha = 1 - openProgress * 0.6;

      const drawMetallicRing = (r: number, width: number, opacity: number) => {
        const grad = ctx.createRadialGradient(cxm - r * 0.2, cym - r * 0.2, r * 0.1, cxm, cym, r + width);
        grad.addColorStop(0, `rgba(224, 192, 104, ${opacity})`);
        grad.addColorStop(0.3, `rgba(139, 109, 63, ${opacity})`);
        grad.addColorStop(0.6, `rgba(107, 76, 42, ${opacity})`);
        grad.addColorStop(0.85, `rgba(61, 46, 26, ${opacity})`);
        grad.addColorStop(1, `rgba(26, 18, 8, ${opacity})`);
        ctx.beginPath();
        ctx.arc(cxm, cym, r + width / 2, 0, Math.PI * 2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = width;
        ctx.stroke();
      };

      const drawBolts = () => {
        const boltCount = 16;

        for (let i = 0; i < boltCount; i++) {
          const angle = (i / boltCount) * Math.PI * 2;
          const bx = cxm + Math.cos(angle) * (gateRadius + 20);
          const by = cym + Math.sin(angle) * (gateRadius + 20);

          ctx.beginPath();
          ctx.arc(bx, by, 5, 0, Math.PI * 2);
          const boltGrad = ctx.createRadialGradient(bx - 2, by - 2, 1, bx, by, 5);
          boltGrad.addColorStop(0, `rgba(224, 192, 104, ${alpha})`);
          boltGrad.addColorStop(0.5, `rgba(139, 109, 63, ${alpha})`);
          boltGrad.addColorStop(1, `rgba(61, 46, 26, ${alpha})`);
          ctx.fillStyle = boltGrad;
          ctx.fill();
          ctx.strokeStyle = `rgba(26, 18, 8, ${alpha * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          for (let h = 0; h < 6; h++) {
            const ha = (h / 6) * Math.PI * 2;
            const hx = bx + Math.cos(ha) * 2;
            const hy = by + Math.sin(ha) * 2;
            if (h === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(61, 46, 26, ${alpha * 0.8})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      };

      const drawDoorSide = (side: "left" | "right") => {
        const slideDirection = side === "left" ? -1 : 1;
        const doorCenterX = cxm + slideDirection * slideDistance;
        const startAngle = side === "left" ? Math.PI * 0.5 + gapAngle : Math.PI * 1.5 + gapAngle;
        const endAngle = side === "left" ? Math.PI * 1.5 - gapAngle : Math.PI * 0.5 - gapAngle;
        const gradient = side === "left"
          ? ctx.createLinearGradient(-gateRadius, 0, 0, 0)
          : ctx.createLinearGradient(0, 0, gateRadius, 0);

        ctx.save();
        ctx.translate(doorCenterX, cym);

        ctx.beginPath();
        ctx.arc(0, 0, gateRadius - 2, startAngle, endAngle);
        ctx.closePath();

        if (side === "left") {
          gradient.addColorStop(0, `rgba(61, 46, 26, ${alpha * 0.95})`);
          gradient.addColorStop(0.5, `rgba(107, 76, 42, ${alpha * 0.9})`);
          gradient.addColorStop(1, `rgba(139, 109, 63, ${alpha * 0.85})`);
        } else {
          gradient.addColorStop(0, `rgba(139, 109, 63, ${alpha * 0.85})`);
          gradient.addColorStop(0.5, `rgba(107, 76, 42, ${alpha * 0.9})`);
          gradient.addColorStop(1, `rgba(61, 46, 26, ${alpha * 0.95})`);
        }

        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = `rgba(184, 148, 79, ${alpha * 0.7})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        for (let i = 1; i <= 3; i++) {
          const r = (gateRadius - 2) * (i / 4);
          ctx.beginPath();
          ctx.arc(0, 0, r, startAngle, endAngle);
          ctx.strokeStyle = `rgba(184, 148, 79, ${alpha * 0.3})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        for (let i = 0; i <= 4; i++) {
          const angle = startAngle + (Math.PI - gapAngle * 2) * (i / 4);
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * 8, Math.sin(angle) * 8);
          ctx.lineTo(Math.cos(angle) * (gateRadius - 2), Math.sin(angle) * (gateRadius - 2));
          ctx.strokeStyle = `rgba(184, 148, 79, ${alpha * 0.4})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        const edgeY1 = Math.sin(startAngle) * (gateRadius - 2);
        const edgeY2 = Math.sin(endAngle) * (gateRadius - 2);
        ctx.beginPath();
        ctx.moveTo(0, edgeY1);
        ctx.lineTo(0, edgeY2);
        ctx.strokeStyle = `rgba(224, 192, 104, ${alpha * 0.6})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();
      };

      const drawOuterRing = () => {
        const outerRingRadius = gateRadius + (isMobile ? 18 : 26);
        const outerSpokeCount = isMobile ? 10 : 12;
        const ringSpinSpeed = 0.18 - openProgress * 0.12;

        for (let i = 0; i < outerSpokeCount; i++) {
          const angle = (i / outerSpokeCount) * Math.PI * 2 + time * ringSpinSpeed;
          const r1 = outerRingRadius - 4;
          const r2 = outerRingRadius + 10;

          ctx.beginPath();
          ctx.moveTo(cxm + Math.cos(angle) * r1, cym + Math.sin(angle) * r1);
          ctx.lineTo(cxm + Math.cos(angle) * r2, cym + Math.sin(angle) * r2);
          ctx.strokeStyle = `rgba(184, 148, 79, ${alpha * 0.5})`;
          ctx.lineWidth = 4;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(cxm + Math.cos(angle) * r1, cym + Math.sin(angle) * r1);
          ctx.lineTo(cxm + Math.cos(angle) * r2, cym + Math.sin(angle) * r2);
          ctx.strokeStyle = `rgba(224, 192, 104, ${alpha * 0.25})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        for (let i = 0; i < outerSpokeCount; i++) {
          const angle = (i / outerSpokeCount) * Math.PI * 2 + time * ringSpinSpeed;
          const capX = cxm + Math.cos(angle) * (outerRingRadius + 10);
          const capY = cym + Math.sin(angle) * (outerRingRadius + 10);

          ctx.beginPath();
          ctx.arc(capX, capY, 4, 0, Math.PI * 2);
          const capGrad = ctx.createRadialGradient(capX - 1.5, capY - 1.5, 0.5, capX, capY, 4);
          capGrad.addColorStop(0, `rgba(224, 192, 104, ${alpha})`);
          capGrad.addColorStop(0.5, `rgba(139, 109, 63, ${alpha})`);
          capGrad.addColorStop(1, `rgba(61, 46, 26, ${alpha})`);
          ctx.fillStyle = capGrad;
          ctx.fill();
        }
      };

      const drawSplitText = () => {
        const textSlide = openProgress * 60;

        ctx.save();
        ctx.font = `bold ${isMobile ? 48 : 74 - openProgress * 8}px monospace`;
        ctx.textBaseline = 'middle';

        ctx.textAlign = 'right';
        ctx.fillStyle = `rgba(224, 192, 104, ${alpha * 0.9})`;
        ctx.fillText('A', cxm - (isMobile ? 12 : 18) - textSlide, cym);

        ctx.textAlign = 'left';
        ctx.fillStyle = `rgba(224, 192, 104, ${alpha * 0.9})`;
        ctx.fillText('I', cxm + (isMobile ? 12 : 18) + textSlide, cym);

        ctx.restore();
      };

      const drawOpeningEffects = () => {
        if (openProgress > 0.1) {
          const beamGrad = ctx.createRadialGradient(cxm, cym, 0, cxm, cym, gateRadius * 2.5);
          beamGrad.addColorStop(0, `rgba(224, 192, 104, ${openProgress * 0.25})`);
          beamGrad.addColorStop(0.3, `rgba(184, 148, 79, ${openProgress * 0.1})`);
          beamGrad.addColorStop(1, 'rgba(184, 148, 79, 0)');
          ctx.beginPath();
          ctx.arc(cxm, cym, gateRadius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = beamGrad;
          ctx.fill();
        }

        if (openProgress > 0.2) {
          const particleCount = Math.floor(openProgress * 15);
          for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = gateRadius + Math.random() * openProgress * 80;
            const px = cxm + Math.cos(angle) * dist;
            const py = cym + Math.sin(angle) * dist;
            const size = 0.5 + Math.random() * 1.5;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(184, 148, 79, ${openProgress * 0.5 * Math.random()})`;
            ctx.fill();
          }
        }
      };

      // --- OUTER FRAME ---
      drawMetallicRing(gateRadius + 20, 12, alpha * 0.9);
      drawMetallicRing(gateRadius + 14, 4, alpha * 0.7);
      drawMetallicRing(gateRadius, 8, alpha);
      drawMetallicRing(gateRadius - 12, 4, alpha * 0.8);
      drawBolts();

      // --- SLIDING DOORS ---
      const gapAngle = 0.08;
      const slideDistance = openProgress * 120;

      drawDoorSide("left");
      drawDoorSide("right");
      drawOuterRing();
      drawSplitText();
      drawOpeningEffects();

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
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    />
  );
};
