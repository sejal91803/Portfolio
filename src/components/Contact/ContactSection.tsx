"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ContactSectionProps {
  robotRef: React.RefObject<HTMLDivElement | null>;
  onSectionActive: (section: string) => void;
  showRobotMessage: (text: string, duration?: number) => void;
}

export default function ContactSection({
  robotRef,
  onSectionActive,
  showRobotMessage,
}: ContactSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const robotZoneRef = useRef<HTMLDivElement | null>(null);
  const robotLargeRef = useRef<HTMLDivElement | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showRobotMessage("Transmission sent! Sejal will decode your message shortly.", 5000);
    setFormData({ name: "", email: "", message: "" });
  };

  useGSAP(() => {
    if (
      !containerRef.current ||
      !stageRef.current ||
      !formRef.current ||
      !robotZoneRef.current ||
      !robotLargeRef.current
    )
      return;

    const isMobile = window.innerWidth <= 768;

    // 1. ScrollTrigger to activate section
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 70%",
      end: "bottom bottom",
      onEnter: () => {
        onSectionActive("contact");
      },
    });

    // 2. Timeline for large robot transitions
    const contactTL = gsap.timeline({
      scrollTrigger: {
        trigger: stageRef.current,
        start: "top 75%",
        end: "center 40%",
        scrub: 1.2,
      },
    });

    const smallRobot = robotRef.current;

    if (!isMobile) {
      contactTL
        .fromTo(
          formRef.current,
          { scale: 0.5, width: "min(280px, 70vw)" },
          { scale: 1, width: "min(420px, 45vw)", x: -40, duration: 0.5 },
          0
        )
        .to(robotZoneRef.current, { opacity: 1, duration: 0.3 }, 0.2)
        .fromTo(
          robotLargeRef.current,
          { scale: 0.3, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4 },
          0.15
        );

      if (smallRobot) {
        contactTL.to(smallRobot, { opacity: 0, scale: 0.5, duration: 0.4 }, 0.1);
      }
    } else {
      contactTL
        .fromTo(formRef.current, { scale: 0.7, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.5 }, 0)
        .to(robotZoneRef.current, { opacity: 1, duration: 0.3 }, 0.1)
        .fromTo(
          robotLargeRef.current,
          { scale: 0.4, opacity: 0 },
          { scale: 0.85, opacity: 1, duration: 0.4 },
          0.2
        );

      if (smallRobot) {
        contactTL.to(smallRobot, { opacity: 0, duration: 0.4 }, 0.1);
      }
    }

    // 3. Revert small robot when scrolling back up
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 90%",
      onLeaveBack: () => {
        if (smallRobot) {
          gsap.to(smallRobot, { opacity: 1, scale: 1.1, duration: 0.5 });
        }
        gsap.to(robotLargeRef.current, { scale: 0.3, opacity: 0, duration: 0.4 });
        if (robotZoneRef.current) {
          robotZoneRef.current.style.opacity = "0";
        }
      },
    });
  }, { scope: containerRef, dependencies: [robotRef] });

  return (
    <section
      ref={containerRef}
      id="contact"
      className="section section-contact min-h-auto w-full flex flex-col justify-start items-center py-16 px-4"
      data-section="contact"
    >
      <div ref={stageRef} className="contact-stage relative flex flex-col lg:flex-row items-center justify-center min-h-[55vh] gap-6 w-full max-w-[1100px] mx-auto">
        {/* Contact transmission form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="contact-form holo-form relative z-[5] w-[min(420px,90vw)] p-8 bg-glass backdrop-blur-[20px] border border-glass-border rounded-2xl shadow-glow-cyan origin-center will-change-transform"
        >
          <div className="form-header mb-6">
            <span className="section-tag font-mono text-[0.7rem] tracking-[3px] text-purple block mb-2">// OPEN_CHANNEL</span>
            <h2 className="font-display text-[1.5rem] font-bold text-text my-1">Initialize Contact</h2>
            <p className="text-text-muted text-[0.9rem]">Transmit your message through the neural network</p>
          </div>

          <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <label className="form-field flex flex-col gap-1.5">
              <span className="font-mono text-[0.7rem] tracking-[1px] text-cyan uppercase">Name</span>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your designation"
                autoComplete="name"
                className="p-3 bg-bg-deep/60 border border-glass-border rounded-md text-text text-[1rem] transition-all hover:border-cyan focus:outline-none focus:border-cyan focus:shadow-[0_0_12px_rgba(0,240,255,0.2)]"
              />
            </label>
            <label className="form-field flex flex-col gap-1.5">
              <span className="font-mono text-[0.7rem] tracking-[1px] text-cyan uppercase">Email</span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="signal@domain.com"
                autoComplete="email"
                className="p-3 bg-bg-deep/60 border border-glass-border rounded-md text-text text-[1rem] transition-all hover:border-cyan focus:outline-none focus:border-cyan focus:shadow-[0_0_12px_rgba(0,240,255,0.2)]"
              />
            </label>
            <label className="form-field full md:col-span-2 flex flex-col gap-1.5">
              <span className="font-mono text-[0.7rem] tracking-[1px] text-cyan uppercase">Message</span>
              <textarea
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Encode your transmission..."
                className="p-3 bg-bg-deep/60 border border-glass-border rounded-md text-text text-[1rem] transition-all hover:border-cyan focus:outline-none focus:border-cyan focus:shadow-[0_0_12px_rgba(0,240,255,0.2)] resize-y"
              />
            </label>
          </div>

          <button type="submit" className="cta-holo submit-btn w-full justify-center border-none">
            <span>Send Transmission</span>
            <svg viewBox="0 0 24 24" width="20" height="20" className="inline ml-1">
              <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>

        {/* Large secondary robot companion */}
        <div
          ref={robotZoneRef}
          className="contact-robot-zone relative flex-1 min-h-[300px] flex items-end justify-center opacity-0 pointer-events-none transition-opacity duration-300 md:order-first md:min-h-[200px]"
          aria-hidden="true"
        >
          <div
            ref={robotLargeRef}
            className="contact-robot-large w-[180px] h-[240px] md:w-[140px] md:h-[190px] relative scale-[0.3] opacity-0 will-change-transform"
          >
            {/* Large Head */}
            <div className="large-robot-head absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[70px] bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] border-3 border-cyan rounded-t-2xl rounded-b-lg shadow-glow-cyan">
              <div className="large-eye left absolute top-[28%] left-[18px] w-[22px] h-[22px] bg-cyan rounded-full shadow-glow-cyan animate-eye-blink"></div>
              <div className="large-eye right absolute top-[28%] right-[18px] w-[22px] h-[22px] bg-cyan rounded-full shadow-glow-cyan animate-eye-blink"></div>
            </div>
            {/* Large Torso */}
            <div className="large-robot-body absolute top-[75px] left-1/2 -translate-x-1/2 w-[120px] h-[100px] bg-gradient-to-b from-[#1a3050] to-[#0d1f35] border-3 border-purple rounded-lg">
              <div className="large-core absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50px] h-[50px] bg-radial-core rounded-full animate-core-pulse" style={{ background: "radial-gradient(circle, var(--cyan), var(--purple))" }}></div>
              {/* Arms */}
              <div className="large-arm left absolute top-[15px] left-[-32px] w-[28px] h-[70px] bg-[#1e3a5f] border-2 border-cyan/35 rounded-md origin-bottom-right rotate-[20deg]"></div>
              <div className="large-arm right wave-arm absolute top-[15px] right-[-32px] w-[28px] h-[70px] bg-[#1e3a5f] border-2 border-cyan/35 rounded-md origin-top animate-wave-large"></div>
            </div>
          </div>
        </div>
      </div>

      {/* site footer info */}
      <footer className="site-footer w-full max-w-[1100px] mt-12 pt-8 border-t border-glass-border text-center text-text-muted text-[0.85rem]">
        <p>&copy; 2026 Sejal. Engineered in the digital frontier.</p>
        <div className="footer-links flex justify-center gap-8 mt-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan font-mono text-[0.75rem] tracking-[1px] hover:text-shadow-glow"
            style={{ transition: "text-shadow 0.3s" }}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan font-mono text-[0.75rem] tracking-[1px] hover:text-shadow-glow"
            style={{ transition: "text-shadow 0.3s" }}
          >
            LinkedIn
          </a>
          <a
            href="mailto:hello@sejal.ai"
            className="text-cyan font-mono text-[0.75rem] tracking-[1px] hover:text-shadow-glow"
            style={{ transition: "text-shadow 0.3s" }}
          >
            Email
          </a>
        </div>
      </footer>
    </section>
  );
}
