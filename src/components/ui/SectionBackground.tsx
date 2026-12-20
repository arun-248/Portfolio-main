import React from "react";

// Light-theme colour blend for each section. Dark mode uses the original gradient for every tone.
const tones = {
  lavender: "bg-mesh-lavender",
  sky: "bg-mesh-sky",
  peach: "bg-mesh-peach",
  dawn: "bg-mesh-dawn",
  blush: "bg-mesh-blush",
  mint: "bg-mesh-mint",
  sunset: "bg-mesh-sunset",
} as const;

export type SectionTone = keyof typeof tones;

interface SectionBackgroundProps {
  children: React.ReactNode;
  className?: string;
  tone?: SectionTone;
}

export function SectionBackground({ children, className = "", tone = "lavender" }: SectionBackgroundProps) {
  return (
    <div
      className={`relative overflow-hidden py-16 ${tones[tone]} dark:bg-gradient-to-br dark:from-black dark:via-gray-950/80 dark:to-slate-950/60 ${className}`}
    >
      {children}
    </div>
  );
}
