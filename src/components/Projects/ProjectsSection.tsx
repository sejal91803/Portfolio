"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

interface ProjectsSectionProps {
  readonly robotRef: React.RefObject<HTMLDivElement | null>;
  readonly onSectionActive: (section: string) => void;
  readonly showRobotMessage: (text: string, duration?: number) => void;
}

const projectsData = [
  {
    icon: "🧠",
    title: "NeuralVision",
    desc: "Real-time object detection system using YOLOv8 with custom training on edge devices.",
  },
  {
    icon: "🤖",
    title: "RoboAssist AI",
    desc: "Conversational robot assistant with gesture recognition and natural language understanding.",
  },
  {
    icon: "⚡",
    title: "QuantumPredict",
    desc: "Predictive analytics platform leveraging ensemble models for financial forecasting.",
  },
  {
    icon: "🌐",
    title: "HoloWeb AR",
    desc: "WebXR experience bringing holographic interfaces to browsers with Three.js.",
  },
  {
    icon: "🔐",
    title: "CyberShield ML",
    desc: "Anomaly detection for network security using autoencoders and real-time threat alerts.",
  },
];

const projectIntroList = [
  "Project line stop 1 - NeuralVision: real-time eyes for machines.",
  "Project line stop 2 - RoboAssist AI: conversation meets robotics.",
  "Project line stop 3 - QuantumPredict: ensemble intelligence forecasting.",
  "Project line stop 4 - HoloWeb AR: holographic web interfaces.",
  "Project line stop 5 - CyberShield ML: neural network security.",
];

export default function ProjectsSection({
  robotRef,
  onSectionActive,
  showRobotMessage,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const projectNodesRef = useRef<HTMLElement[]>([]);

  const lastProjectAnnounced = useRef<number>(-1);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const sectionTrigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 65%",
      onEnter: () => {
        onSectionActive("projects");
        showRobotMessage("Project line loading. Stay close and I’ll walk you through each stop.", 7000);
        lastProjectAnnounced.current = -1;
      },
      onEnterBack: () => {
        onSectionActive("projects");
      },
      onLeaveBack: () => {
        const robot = robotRef.current;
        if (robot) {
          robot.classList.remove("on-road", "hidden");
        }
        lastProjectAnnounced.current = -1;
      },
    });

    const nodeTriggers = projectNodesRef.current.map((node, index) => {
      if (!node) return null;

      return ScrollTrigger.create({
        trigger: node,
        start: "top 82%",
        toggleActions: "play none none reverse",
        onEnter: () => {
          if (lastProjectAnnounced.current < index) {
            lastProjectAnnounced.current = index;
            showRobotMessage(projectIntroList[index], 5000);
          }
        },
      });
    }).filter((trigger): trigger is ScrollTrigger => Boolean(trigger));

    const currentWindow = globalThis.window;
    if (!currentWindow) return () => {
      sectionTrigger.kill();
      nodeTriggers.forEach((trigger) => trigger.kill());
    };

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    currentWindow.addEventListener("resize", handleResize);

    return () => {
      sectionTrigger.kill();
      nodeTriggers.forEach((trigger) => trigger.kill());
      currentWindow.removeEventListener("resize", handleResize);
    };
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="projects"
      className="section section-projects w-full flex flex-col justify-center items-center py-16 px-4"
      data-section="projects"
    >
      <div className="section-header text-center mb-10 w-full max-w-[900px]">
        <span className="section-tag font-mono text-[.7rem] tracking-[3px] text-purple block mb-2">{"// PROJECT_LINE"}</span>
        <h2 className="font-display text-[clamp(1.8rem,5vw,3rem)] font-bold bg-clip-text text-transparent bg-gradient-to-r from-text via-cyan to-text mb-2">
          Project Line
        </h2>
        <p className="section-sub text-text-muted text-[1.1rem]">Five stops arranged on a clean vertical rail</p>
      </div>

      <div className="relative w-full max-w-[1100px] mx-auto">
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 hidden md:block w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan/60 to-transparent" />
          <div className="absolute left-1/2 top-0 bottom-0 hidden md:flex -translate-x-1/2 flex-col items-center justify-between py-10 pointer-events-none">
            {projectsData.map((project) => (
              <span
                key={`${project.title}-dot`}
                className="h-4 w-4 rounded-full bg-cyan shadow-[0_0_18px_rgba(34,211,238,0.8)]"
              />
            ))}
          </div>

          <div className="relative space-y-8 md:space-y-0 md:py-4">
            {projectsData.map((project, idx) => {
              const isLeft = idx % 2 === 0;
              const isCenter = idx === 2;
              let cardPlacementClass = "md:col-start-3 md:justify-self-start";

              if (isCenter) {
                cardPlacementClass = "md:col-span-3 md:justify-self-center";
              } else if (isLeft) {
                cardPlacementClass = "md:col-start-1 md:justify-self-end";
              }

              return (
                <article
                  key={project.title}
                  ref={(el) => {
                    if (el) projectNodesRef.current[idx] = el;
                  }}
                  className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 md:gap-8 py-2 md:py-10"
                  data-project={idx}
                >
                  <div className={`order-2 md:order-none ${cardPlacementClass}`}>
                    <div className="project-card w-full md:w-[min(360px,92vw)] bg-glass backdrop-blur-[16px] border border-glass-border rounded-xl p-6 hover:shadow-glow-cyan hover:border-cyan transition-all duration-300">
                      <div className="project-icon text-[2rem] mb-2">{project.icon}</div>
                      <h3 className="font-display text-[1.1rem] font-bold text-cyan mb-2">{project.title}</h3>
                      <p className="text-text-muted text-[.9rem] mb-4 leading-relaxed">{project.desc}</p>
                      <div className="project-links flex gap-4">
                        <button
                          type="button"
                          className="font-mono text-[0.7rem] px-3.5 py-1.5 border border-purple/35 rounded text-purple hover:bg-purple/35 hover:text-text hover:shadow-glow-purple transition-all duration-300"
                          aria-label={`View ${project.title}`}
                        >
                          Demo
                        </button>
                        <button
                          type="button"
                          className="font-mono text-[0.7rem] px-3.5 py-1.5 border border-purple/35 rounded text-purple hover:bg-purple/35 hover:text-text hover:shadow-glow-purple transition-all duration-300"
                          aria-label={`${project.title} source code`}
                        >
                          Code
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:flex md:col-start-2 md:justify-center md:order-none">
                    <span className="h-4 w-4 rounded-full bg-cyan shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                  </div>

                  <div className="hidden md:block md:order-none" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
