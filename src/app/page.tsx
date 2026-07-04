"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Navbar from "@/components/Navigation/Navbar";
import RobotGuide from "@/components/Guide/RobotGuide";
import LandingSection from "@/components/Landing/LandingSection";
import ExperienceSection from "@/components/Experience/ExperienceSection";
import ProjectsSection from "@/components/Projects/ProjectsSection";
import EducationSection from "@/components/Education/EducationSection";
import ContactSection from "@/components/Contact/ContactSection";

if (globalThis["window"] !== undefined) {
  gsap.registerPlugin(ScrollTrigger);
}

const robotDialogue = {
  landing: "Hi! I'm NEX-7, your guide. Scroll down — I'll clear the AI clutter and reveal Sejal's portfolio!",
  landingReveal: "There it is! Welcome to Sejal's world. Follow me to the next sector.",
  experience: "Mission control ahead. I'll walk you through Sejal's career timeline.",
  projects: "Digital Highway loading! Stay close — I'll introduce each project at every turn.",
  education: "Entering the Knowledge Constellation. Academic nodes activating...",
  contact: "Final stop! I'll help you send a transmission to Sejal.",
};

export default function Home() {
  const robotRef = useRef<HTMLDivElement | null>(null);

  const [activeSection, setActiveSection] = useState("landing");
  const [landingComplete, setLandingComplete] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [robotMessage, setRobotMessage] = useState("Initializing neural guide...");
  const [isSpeechVisible, setIsSpeechVisible] = useState(false);
  const [guideMode, setGuideMode] = useState(true);

  const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showRobotMessage = (text: string, duration = 6000, keepVisible = false) => {
    setRobotMessage(text);
    setIsSpeechVisible(true);
    setGuideMode(true);

    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current);
    }

    if (!keepVisible) {
      speechTimeoutRef.current = setTimeout(() => {
        setIsSpeechVisible(false);
      }, duration);
    }
  };

  const handleSectionActive = (section: string) => {
    setActiveSection(section);
  };

  useEffect(() => {
    const updateIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    updateIsMobile();
    window.addEventListener("resize", updateIsMobile);

    return () => window.removeEventListener("resize", updateIsMobile);
  }, []);

  // Helper to coordinate robot guide position changes
  const positionRobot = (x: string, y: string, scale = 1, opacity = 1, rotation = 0, duration = 0.9) => {
    const robot = robotRef.current;
    if (!robot) return;

    gsap.to(robot, {
      left: x,
      top: y,
      scale,
      xPercent: -50,
      yPercent: -50,
      opacity,
      rotation,
      duration,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  // Initialize landing position for the guide robot
  const setRobotLandingGuide = (isMobile: boolean) => {
    const robot = robotRef.current;
    if (!robot) return;

    gsap.set(robot, {
      left: isMobile ? "14%" : "18%",
      top: isMobile ? "58%" : "54%",
      xPercent: -50,
      yPercent: -50,
      scale: isMobile ? 1.15 : 1.25,
      opacity: 1,
      rotation: 0,
    });
    robot.classList.remove("on-road", "hidden");
    setGuideMode(true);
  };

  const shouldShowChrome = landingComplete;
  const shouldShowRobot = !isMobile || activeSection === "projects";

  useEffect(() => {
    if (!landingComplete) return;

    const greetingTimer = setTimeout(() => {
      showRobotMessage(robotDialogue.landing, 9000, true);
    }, 800);

    return () => {
      clearTimeout(greetingTimer);
    };
  }, [landingComplete]);

  useGSAP(() => {
    const isMobile = window.innerWidth <= 768;

    // Set initial position on client-side mount
    setRobotLandingGuide(isMobile);

    // 1. Landing Sector Scroll trigger: animates NEX-7 slightly as we scroll down the landing page
    ScrollTrigger.create({
      trigger: "#landing",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;
        // Don't reposition if we've moved onto the projects highway
        if (robotRef.current && !robotRef.current.classList.contains("on-road")) {
          gsap.set(robotRef.current, {
            left: isMobile ? `${14 - p * 6}%` : `${18 - p * 8}%`,
            top: isMobile ? `${58 - p * 8}%` : `${54 - p * 6}%`,
            xPercent: -50,
            yPercent: -50,
            scale: (isMobile ? 1.15 : 1.25) - p * 0.15,
            opacity: 1,
          });
        }
      },
    });

    // 2. Experience Section: moves robot to the left-side timeline coordinate
    ScrollTrigger.create({
      trigger: "#experience",
      start: "top 65%",
      onEnter: () => {
        handleSectionActive("experience");
        if (robotRef.current) {
          robotRef.current.classList.remove("on-road");
        }
        showRobotMessage(robotDialogue.experience, 6000);
        positionRobot(isMobile ? "4%" : "2%", "42%", isMobile ? 1.1 : 1.2);
      },
      onEnterBack: () => {
        handleSectionActive("experience");
        if (robotRef.current) {
          robotRef.current.classList.remove("hidden", "on-road");
        }
      },
      onLeaveBack: () => {
        handleSectionActive("landing");
        setRobotLandingGuide(isMobile);
        showRobotMessage(robotDialogue.landing, 5000);
      },
    });

    // 3. Education Section: relocates robot to the right-side constellation coordinate
    ScrollTrigger.create({
      trigger: "#education",
      start: "top 60%",
      onEnter: () => {
        handleSectionActive("education");
        if (robotRef.current) {
          robotRef.current.classList.remove("on-road");
        }
        showRobotMessage(robotDialogue.education, 6000);
        positionRobot(isMobile ? "12%" : "6%", "44%", 1.15);
      },
      onLeaveBack: () => {
        handleSectionActive("projects");
      },
    });

    const handleResize = () => {
      const isMobileNow = window.innerWidth <= 768;
      ScrollTrigger.refresh();
      if (activeSection === "landing") {
        setRobotLandingGuide(isMobileNow);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className={`fixed inset-x-0 top-0 z-[200] transition-all duration-500 ${shouldShowChrome ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-4"}`}>
        <Navbar activeSection={activeSection} />
      </div>

      {/* Floating global NEX-7 companion robot */}
      {shouldShowRobot && (
        <div className={`transition-all duration-500 ${shouldShowChrome ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <RobotGuide
            ref={robotRef}
            message={robotMessage}
            isSpeechVisible={isSpeechVisible}
            guideMode={guideMode}
          />
        </div>
      )}

      <main id="main-scroll" className="main-scroll relative z-[2]">
        {/* Landing parallax segment */}
        <LandingSection
          onLandingComplete={setLandingComplete}
          onTextReveal={(revealed: boolean) => {
            if (revealed) {
              showRobotMessage(robotDialogue.landingReveal, 5500);
            }
          }}
        />

        {/* Experience segment */}
        <ExperienceSection onSectionActive={handleSectionActive} />

        {/* Digital Highway projects segment */}
        <ProjectsSection
          robotRef={robotRef}
          onSectionActive={handleSectionActive}
          showRobotMessage={(msg, dur) => showRobotMessage(msg, dur)}
        />

        {/* Constellation education segment */}
        <EducationSection onSectionActive={handleSectionActive} />

        {/* Contact form segment */}
        <ContactSection
          robotRef={robotRef}
          onSectionActive={handleSectionActive}
          showRobotMessage={(msg, dur) => showRobotMessage(msg, dur)}
        />
      </main>
    </>
  );
}
