import React from "react";

interface HKLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function HKLogo({ className = "", showText = true, size = "md" }: HKLogoProps) {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_10px_rgba(6,182,212,0.35)]"
          aria-label="HK TECH SOLUTIONS Logo"
        >
          <defs>
            <linearGradient id="hk-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="hk-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A1628" />
              <stop offset="100%" stopColor="#0F2342" />
            </linearGradient>
          </defs>
          {/* Hexagonal tech frame */}
          <path
            d="M32 3L57 17.5V46.5L32 61L7 46.5V17.5L32 3Z"
            fill="url(#hk-bg)"
            stroke="url(#hk-grad)"
            strokeWidth="2.5"
          />
          {/* Stylized H */}
          <path
            d="M18 20V44M18 32H29M29 20V44"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stylized K */}
          <path
            d="M36 20V44M47 20L36.5 32L47.5 44"
            stroke="url(#hk-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Circuit node accent */}
          <circle cx="47.5" cy="20" r="2.2" fill="#22D3EE" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-bold tracking-wider text-slate-900 dark:text-white ${textSizes[size]}`}>
            HK <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">TECH</span>
          </span>
          <span className="text-[10px] font-semibold tracking-[0.22em] text-slate-500 dark:text-cyan-400/80 uppercase mt-0.5">
            SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
}
