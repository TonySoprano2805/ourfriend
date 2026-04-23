"use client";

import { CSSProperties } from "react";

import { HERO_CONFIG } from "@/config/hero";

type HeroManifestoToggleProps = {
  isOpen: boolean;
  onToggle: () => void;
};

export function HeroManifestoToggle({ isOpen, onToggle }: HeroManifestoToggleProps) {
  const style = {
    top: `calc(${HERO_CONFIG.title.topOffset} + ${HERO_CONFIG.manifesto.button.offsetFromTitle})`,
    "--hero-manifesto-button-size": HERO_CONFIG.manifesto.button.fontSize,
    "--hero-manifesto-button-tracking": HERO_CONFIG.manifesto.button.tracking
  } as CSSProperties;

  return (
    <div className="hero-manifesto-toggle" style={style}>
      <button
        type="button"
        className="hero-manifesto-button"
        onClick={onToggle}
        aria-pressed={isOpen}
        aria-label={isOpen ? "Close manifesto" : "Open manifesto"}
      >
        {isOpen ? "CLOSE" : "MANIFESTO"}
      </button>
    </div>
  );
}
