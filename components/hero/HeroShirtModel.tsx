"use client";

import { Center, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group, Object3D } from "three";

import { HERO_CONFIG } from "@/config/hero";

function cloneScene(root: Object3D) {
  const cloned = root.clone(true);

  cloned.traverse((child) => {
    if ((child as { isMesh?: boolean }).isMesh) {
      const mesh = child as { castShadow: boolean; receiveShadow: boolean };
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });

  return cloned;
}

export function HeroShirtModel() {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(HERO_CONFIG.shirt.modelPath);
  const model = useMemo(() => cloneScene(scene), [scene]);
  const { size } = useThree();

  const [baseX, baseY, baseZ] = HERO_CONFIG.shirt.position;
  const isMobile = size.width <= HERO_CONFIG.breakpoints.mobile;
  const modelScale = isMobile ? HERO_CONFIG.shirt.mobileScale : HERO_CONFIG.shirt.scale;

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;

    const elapsed = clock.getElapsedTime();
    group.rotation.y = elapsed * HERO_CONFIG.shirt.rotationSpeed;
    group.position.set(
      baseX,
      baseY + Math.sin(elapsed * HERO_CONFIG.shirt.floatSpeed) * HERO_CONFIG.shirt.floatIntensity,
      baseZ
    );
  });

  return (
    <group ref={groupRef} scale={modelScale} position={HERO_CONFIG.shirt.position}>
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  );
}

useGLTF.preload(HERO_CONFIG.shirt.modelPath);
