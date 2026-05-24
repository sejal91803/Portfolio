"use client";

import React, { forwardRef } from "react";

interface RobotGuideProps {
  message: string;
  isSpeechVisible: boolean;
  guideMode: boolean;
  hidden?: boolean;
}

const RobotGuide = forwardRef<HTMLDivElement, RobotGuideProps>(
  ({ message, isSpeechVisible, guideMode, hidden = false }, ref) => {
    return (
      <div
        ref={ref}
        id="ai-robot"
        className={`ai-robot fixed z-[250] pointer-events-none transition-all duration-[0.4s] ${
          guideMode ? "guide-active" : ""
        } ${hidden ? "hidden opacity-0 pointer-events-none" : "opacity-100"}`}
        role="img"
        aria-label="AI guide robot"
        style={{
          width: "var(--robot-size)",
          height: "calc(var(--robot-size) * 1.4)",
          filter: guideMode
            ? "drop-shadow(0 0 24px rgba(0, 240, 255, 0.8)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.35))"
            : "drop-shadow(0 0 16px rgba(0, 240, 255, 0.55))",
        }}
      >
        <div className="robot-body relative w-full h-full">
          {/* Antenna */}
          <div className="robot-antenna absolute top-[-8px] left-1/2 -translate-x-1/2 w-[2px] h-[10px] bg-cyan">
            <span className="antenna-glow absolute top-[-4px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan shadow-glow-cyan animate-pulse-glow"></span>
          </div>

          {/* Head */}
          <div className="robot-head absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[35%] bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] border-2 border-cyan rounded-t-lg rounded-b-sm shadow-[inset_0_0_10px_rgba(0,240,255,0.2)]">
            <div className="robot-eye left absolute top-[30%] left-[18%] w-[18%] h-[22%] bg-cyan rounded-full shadow-glow-cyan animate-eye-blink"></div>
            <div className="robot-eye right absolute top-[30%] right-[18%] w-[18%] h-[22%] bg-cyan rounded-full shadow-glow-cyan animate-eye-blink"></div>
            <div className="robot-visor absolute bottom-[15%] left-[10%] right-[10%] h-[20%] bg-gradient-to-r from-transparent via-cyan/30 to-transparent rounded-sm"></div>
          </div>

          {/* Torso */}
          <div className="robot-torso absolute top-[36%] left-1/2 -translate-x-1/2 w-[80%] h-[38%] bg-gradient-to-b from-[#1a3050] to-[#0d1f35] border-2 border-purple rounded-sm">
            <div className="robot-core absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[50%] bg-radial-core rounded-full animate-core-pulse" style={{ background: "radial-gradient(circle, var(--cyan), var(--purple))" }}></div>
            {/* Arms */}
            <div className="robot-arm left absolute top-[10%] left-[-22%] w-[20%] h-[70%] bg-[#1e3a5f] border border-cyan/35 rounded-sm origin-bottom-right rotate-[15deg]"></div>
            <div className="robot-arm right absolute top-[10%] right-[-22%] w-[20%] h-[70%] bg-[#1e3a5f] border border-cyan/35 rounded-sm origin-bottom-left -rotate-[15deg]">
              <span className="robot-hand waving block w-full h-[30%] bg-cyan rounded-sm origin-bottom animate-wave-hand"></span>
            </div>
          </div>

          {/* Legs */}
          <div className="robot-legs absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[22%] flex justify-between">
            <div className="robot-leg w-[38%] h-full bg-[#1a3050] border border-cyan/35 rounded-t-sm rounded-b-md"></div>
            <div className="robot-leg w-[38%] h-full bg-[#1a3050] border border-cyan/35 rounded-t-sm rounded-b-md"></div>
          </div>
        </div>

        {/* Speech bubble */}
        <div
          className={`robot-speech-bubble absolute left-[calc(100%+14px)] top-[-8px] min-w-[200px] max-w-[300px] p-3 px-4 bg-[#081024]/92 backdrop-blur-[16px] border border-cyan rounded-xl text-[0.85rem] text-text pointer-events-none shadow-glow-cyan transition-all duration-300 ${
            isSpeechVisible
              ? "opacity-100 translate-x-0 scale-100"
              : "opacity-0 -translate-x-[10px] scale-[0.95]"
          }`}
        >
          <span className="robot-guide-label block font-mono text-[0.6rem] tracking-[2px] text-cyan mb-1.5 uppercase">
            NEX-7 · GUIDE
          </span>
          <p>{message}</p>
        </div>
      </div>
    );
  }
);

RobotGuide.displayName = "RobotGuide";

export default RobotGuide;
