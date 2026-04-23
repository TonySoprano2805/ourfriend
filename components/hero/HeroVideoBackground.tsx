import { CSSProperties } from "react";

import { HERO_CONFIG } from "@/config/hero";

export function HeroVideoBackground() {
  const overlayStyle = {
    "--hero-overlay-top": HERO_CONFIG.video.overlayTopOpacity,
    "--hero-overlay-bottom": HERO_CONFIG.video.overlayBottomOpacity,
    "--hero-overlay-radial": HERO_CONFIG.video.overlayRadialOpacity
  } as CSSProperties;

  return (
    <div className="hero-video-layer" aria-hidden>
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload={HERO_CONFIG.video.preload}
      >
        <source src={HERO_CONFIG.video.src} type="video/mp4" />
      </video>
      <div className="hero-video-overlay" style={overlayStyle} />
    </div>
  );
}
