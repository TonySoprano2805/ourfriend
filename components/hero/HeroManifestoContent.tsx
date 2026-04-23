"use client";

import { CSSProperties } from "react";

import { HERO_CONFIG } from "@/config/hero";

type HeroManifestoContentProps = {
  isVisible: boolean;
};

export function HeroManifestoContent({ isVisible }: HeroManifestoContentProps) {
  const style = {
    "--hero-manifesto-width": HERO_CONFIG.manifesto.text.width,
    "--hero-manifesto-mobile-width": HERO_CONFIG.manifesto.text.mobileWidth,
    "--hero-manifesto-font-size": HERO_CONFIG.manifesto.text.fontSize,
    "--hero-manifesto-line-height": `${HERO_CONFIG.manifesto.text.lineHeight}`
  } as CSSProperties;

  return (
    <div className={`hero-manifesto-layer${isVisible ? " is-visible" : ""}`} style={style} aria-hidden={!isVisible}>
      <div className="hero-manifesto-text">
        {HERO_CONFIG.manifesto.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
