"use client";

import { useRef, useState } from "react";

import { HeroScene } from "@/components/hero/HeroScene";
import { PurchaseSection } from "@/components/purchase/PurchaseSection";

export function HomeExperience() {
  const [isPurchaseVisible, setIsPurchaseVisible] = useState(false);
  const purchaseRef = useRef<HTMLElement>(null);

  const handleBuyClick = () => {
    if (!isPurchaseVisible) {
      setIsPurchaseVisible(true);
      window.setTimeout(() => {
        purchaseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 70);
      return;
    }

    purchaseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <HeroScene onBuyClick={handleBuyClick} />
      {isPurchaseVisible ? <PurchaseSection ref={purchaseRef} isVisible={isPurchaseVisible} /> : null}
    </>
  );
}
