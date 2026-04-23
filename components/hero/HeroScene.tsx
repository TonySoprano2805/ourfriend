"use client";

import { Canvas } from "@react-three/fiber";
import { CSSProperties, Suspense, useEffect, useState } from "react";

import { HERO_CONFIG } from "@/config/hero";

import { HeroBuyButton } from "./HeroBuyButton";
import { HeroManifestoContent } from "./HeroManifestoContent";
import { HeroManifestoToggle } from "./HeroManifestoToggle";
import { HeroShirtModel } from "./HeroShirtModel";
import { HeroTitleSwitcher } from "./HeroTitleSwitcher";
import { HeroVideoBackground } from "./HeroVideoBackground";

type HeroSceneProps = {
  onBuyClick?: () => void;
};

export function HeroScene({ onBuyClick }: HeroSceneProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isManifestoOpen, setIsManifestoOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleManifestoToggle = () => {
    setIsManifestoOpen((current) => !current);
  };

  return (
    <section
      className={`hero-root${isVisible ? " is-visible" : ""}`}
      style={
        {
          "--hero-fade-ms": `${HERO_CONFIG.fadeInMs}ms`,
          "--hero-manifesto-transition": `${HERO_CONFIG.manifesto.transitionMs}ms`
        } as CSSProperties
      }
    >
      <HeroVideoBackground />

      <div className={`hero-canvas-layer${isManifestoOpen ? " is-hidden" : ""}`} aria-hidden={isManifestoOpen}>
        <Canvas
          camera={{
            position: HERO_CONFIG.camera.position,
            fov: HERO_CONFIG.camera.fov
          }}
          dpr={HERO_CONFIG.camera.dpr}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={HERO_CONFIG.lighting.ambientIntensity} />
          <directionalLight
            position={HERO_CONFIG.lighting.key.position}
            intensity={HERO_CONFIG.lighting.key.intensity}
            color={HERO_CONFIG.lighting.key.color}
          />
          <directionalLight
            position={HERO_CONFIG.lighting.rim.position}
            intensity={HERO_CONFIG.lighting.rim.intensity}
            color={HERO_CONFIG.lighting.rim.color}
          />
          <hemisphereLight intensity={0.2} color="#efefef" groundColor="#070707" />

          <Suspense fallback={null}>
            <HeroShirtModel />
          </Suspense>
        </Canvas>
      </div>

      <HeroManifestoContent isVisible={isManifestoOpen} />
      <HeroTitleSwitcher />
      <HeroManifestoToggle isOpen={isManifestoOpen} onToggle={handleManifestoToggle} />
      <HeroBuyButton isHidden={isManifestoOpen} onClick={onBuyClick ?? (() => undefined)} />
    </section>
  );
}
