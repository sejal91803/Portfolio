"use client";

import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Make sure GSAP registers the ScrollTrigger plugin on client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    // Setup ScrollTrigger for depth rail
    const trigger = ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        setScrollProgress(self.progress * 100);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const navItems = [
    { id: "landing", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      {/* Holographic Nav Bar */}
      <nav className="holo-nav" aria-label="Main navigation">
        <a href="#landing" className="nav-logo" onClick={closeMenu}>
          S<span className="text-cyan">.</span>AI
        </a>

        {/* Hamburger nav toggle */}
        <button
          className={`nav-toggle md:hidden flex flex-col justify-center items-center gap-1.5 p-2 bg-transparent border border-glass-border rounded-md cursor-pointer z-50 transition-all ${
            isOpen ? "open" : ""
          }`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className={`w-5 h-0.5 bg-cyan transition-all duration-300 ${isOpen ? "transform translate-y-2 rotate-45" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-cyan transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-cyan transition-all duration-300 ${isOpen ? "transform -translate-y-2 -rotate-45" : ""}`}></span>
        </button>

        {/* Links list */}
        <ul
          className={`nav-links flex gap-8 items-center list-none transition-all duration-300 md:flex-row md:relative md:top-0 md:right-0 md:bg-transparent md:backdrop-filter-none md:border-none md:p-0 md:h-auto md:w-auto md:translate-x-0 ${
            isOpen
              ? "open fixed top-[70px] right-0 w-[min(280px,85vw)] h-[calc(100vh-70px)] flex-col p-8 bg-bg-deep/95 backdrop-blur-[20px] border-l border-glass-border translate-x-0"
              : "fixed top-[70px] right-0 w-[min(280px,85vw)] h-[calc(100vh-70px)] flex-col p-8 bg-bg-deep/95 backdrop-blur-[20px] border-l border-glass-border translate-x-full md:flex"
          }`}
        >
          {navItems.map((item) => (
            <li key={item.id} className="w-full md:w-auto">
              <a
                href={`#${item.id}`}
                data-section={item.id}
                onClick={closeMenu}
                className={`block py-2 text-[0.75rem] font-mono tracking-[1.5px] uppercase text-text-muted transition-all duration-300 relative hover:text-cyan ${
                  activeSection === item.id ? "text-cyan active" : ""
                }`}
                style={{
                  textShadow: activeSection === item.id ? "0 0 12px rgba(0, 240, 255, 0.6)" : "none",
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Depth Rail scroll tracker */}
      <div className="depth-rail hidden md:block" aria-hidden="true">
        <div className="depth-fill" style={{ height: `${scrollProgress}%` }} />
        <span className="depth-label">DEPTH</span>
      </div>
    </>
  );
}
