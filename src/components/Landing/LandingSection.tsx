"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface LandingSectionProps {
  onTextReveal: (revealed: boolean) => void;
}

export default function LandingSection({ onTextReveal }: LandingSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const perspectiveRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const floatElementsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    if (!containerRef.current || !perspectiveRef.current || !revealRef.current) return;

    const isMobile = window.innerWidth <= 768;
    const distance = isMobile ? 180 : 400;

        // 1. Perspective layout animation – moves content behind AI obstruction on scroll
    gsap.to(perspectiveRef.current, {
      y: -distance,
      scale: isMobile ? 0.9 : 0.8,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // 2. Parallax floating obstruction elements
    floatElementsRef.current.forEach((el, i) => {
      if (!el) return;
      const dir = el.getAttribute("data-dir") === "left" ? -1 : 1;
      gsap.set(el, { opacity: 1, scale: 1 });
      gsap.to(el, {
        x: dir * distance,
        rotation: dir * (18 + i * 4),
        opacity: 0,
        scale: 0.75,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "40% top",
          scrub: 1.2,
        },
      });
    });

    // 3. Landing Text Card Reveal (static, will be revealed after scroll)
    gsap.set(revealRef.current, {
      opacity: 1,
      visibility: "visible",
      scale: 1,
      filter: "blur(0px)",
    });
    revealRef.current?.classList.add("is-visible");
    onTextReveal(true);
  }, { scope: containerRef });

  const floatItems = [
    { type: "chip", text: "01001110", dir: "left" as const, class: "el-chip" },
    { type: "hologram", text: "", dir: "right" as const, class: "el-hologram" },
    { type: "gear", text: "", dir: "left" as const, class: "el-gear" },
    { type: "circuit", text: "", dir: "right" as const, class: "el-circuit" },
    { type: "robot-arm", text: "", dir: "left" as const, class: "el-robot-arm" },
    { type: "neural", text: "", dir: "right" as const, class: "el-neural" },
    { type: "code", text: "def neural():", dir: "left" as const, class: "el-code-block" },
    { type: "hex", text: "", dir: "right" as const, class: "el-hex" },
    { type: "data", text: "", dir: "left" as const, class: "el-data" },
    { type: "satellite", text: "", dir: "right" as const, class: "el-satellite" },
    { type: "dna", text: "", dir: "left" as const, class: "el-dna" },
    { type: "matrix", text: "AI", dir: "right" as const, class: "el-matrix" },
  ];

  return (
    <section ref={containerRef} id="landing" className="section section-landing min-h-screen min-h-[100dvh] p-0 overflow-hidden perspective-[1200px] mt-8" data-section="landing">
      <div
        ref={perspectiveRef}
        className="landing-perspective relative w-full h-screen h-[100dvh] flex items-center justify-center pt-[calc(var(--nav-h)+2rem)] pb-12 transform-style-preserve-3d"
      >
        {/* Parallax AI obstruction layer */}
        <div className="ai-obstruction-layer absolute inset-0 z-10 pointer-events-none">
          {floatItems.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => {
                if (el) floatElementsRef.current[idx] = el;
              }}
              className={`float-element ${item.class}`}
              data-dir={item.dir}
            >
              {item.type === "code" ? (
                <pre className="font-mono text-[0.65rem] text-cyan">{item.text}</pre>
              ) : (
                <span className="font-mono text-[0.65rem] text-cyan">{item.text}</span>
              )}
            </div>
          ))}
        </div>

        {/* Core welcome text reveal */}
        <div
          ref={revealRef}
          id="landing-reveal"
          className="landing-reveal relative z-5 text-center p-8 max-w-[900px] mx-auto scale-[0.6] opacity-0 invisible blur-[12px] pointer-events-none will-change-transform mt-8"
        >
          <p className="landing-welcome font-mono text-[clamp(0.75rem,2vw,0.9rem)] tracking-[6px] uppercase text-cyan mb-2">
            Welcome to Sejal&apos;s Portfolio
          </p>
          <h1 className="landing-title font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-[1.05] mb-6">
            <span className="title-line block">Sejal</span>
            <span className="title-line accent block bg-clip-text text-transparent bg-gradient-to-r from-cyan via-purple to-pink filter drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              AI Engineer
            </span>
          </h1>
          <p className="landing-summary text-[clamp(1rem,2.5vw,1.25rem)] text-text-muted max-w-[600px] mx-auto mb-8 leading-relaxed">
            Crafting intelligent systems at the intersection of AI, robotics, and human experience.
            <br />
            Building tomorrow&apos;s digital worlds — one neural pathway at a time.
          </p>
          <a href="#experience" className="cta-holo">
            <span>Enter the Neural Network</span>
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path
                fill="currentColor"
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
              />
            </svg>
          </a>
        </div>

        {/* Bottom bounce indicator */}
        <div className="scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[0.7rem] tracking-[2px] text-text-muted z-5 animate-float-hint" aria-hidden="true">
          <span>Scroll to dive deeper</span>
          <div className="scroll-arrow w-5 h-5 border-r-2 border-b-2 border-cyan rotate-45 animate-arrow-bounce"></div>
        </div>
      </div>
    </section>
  );
}
