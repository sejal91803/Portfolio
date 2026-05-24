"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface EducationSectionProps {
  onSectionActive: (section: string) => void;
}

interface LineCoordinates {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const educationNodes = [
  {
    degree: "M.S. Artificial Intelligence",
    school: "Stanford University",
    year: "2020 — 2022",
    detail: "Thesis on multi-modal learning. GPA 3.9/4.0",
    nodeX: 50,
    nodeY: 15,
  },
  {
    degree: "B.Tech Computer Science",
    school: "IIT Bombay",
    year: "2016 — 2020",
    detail: "Specialization in ML & Robotics. Dean's List",
    nodeX: 20,
    nodeY: 45,
  },
  {
    degree: "Certification",
    school: "Deep Learning Specialization",
    year: "2019",
    detail: "Coursera — Andrew Ng. Neural Networks & CNNs",
    nodeX: 75,
    nodeY: 55,
  },
  {
    degree: "Research Program",
    school: "MIT CSAIL Summer",
    year: "2018",
    detail: "Human-robot interaction research fellowship",
    nodeX: 45,
    nodeY: 80,
  },
];

export default function EducationSection({ onSectionActive }: EducationSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const constellationRef = useRef<HTMLDivElement | null>(null);
  const nodesRef = useRef<HTMLElement[]>([]);

  const [lines, setLines] = useState<LineCoordinates[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  // Calculates connections dynamically based on current client size
  const updatePaths = () => {
    const container = constellationRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const mobileView = window.innerWidth <= 768;
    setIsMobile(mobileView);

    if (mobileView) {
      setLines([]);
      return;
    }

    const calculatedPoints = educationNodes.map((node) => ({
      x: (node.nodeX / 100) * width,
      y: (node.nodeY / 100) * height,
    }));

    const nextLines: LineCoordinates[] = [];
    for (let i = 0; i < calculatedPoints.length - 1; i++) {
      nextLines.push({
        x1: calculatedPoints[i].x,
        y1: calculatedPoints[i].y,
        x2: calculatedPoints[i + 1].x,
        y2: calculatedPoints[i + 1].y,
      });
    }

    setLines(nextLines);
  };

  useEffect(() => {
    updatePaths();

    window.addEventListener("resize", updatePaths);
    return () => {
      window.removeEventListener("resize", updatePaths);
    };
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;

    // ScrollTrigger to activate section
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 60%",
      end: "bottom 60%",
      onEnter: () => {
        onSectionActive("education");
      },
      onEnterBack: () => {
        onSectionActive("education");
      },
    });

    // Elastic pop-up reveal of constellation nodes
    nodesRef.current.forEach((node, i) => {
      if (!node) return;
      gsap.from(node, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "elastic.out(1, 0.6)",
        scrollTrigger: {
          trigger: node,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="education"
      className="section section-education min-h-screen min-h-[calc(100dvh-var(--nav-h))] flex flex-col justify-center items-center py-16 px-4"
      data-section="education"
    >
      <div className="section-header text-center mb-10 w-full max-w-[900px]">
        <span className="section-tag font-mono text-[0.7rem] tracking-[3px] text-purple block mb-2">// KNOWLEDGE_GRAPH</span>
        <h2 className="font-display text-[clamp(1.8rem,5vw,3rem)] font-bold bg-clip-text text-transparent bg-gradient-to-r from-text via-cyan to-text mb-2">
          Learning Constellation
        </h2>
        <p className="section-sub text-text-muted text-[1.1rem]">Nodes of academic excellence in the AI universe</p>
      </div>

      <div
        ref={constellationRef}
        id="edu-constellation"
        className="edu-constellation relative w-full max-w-[900px] mx-auto min-h-[480px] h-[55vh] max-h-[580px] md:h-auto md:min-h-0 md:max-h-none md:flex md:flex-col md:gap-8"
      >
        {/* Dynamic connection lines overlay */}
        {!isMobile && (
          <svg className="edu-paths absolute inset-0 w-full h-full z-1 pointer-events-none" aria-hidden="true">
            {lines.map((line, idx) => (
              <line
                key={idx}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                className="stroke-cyan stroke-1 opacity-30 stroke-dasharray-[6,4]"
                style={{ strokeDasharray: "6 4" }}
              />
            ))}
          </svg>
        )}

        {/* Nodes */}
        {educationNodes.map((node, idx) => (
          <article
            key={idx}
            ref={(el) => {
              if (el) nodesRef.current[idx] = el;
            }}
            className="edu-node absolute z-2 opacity-0 md:relative md:inset-auto md:transform-none md:mx-auto md:w-[90%] md:mb-6"
            style={
              !isMobile
                ? {
                    left: `${node.nodeX}%`,
                    top: `${node.nodeY}%`,
                    transform: "translate(-50%, -50%)",
                  }
                : {}
            }
            data-node={idx}
          >
            <div className="edu-structure relative p-5 px-6 min-w-[200px] max-w-[280px] md:max-w-none bg-glass backdrop-blur-[14px] border border-glass-border rounded-xl text-center hover:scale-105 hover:shadow-glow-cyan hover:border-cyan transition-all duration-300">
              <div className="structure-glow absolute inset-[-20px] bg-radial-gradient z-[-1] animate-pulse-glow" style={{ background: "radial-gradient(circle, var(--cyan-dim), transparent 70%)" }}></div>
              <span className="edu-degree font-mono text-[0.65rem] text-purple tracking-[1px] uppercase block">
                {node.degree}
              </span>
              <h3 className="font-display text-[1rem] font-semibold my-1 text-cyan">{node.school}</h3>
              <p className="edu-year text-[0.85rem] text-text-muted mb-1">{node.year}</p>
              <p className="edu-detail text-[0.8rem] text-text-muted leading-relaxed">{node.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
