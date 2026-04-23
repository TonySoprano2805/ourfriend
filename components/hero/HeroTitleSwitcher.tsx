"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useState } from "react";

import { HERO_CONFIG } from "@/config/hero";

export function HeroTitleSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (HERO_CONFIG.title.items.length <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_CONFIG.title.items.length);
    }, HERO_CONFIG.title.switchIntervalMs);

    return () => window.clearInterval(intervalId);
  }, []);

  const containerStyle = {
    top: HERO_CONFIG.title.topOffset,
    width: HERO_CONFIG.title.width,
    "--hero-title-mobile-width": HERO_CONFIG.title.mobileWidth,
    "--hero-title-transition": `${HERO_CONFIG.title.transitionMs}ms`,
    "--hero-title-blur": `${HERO_CONFIG.title.blurPx}px`
  } as CSSProperties;

  return (
    <div className="hero-title-switcher" style={containerStyle} aria-live="off">
      {HERO_CONFIG.title.items.map((title, index) => {
        const isActive = index === activeIndex;

        return (
          <div key={title.src} className={`hero-title-frame${isActive ? " is-active" : ""}`}>
            <Image
              src={title.src}
              alt={title.alt}
              fill
              priority={index === 0}
              className="hero-title-image"
              sizes="(max-width: 768px) 56vw, 420px"
            />
          </div>
        );
      })}
    </div>
  );
}
