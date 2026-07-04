"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AIGate } from "@/components/LandingBg/AIGate";
import { CircuitOverlay } from "@/components/LandingBg/CircuitOverlay";
import { CloudOverlay } from "@/components/LandingBg/CloudOverlay";
import { RadialCanvas } from "@/components/LandingBg/RadialCanvas";
import { ScanLines } from "@/components/LandingBg/ScanLines";

if (globalThis.window !== undefined) {
  gsap.registerPlugin(ScrollTrigger);
}

interface LandingSectionProps {
  readonly onTextReveal: (revealed: boolean) => void;
  readonly onLandingComplete?: (complete: boolean) => void;
}

export default function LandingSection({ onTextReveal, onLandingComplete }: LandingSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const staticMousePos = useRef({ x: 0.5, y: 0.5 });
  const revealTriggeredRef = useRef(false);
  const [doorOpenProgress, setDoorOpenProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const contentReveal = Math.max(0, Math.min(1, (doorOpenProgress - 0.18) / 0.62));
  const contentVisible = contentReveal >= 0.98;

  useEffect(() => {
    if (contentVisible && !revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      onTextReveal(true);
      onLandingComplete?.(true);
      return;
    }

    if (!contentVisible) {
      revealTriggeredRef.current = false;
      onLandingComplete?.(false);
    }
  }, [contentVisible, onLandingComplete, onTextReveal]);

  useEffect(() => {
    const updateIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    updateIsMobile();
    window.addEventListener("resize", updateIsMobile);

    return () => window.removeEventListener("resize", updateIsMobile);
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;

    const doorTrigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=140%",
      pin: true,
      pinSpacing: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        setDoorOpenProgress(self.progress);
      },
      onEnter: () => setDoorOpenProgress(0),
      onEnterBack: () => setDoorOpenProgress(0),
      onLeave: () => setDoorOpenProgress(1),
      onLeaveBack: () => setDoorOpenProgress(0),
    });

    return () => {
      doorTrigger.kill();
    };
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="landing"
      className="section section-landing relative isolate min-h-screen min-h-[100dvh] p-0 overflow-hidden mt-7"
      data-section="landing"
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {!contentVisible && (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.08)_0%,rgba(3,7,18,0)_48%),radial-gradient(ellipse_at_50%_20%,rgba(168,85,247,0.08)_0%,transparent_45%)]" />
            <CloudOverlay mousePos={staticMousePos.current} />
            <RadialCanvas mousePos={staticMousePos.current} />
            <CircuitOverlay mousePos={staticMousePos.current} />
            <AIGate mousePos={staticMousePos.current} openProgress={doorOpenProgress} />
            <ScanLines />
          </>
        )}
      </div>

      <div className="relative z-10 w-full h-screen h-[100dvh] flex items-center justify-center pt-[calc(var(--nav-h)+1rem)] md:pt-[calc(var(--nav-h)+2rem)] pb-8 md:pb-12 px-3 sm:px-4">
       
        <div
          ref={revealRef}
          id="landing-reveal"
          className="landing-reveal relative text-center p-4 sm:p-6 md:p-8 max-w-[min(900px,92vw)] mx-auto pointer-events-none will-change-transform mt-4 md:mt-8"
          style={{
            opacity: contentReveal,
            visibility: contentReveal > 0.02 ? "visible" : "hidden",
            transform: `translateY(${(1 - contentReveal) * (isMobile ? 12 : 18)}px) scale(${(isMobile ? 0.82 : 0.9) + contentReveal * (isMobile ? 0.13 : 0.1)})`,
            filter: `blur(${(1 - contentReveal) * 12}px)`,
          }}
        >
          <p className="landing-welcome font-mono text-[clamp(0.6rem,2vw,0.9rem)] md:text-[clamp(0.75rem,2vw,0.9rem)] tracking-[4px] md:tracking-[6px] uppercase text-cyan mb-2">
            Welcome to Sejal&apos;s Portfolio
          </p>
          <h1 className="landing-title font-display text-[clamp(2rem,10vw,5.5rem)] md:text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-[0.98] md:leading-[1.05] mb-4 md:mb-6">
            <span className="title-line block">Sejal</span>
            <span className="title-line accent block bg-clip-text text-transparent bg-gradient-to-r from-cyan via-purple to-pink filter drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              Software Developer & AI Enthusiast
            </span>
          </h1>
          <p className="landing-summary text-[clamp(0.9rem,3vw,1.25rem)] md:text-[clamp(1rem,2.5vw,1.25rem)] text-text-muted max-w-[92vw] md:max-w-[600px] mx-auto mb-6 md:mb-8 leading-relaxed">
            Crafting intelligent systems at the intersection of AI, robotics, and human experience.
            <br />
            Building tomorrow&apos;s digital worlds — one neural pathway at a time.
          </p>
          <a href="#experience" className="cta-holo scale-90 md:scale-100 origin-center">
            <span></span>
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path
                fill="currentColor"
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
              />
            </svg>
          </a>
        </div>

        <div className="scroll-hint absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[0.6rem] md:text-[0.7rem] tracking-[2px] text-text-muted z-5 animate-float-hint" aria-hidden="true">
          <span>Scroll to dive deeper</span>
          <div className="scroll-arrow w-4 h-4 md:w-5 md:h-5 border-r-2 border-b-2 border-cyan rotate-45 animate-arrow-bounce"></div>
        </div>
      </div>
    </section>
  );
}
