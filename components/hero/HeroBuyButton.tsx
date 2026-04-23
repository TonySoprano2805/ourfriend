"use client";

import { CSSProperties } from "react";

import { HERO_CONFIG } from "@/config/hero";

type HeroBuyButtonProps = {
  isHidden: boolean;
  onClick: () => void;
};

export function HeroBuyButton({ isHidden, onClick }: HeroBuyButtonProps) {
  const style = {
    top: `calc(50% + ${HERO_CONFIG.buy.offsetFromCenter})`,
    "--hero-buy-mobile-offset": HERO_CONFIG.buy.mobileOffsetFromCenter,
    "--hero-buy-font-size": HERO_CONFIG.buy.fontSize,
    "--hero-buy-tracking": HERO_CONFIG.buy.tracking,
    "--hero-buy-border": HERO_CONFIG.buy.borderColor,
    "--hero-buy-transition": `${HERO_CONFIG.buy.transitionMs}ms`
  } as CSSProperties;

  return (
    <div className={`hero-buy-wrap${isHidden ? " is-hidden" : ""}`} style={style}>
      <button type="button" className="hero-buy-button" onClick={onClick}>
        BUY
      </button>
    </div>
  );
}
