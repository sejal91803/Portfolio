"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectsSectionProps {
  robotRef: React.RefObject<HTMLDivElement | null>;
  onSectionActive: (section: string) => void;
  showRobotMessage: (text: string, duration?: number) => void;
}

const ROAD_VB = { w: 800, h: 2000 };
const PROJECT_T = [0.14, 0.32, 0.50, 0.68, 0.86];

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
  "🛣️ Stop 1 — NeuralVision: real-time eyes for machines.",
  "🛣️ Stop 2 — RoboAssist AI: conversation meets robotics.",
  "🛣️ Stop 3 — QuantumPredict: ensemble intelligence forecasting.",
  "🛣️ Stop 4 — HoloWeb AR: holographic web interfaces.",
  "🛣️ Stop 5 — CyberShield ML: neural network security.",
];

export default function ProjectsSection({
  robotRef,
  onSectionActive,
  showRobotMessage,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const roadSceneRef = useRef<HTMLDivElement | null>(null);
  const roadSvgRef = useRef<SVGSVGElement | null>(null);
  const roadPathRef = useRef<SVGPathElement | null>(null);
  const roadCenterlineRef = useRef<SVGPathElement | null>(null);
  const roadSurfaceRef = useRef<SVGPathElement | null>(null);
  const roadEdgeLeftRef = useRef<SVGPathElement | null>(null);
  const roadEdgeRightRef = useRef<SVGPathElement | null>(null);
  const projectNodesRef = useRef<HTMLElement[]>([]);

  const lastProjectAnnounced = useRef<number>(-1);

  // SVG road geometry helper functions
  const getCenterlineD = (w: number, h: number) => {
    return [
      `M ${w * 0.56} ${h * 0.97}`,
      `C ${w * 0.56} ${h * 0.88}, ${w * 0.12} ${h * 0.84}, ${w * 0.12} ${h * 0.68}`,
      `S ${w * 0.88} ${h * 0.52}, ${w * 0.88} ${h * 0.36}`,
      `S ${w * 0.14} ${h * 0.22}, ${w * 0.14} ${h * 0.12}`,
      `S ${w * 0.86} ${h * 0.06}, ${w * 0.48} ${h * 0.02}`,
    ].join(" ");
  };

  const sampleCenterline = (pathEl: SVGPathElement, t: number) => {
    const len = pathEl.getTotalLength();
    return pathEl.getPointAtLength(len * Math.max(0, Math.min(1, t)));
  };

  const getNormal = (pathEl: SVGPathElement, t: number) => {
    const len = pathEl.getTotalLength();
    const p1 = pathEl.getPointAtLength(len * t);
    const p2 = pathEl.getPointAtLength(len * Math.min(1, t + 0.006));
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const mag = Math.hypot(dx, dy) || 1;
    return { nx: -dy / mag, ny: dx / mag, x: p1.x, y: p1.y };
  };

  const roadHalfWidth = (t: number) => {
    return ROAD_VB.w * 0.24 * (1 - t * 0.85) + 14;
  };

  // Maps coordinates inside SVG to client screen coordinate space
  const mapPointToScene = (svgX: number, svgY: number) => {
    const roadScene = roadSceneRef.current;
    const roadSvg = roadSvgRef.current;
    if (!roadScene || !roadSvg) return { x: 0, y: 0, scale: 1 };

    const sceneRect = roadScene.getBoundingClientRect();
    const vw = ROAD_VB.w;
    const vh = ROAD_VB.h;
    const scale = Math.min(sceneRect.width / vw, sceneRect.height / vh);
    const drawW = vw * scale;
    const drawH = vh * scale;
    const offsetX = sceneRect.left + (sceneRect.width - drawW) / 2;
    const offsetY = sceneRect.top + (sceneRect.height - drawH) / 2;
    const tY = svgY / vh;

    return {
      x: offsetX + svgX * scale,
      y: offsetY + svgY * scale,
      scale: 0.5 + (1 - tY) * 0.65,
    };
  };

  // Coordinates node placement and sizing
  const buildPerspectiveRoad = () => {
    const roadPath = roadPathRef.current;
    if (!roadPath) return;

    const w = ROAD_VB.w;
    const h = ROAD_VB.h;
    const centerD = getCenterlineD(w, h);

    roadPath.setAttribute("d", centerD);
    if (roadCenterlineRef.current) {
      roadCenterlineRef.current.setAttribute("d", centerD);
      const clen = roadCenterlineRef.current.getTotalLength();
      roadCenterlineRef.current.style.strokeDasharray = String(clen);
      roadCenterlineRef.current.style.strokeDashoffset = String(clen);
    }

    const steps = 56;
    const leftPts: string[] = [];
    const rightPts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const { nx, ny, x, y } = getNormal(roadPath, t);
      const hw = roadHalfWidth(t);
      leftPts.push(`${x + nx * hw},${y + ny * hw}`);
      rightPts.push(`${x - nx * hw},${y - ny * hw}`);
    }

    const rightRev = [...rightPts].reverse();
    if (roadSurfaceRef.current) {
      roadSurfaceRef.current.setAttribute("d", `M ${leftPts.join(" L ")} L ${rightRev.join(" L ")} Z`);
    }
    if (roadEdgeLeftRef.current) {
      roadEdgeLeftRef.current.setAttribute("d", `M ${leftPts.join(" L ")}`);
    }
    if (roadEdgeRightRef.current) {
      roadEdgeRightRef.current.setAttribute("d", `M ${rightPts.join(" L ")}`);
    }
  };

  const positionProjectNodes = () => {
    const roadPath = roadPathRef.current;
    const roadScene = roadSceneRef.current;
    if (!roadPath || !roadScene) return;

    const isMobile = window.innerWidth <= 768;

    projectNodesRef.current.forEach((node, i) => {
      if (!node) return;
      const t = PROJECT_T[i];
      const pt = sampleCenterline(roadPath, t);
      const { nx, ny } = getNormal(roadPath, t);
      const side = node.classList.contains("left-node") ? 1 : -1;
      const offset = roadHalfWidth(t) + (isMobile ? 48 : 115);
      const px = pt.x + nx * offset * side;
      const py = pt.y + ny * offset * side;
      const mapped = mapPointToScene(px, py);
      const sceneRect = roadScene.getBoundingClientRect();

      node.style.left = `${mapped.x - sceneRect.left}px`;
      node.style.top = `${mapped.y - sceneRect.top}px`;
      node.setAttribute("data-road-t", String(t));
    });
  };

  useGSAP(() => {
    if (!containerRef.current || !roadPathRef.current) return;

    // Build the SVG geometry first
    buildPerspectiveRoad();
    positionProjectNodes();

    const isMobile = window.innerWidth <= 768;

    // Master ScrollTrigger for Digital Highway
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
      onEnter: () => {
        onSectionActive("projects");
        showRobotMessage("Digital Highway loading! Stay close — I'll introduce each project at every turn.", 7000);
        lastProjectAnnounced.current = -1;
      },
      onUpdate: (self) => {
        const progress = self.progress;

        // 1. Move NEX-7 along the centerline coordinates
        const robot = robotRef.current;
        if (robot && roadPathRef.current) {
          const pt = sampleCenterline(roadPathRef.current, progress);
          const mapped = mapPointToScene(pt.x, pt.y);
          robot.classList.add("on-road");

          gsap.set(robot, {
            left: mapped.x,
            top: mapped.y,
            xPercent: -50,
            yPercent: -50,
            scale: mapped.scale * 1.05,
            opacity: 1,
            rotation: 0,
            overwrite: "auto",
          });

          if (!isMobile) {
            const tangent = getNormal(roadPathRef.current, progress);
            const angle = (Math.atan2(tangent.ny, tangent.nx) * 180) / Math.PI - 90;
            gsap.set(robot, { rotation: angle });
          }
        }

        // 2. Animate-reveal centerline dash trigger
        if (roadCenterlineRef.current) {
          const len = roadCenterlineRef.current.getTotalLength();
          roadCenterlineRef.current.style.strokeDashoffset = String(len * (1 - progress));
        }

        if (roadSurfaceRef.current) {
          roadSurfaceRef.current.style.opacity = String(0.3 + progress * 0.7);
        }

        // 3. Highlight project nodes closer to active scroll location
        let activeIdx = -1;
        for (let i = 0; i < projectNodesRef.current.length; i++) {
          if (progress >= PROJECT_T[i] - 0.04) {
            activeIdx = i;
          }
        }

        projectNodesRef.current.forEach((node, i) => {
          if (!node) return;
          const t = PROJECT_T[i];
          const isActive = i === activeIdx;
          const isPast = i < activeIdx;
          const isUpcoming = i > activeIdx;

          node.classList.remove("active", "visible", "passed");

          if (isUpcoming) {
            node.style.opacity = "0";
            node.style.transform = "translate(-50%, -50%) scale(0.45)";
            return;
          }

          if (isPast) {
            node.classList.add("passed", "visible");
            node.style.opacity = "0.4";
            node.style.transform = "translate(-50%, -50%) scale(0.72)";
            return;
          }

          if (isActive) {
            const approach = Math.min(1, Math.max(0, (progress - (t - 0.06)) / 0.1));
            node.classList.add("active", "visible");
            const scale = 0.65 + approach * 0.4;
            node.style.opacity = String(approach);
            node.style.transform = `translate(-50%, -50%) scale(${scale})`;

            if (approach > 0.85 && lastProjectAnnounced.current < i) {
              lastProjectAnnounced.current = i;
              showRobotMessage(projectIntroList[i], 5000);
            }
          }
        });

        if (progress < 0.04) {
          lastProjectAnnounced.current = -1;
        }
      },
      onLeaveBack: () => {
        const robot = robotRef.current;
        if (robot) {
          robot.classList.remove("on-road");
        }
        lastProjectAnnounced.current = -1;
      },
    });

    const handleResize = () => {
      buildPerspectiveRoad();
      positionProjectNodes();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      trigger.kill();
      window.removeEventListener("resize", handleResize);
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
        <span className="section-tag font-mono text-[0.7rem] tracking-[3px] text-purple block mb-2">// PROJECT_MATRIX</span>
        <h2 className="font-display text-[clamp(1.8rem,5vw,3rem)] font-bold bg-clip-text text-transparent bg-gradient-to-r from-text via-cyan to-text mb-2">
          Digital Highway
        </h2>
        <p className="section-sub text-text-muted text-[1.1rem]">Traverse the zig-zag path of innovation</p>
      </div>

      <div
        ref={roadSceneRef}
        className="road-container relative w-full max-w-[1000px] mx-auto h-[300vh]"
      >
        <div className="road-scene sticky top-[calc(var(--nav-h)+0.5rem)] h-[calc(100vh-var(--nav-h)-1rem)] w-full overflow-visible">
          {/* Scroll Winding Highway SVG */}
          <svg
            ref={roadSvgRef}
            className="road-svg absolute inset-0 w-full h-full z-1 pointer-events-none"
            viewBox="0 0 800 2000"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="roadAsphalt" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#1c1c28" />
                <stop offset="100%" stopColor="#0a0a12" />
              </linearGradient>
              <filter id="roadNeonGlow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path ref={roadSurfaceRef} className="road-surface" fill="url(#roadAsphalt)" stroke="none" />
            <path
              ref={roadEdgeLeftRef}
              className="road-edge"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.5"
            />
            <path
              ref={roadEdgeRightRef}
              className="road-edge"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.5"
            />
            <path
              ref={roadCenterlineRef}
              className="road-centerline text-white"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeDasharray="20 16"
              strokeLinecap="round"
              filter="url(#roadNeonGlow)"
            />
            <path ref={roadPathRef} className="road-path-hidden hidden" fill="none" stroke="transparent" strokeWidth="1" />
          </svg>

          {/* Interactive Project nodes coordinates */}
          <div className="road-track absolute inset-0 z-[3] pointer-events-none">
            {projectsData.map((project, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={idx}
                  ref={(el) => {
                    if (el) projectNodesRef.current[idx] = el;
                  }}
                  className={`project-node absolute w-[min(300px,44vw)] md:w-[min(260px,78vw)] z-4 opacity-0 scale-[0.5] -translate-x-1/2 -translate-y-1/2 will-change-transform ${
                    isLeft ? "left-node" : "right-node"
                  }`}
                  data-project={idx}
                >
                  <div className="project-card holo-card bg-glass backdrop-blur-[16px] border border-glass-border rounded-xl p-6 hover:shadow-glow-cyan hover:border-cyan pointer-events-auto">
                    <div className="project-icon text-[2rem] mb-2">{project.icon}</div>
                    <h3 className="font-display text-[1.1rem] font-bold text-cyan mb-2">{project.title}</h3>
                    <p className="text-text-muted text-[0.9rem] mb-4 leading-relaxed">{project.desc}</p>
                    <div className="project-links flex gap-4">
                      <a
                        href="#"
                        className="font-mono text-[0.7rem] px-3.5 py-1.5 border border-purple/35 rounded text-purple hover:bg-purple/35 hover:text-text hover:shadow-glow-purple transition-all duration-300"
                        aria-label={`View ${project.title}`}
                      >
                        Demo
                      </a>
                      <a
                        href="#"
                        className="font-mono text-[0.7rem] px-3.5 py-1.5 border border-purple/35 rounded text-purple hover:bg-purple/35 hover:text-text hover:shadow-glow-purple transition-all duration-300"
                        aria-label={`${project.title} source code`}
                      >
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
