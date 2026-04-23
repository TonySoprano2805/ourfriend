export const PURCHASE_CONFIG = {
  revealMs: 620,
  media: {
    items: [
      {
        src: "/purchase/yoichifront2.png",
        alt: "OUR FRIEND shirt front view"
      },
      {
        src: "/purchase/yoichiback2.png",
        alt: "OUR FRIEND shirt back view"
      },
      {
        src: "/purchase/zoominyoichi2.png",
        alt: "OUR FRIEND shirt detail view"
      }
    ]
  },
  product: {
    title: "OUR FRIEND / YOICHI IMAMURA SHIRT",
    sizes: ["S", "M", "L", "XL"],
    ctaLabel: "PURCHASE",
    description:
      "This shirt is a physical extension of YOICHI IMAMURA’s world. Cut for everyday wear, bringing fragments of his atmosphere and way of living into your everyday life.\n\nMade from a soft midweight cotton, designed to be worn, lived in, and carried across different environments."
  },
  layout: {
    maxWidth: "min(1160px, 92vw)",
    detailsWidth: "min(420px, 34vw)",
    imageHeight: "clamp(430px, 68vh, 760px)",
    mobileImageHeight: "clamp(320px, 52vh, 500px)"
  },
  typography: {
    bodyFont: '"Helvetica Neue", Helvetica, sans-serif',
    bodySize: "clamp(0.9rem, 1.03vw, 1rem)",
    lineHeight: 1.6,
    labelSize: "clamp(0.66rem, 0.78vw, 0.74rem)",
    tracking: "0.18em"
  }
} as const;
