import React from "react";

export default function GeometricBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-[0.06]">
      <svg width="100%" height="100%" className="absolute top-0 left-0">
        <defs>
          <pattern id="geometric-grid" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
            <circle cx="0" cy="0" r="3" fill="rgba(0,243,255,0.4)"/>
            <path d="M 60 0 L 120 60 L 60 120 L 0 60 Z" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" strokeDasharray="4 4"/>
            <circle cx="60" cy="60" r="1.5" fill="rgba(255,0,255,0.3)"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geometric-grid)" />
      </svg>
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neon-cyan blur-[120px] opacity-20" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-magenta blur-[120px] opacity-20" />
    </div>
  );
}
