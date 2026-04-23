"use client";

import { CSSProperties, forwardRef, useState } from "react";

import { PURCHASE_CONFIG } from "@/config/purchase";

import { ProductGallery } from "./ProductGallery";
import { SizeSelector } from "./SizeSelector";

type PurchaseSectionProps = {
  isVisible: boolean;
};

export const PurchaseSection = forwardRef<HTMLElement, PurchaseSectionProps>(function PurchaseSection(
  { isVisible },
  ref
) {
  const [selectedSize, setSelectedSize] = useState<string>(
    PURCHASE_CONFIG.product.sizes[1] ?? PURCHASE_CONFIG.product.sizes[0]
  );

  return (
    <section
      ref={ref}
      className={`purchase-section${isVisible ? " is-visible" : ""}`}
      style={
        {
          "--purchase-reveal-ms": `${PURCHASE_CONFIG.revealMs}ms`,
          "--purchase-max-width": PURCHASE_CONFIG.layout.maxWidth,
          "--purchase-details-width": PURCHASE_CONFIG.layout.detailsWidth,
          "--purchase-image-height": PURCHASE_CONFIG.layout.imageHeight,
          "--purchase-image-height-mobile": PURCHASE_CONFIG.layout.mobileImageHeight,
          "--purchase-font": PURCHASE_CONFIG.typography.bodyFont,
          "--purchase-body-size": PURCHASE_CONFIG.typography.bodySize,
          "--purchase-line-height": `${PURCHASE_CONFIG.typography.lineHeight}`,
          "--purchase-label-size": PURCHASE_CONFIG.typography.labelSize,
          "--purchase-label-tracking": PURCHASE_CONFIG.typography.tracking
        } as CSSProperties
      }
      aria-labelledby="purchase-title"
    >
      <div className="purchase-grid">
        <ProductGallery />

        <div className="purchase-details">
          <p className="purchase-label">PRODUCT</p>
          <h2 id="purchase-title" className="purchase-title">
            {PURCHASE_CONFIG.product.title}
          </h2>
          <p className="purchase-description">{PURCHASE_CONFIG.product.description}</p>

          <SizeSelector
            sizes={PURCHASE_CONFIG.product.sizes}
            selectedSize={selectedSize}
            onChange={setSelectedSize}
          />

          <button type="button" className="purchase-cta" aria-label={`Purchase size ${selectedSize}`}>
            {PURCHASE_CONFIG.product.ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
});
