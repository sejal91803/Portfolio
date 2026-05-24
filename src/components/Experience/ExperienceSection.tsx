"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExperienceSectionProps {
  onSectionActive: (section: string) => void;
}

export default function ExperienceSection({ onSectionActive }: ExperienceSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const statsRef = useRef<HTMLSpanElement[]>([]);

  // State values for React-rendered stats to avoid raw DOM manipulation issues
  const [stats, setStats] = useState({
    years: 0,
    projects: 0,
    tech: 0,
  });

  useGSAP(() => {
    if (!containerRef.current) return;

    // 1. ScrollTrigger to activate section
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 65%",
      end: "bottom 65%",
      onEnter: () => {
        onSectionActive("experience");
      },
      onEnterBack: () => {
        onSectionActive("experience");
      },
    });

    // 2. Timeline cards fade-slide in triggers
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.to(card, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: i * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
          onEnter: () => card.classList.add("visible"),
          onLeaveBack: () => card.classList.remove("visible"),
        },
      });
    });

    // 3. Stats numerical count up animation
    const statsTargets = [5, 12, 8];
    const animatedObj = { years: 0, projects: 0, tech: 0 };

    ScrollTrigger.create({
      trigger: "#stats-container",
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(animatedObj, {
          years: statsTargets[0],
          projects: statsTargets[1],
          tech: statsTargets[2],
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            setStats({
              years: Math.round(animatedObj.years),
              projects: Math.round(animatedObj.projects),
              tech: Math.round(animatedObj.tech),
            });
          },
        });
      },
    });
  }, { scope: containerRef });

  const timelineItems = [
    {
      year: "2024 — Present",
      role: "AI Research Engineer",
      company: "Neural Dynamics Labs",
      desc: "Leading deep learning pipelines for autonomous systems. Deployed transformer models achieving 94% accuracy on real-time inference.",
      tags: ["PyTorch", "LLMs", "MLOps"],
    },
    {
      year: "2022 — 2024",
      role: "Machine Learning Developer",
      company: "Quantum Code Systems",
      desc: "Built computer vision modules and NLP chatbots. Reduced processing latency by 40% through model optimization and edge deployment.",
      tags: ["TensorFlow", "CV", "AWS"],
    },
    {
      year: "2020 — 2022",
      role: "Software Engineer Intern",
      company: "CyberForge Technologies",
      desc: "Developed full-stack applications with AI integrations. Contributed to robotic process automation reducing manual workflows by 60%.",
      tags: ["React", "Python", "RPA"],
    },
  ];

  return (
    <section
      ref={containerRef}
      id="experience"
      className="section section-experience min-h-screen min-h-[calc(100dvh-var(--nav-h))] flex flex-col justify-center items-center py-16 px-4 md:px-12"
      data-section="experience"
    >
      <div className="section-header text-center mb-10 w-full max-w-[900px]">
        <span className="section-tag font-mono text-[0.7rem] tracking-[3px] text-purple block mb-2">// EXPERIENCE_LOG</span>
        <h2 className="font-display text-[clamp(1.8rem,5vw,3rem)] font-bold bg-clip-text text-transparent bg-gradient-to-r from-text via-cyan to-text mb-2">
          Neural Career Timeline
        </h2>
        <p className="section-sub text-text-muted text-[1.1rem]">Mission control for professional evolution</p>
      </div>

      <div className="control-room grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-6 w-full max-w-[1100px] mx-auto">
        {/* Main timeline panel */}
        <div className="holo-panel panel-main relative bg-glass backdrop-blur-[16px] border border-glass-border rounded-xl overflow-hidden p-6 md:p-8">
          <div className="panel-scanline absolute inset-0 z-10 pointer-events-none animate-scanline-move"></div>
          <div className="experience-timeline flex flex-col gap-6">
            {timelineItems.map((item, idx) => (
              <article
                key={idx}
                ref={(el) => {
                  if (el) cardsRef.current[idx] = el;
                }}
                className="exp-card relative p-6 bg-cyan/5 border border-cyan/15 rounded-lg border-l-4 border-l-cyan transform -translate-x-10 opacity-0 transition-all hover:border-cyan hover:shadow-glow-cyan overflow-hidden"
                data-index={idx}
              >
                <div className="exp-card-glow absolute inset-[-1px] rounded-lg bg-gradient-to-br from-cyan/35 to-purple/35 opacity-0 z-[-1] transition-opacity duration-300 hover:opacity-100"></div>
                <span className="exp-year font-mono text-[0.7rem] text-cyan tracking-[1px]">{item.year}</span>
                <h3 className="font-display text-[1.2rem] font-semibold mt-1 mb-1 text-text">{item.role}</h3>
                <p className="exp-company text-purple font-semibold text-[0.95rem] mb-2">{item.company}</p>
                <p className="exp-desc text-text-muted text-[0.95rem] mb-4 leading-relaxed">{item.desc}</p>
                <ul className="exp-tags flex flex-wrap gap-2 list-none">
                  {item.tags.map((tag, tagIdx) => (
                    <li
                      key={tagIdx}
                      className="font-mono text-[0.65rem] px-2.5 py-1 border border-purple/35 rounded-full text-purple"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Side stats panel */}
        <div
          id="stats-container"
          className="holo-panel panel-stats flex flex-row lg:flex-col justify-center gap-6 p-6 bg-glass backdrop-blur-[16px] border border-glass-border rounded-xl overflow-hidden"
        >
          <div className="stat-node flex-1 text-center p-4 border border-glass-border rounded-lg bg-cyan/5">
            <span
              ref={(el) => {
                if (el) statsRef.current[0] = el;
              }}
              className="stat-val block font-display text-[2rem] font-extrabold text-cyan shadow-glow-cyan"
            >
              {stats.years}
            </span>
            <span className="stat-label font-mono text-[0.65rem] tracking-[1px] text-text-muted uppercase">Years Exp</span>
          </div>

          <div className="stat-node flex-1 text-center p-4 border border-glass-border rounded-lg bg-cyan/5">
            <span
              ref={(el) => {
                if (el) statsRef.current[1] = el;
              }}
              className="stat-val block font-display text-[2rem] font-extrabold text-cyan shadow-glow-cyan"
            >
              {stats.projects}
            </span>
            <span className="stat-label font-mono text-[0.65rem] tracking-[1px] text-text-muted uppercase">Projects</span>
          </div>

          <div className="stat-node flex-1 text-center p-4 border border-glass-border rounded-lg bg-cyan/5">
            <span
              ref={(el) => {
                if (el) statsRef.current[2] = el;
              }}
              className="stat-val block font-display text-[2rem] font-extrabold text-cyan shadow-glow-cyan"
            >
              {stats.tech}
            </span>
            <span className="stat-label font-mono text-[0.65rem] tracking-[1px] text-text-muted uppercase">Technologies</span>
          </div>
        </div>
      </div>
    </section>
  );
}
