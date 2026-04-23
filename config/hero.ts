export const HERO_CONFIG = {
  fadeInMs: 1200,
  breakpoints: {
    mobile: 768
  },
  video: {
    src: "/herosite.mp4",
    preload: "metadata" as const,
    overlayTopOpacity: 0.34,
    overlayBottomOpacity: 0.62,
    overlayRadialOpacity: 0.22
  },
  camera: {
    position: [0, -0.02, 6.05] as [number, number, number],
    fov: 31,
    dpr: [1, 1.6] as [number, number]
  },
  lighting: {
    ambientIntensity: 0.8,
    key: {
      position: [2.4, 3.2, 4.6] as [number, number, number],
      intensity: 1.15,
      color: "#f5f5f4"
    },
    rim: {
      position: [-2.8, 1.6, -2.6] as [number, number, number],
      intensity: 0.55,
      color: "#ececec"
    }
  },
  shirt: {
    modelPath: "/models/hero3dshirt.glb",
    position: [0, 0.06, 0] as [number, number, number],
    scale: 2.36,
    mobileScale: 1.68,
    rotationSpeed: 0.18,
    floatIntensity: 0.075,
    floatSpeed: 0.7
  },
  title: {
    items: [
      {
        src: "/titles/our-friend.png",
        alt: "OUR FRIEND"
      },
      {
        src: "/titles/yoichi-imamura.png",
        alt: "YOICHI IMAMURA"
      }
    ],
    switchIntervalMs: 4400,
    transitionMs: 460,
    blurPx: 5,
    topOffset: "clamp(1.1rem, 3.6vh, 2.4rem)",
    width: "clamp(170px, 28vw, 420px)",
    mobileWidth: "clamp(150px, 56vw, 280px)"
  },
  manifesto: {
    transitionMs: 560,
    button: {
      offsetFromTitle: "clamp(4.85rem, 11vh, 7rem)",
      fontSize: "clamp(0.66rem, 0.82vw, 0.78rem)",
      tracking: "0.24em"
    },
    text: {
      width: "min(68ch, 74vw)",
      mobileWidth: "min(88vw, 40ch)",
      fontSize: "clamp(0.86rem, 1.04vw, 1.02rem)",
      lineHeight: 1.62
    },
    paragraphs: [
      "OUR FRIEND is a conviction to create a social and creative utopia together.",
      "It starts with people and the worlds they carry with them. Their cultures, references, habits, and ways of seeing. We’re drawn to how people live and who they are, and we believe that this holds real beauty and immense creative potential. the potential to create immersive and genuine experiences that allow others to step inside different perspectives, feel them deeply, and encounter things they may never have felt before.",
      "When these individual outlooks come together, they form a shared, evolving vision. What is personal becomes collective. What is everyday becomes extraordinary.",
      "OUR FRIEND is a growing creative community that strives for a society shaped by curiosity, openness, and a willingness to deeply connect with others. A way of living that makes life feel richer, deeper, and more alive."
    ]
  },
  buy: {
    transitionMs: 420,
    offsetFromCenter: "clamp(13.2rem, 26vh, 17.2rem)",
    mobileOffsetFromCenter: "clamp(11.4rem, 22vh, 14.2rem)",
    fontSize: "clamp(0.69rem, 0.86vw, 0.8rem)",
    tracking: "0.2em",
    borderColor: "rgba(255, 255, 255, 0.82)"
  }
} as const;
