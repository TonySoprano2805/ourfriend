"use client";

import Image from "next/image";
import { useState } from "react";

import { PURCHASE_CONFIG } from "@/config/purchase";

export function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = PURCHASE_CONFIG.media.items[activeIndex];

  return (
    <div className="purchase-gallery" aria-label="Product gallery">
      <div className="purchase-gallery-main">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 1024px) 92vw, 60vw"
          className="purchase-gallery-image"
        />
      </div>

      <div className="purchase-gallery-thumbs" role="tablist" aria-label="Select product image">
        {PURCHASE_CONFIG.media.items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={item.alt}
              className={`purchase-thumb${isActive ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              <Image src={item.src} alt="" fill sizes="80px" className="purchase-thumb-image" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
