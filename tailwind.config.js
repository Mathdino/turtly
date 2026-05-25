/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // ─── Brand & Semantic Color Palette ──────────────────────────────────
      colors: {
        brand: {
          purple: "#6C4EF5",
          "deep-purple": "#5B3BF6",
          blue: "#4D88FF",
          green: "#21C16B",
        },
        semantic: {
          success: "#21C16B",
          warning: "#FFCB00",
          streak: "#FF8A00",
          error: "#FF4D4F",
          info: "#4D88FF",
        },
        neutral: {
          primary: "#001328",
          secondary: "#6B7280",
          border: "#E5E7EB",
          surface: "#F6F7FB",
          bg: "#FFFFFF",
        },
      },

      // ─── Font Families ────────────────────────────────────────────────────
      // Names must match keys registered in useFonts() in app/_layout.tsx
      fontFamily: {
        sans: ["Poppins-Regular"],
        poppins: ["Poppins-Regular"],
        "poppins-medium": ["Poppins-Medium"],
        "poppins-semibold": ["Poppins-SemiBold"],
        "poppins-bold": ["Poppins-Bold"],
      },

      // ─── Type Scale ───────────────────────────────────────────────────────
      // [fontSize, { lineHeight }] — line heights are absolute pixels
      fontSize: {
        h1: ["32px", { lineHeight: "38px" }],      // Bold   · Page / Screen Title
        h2: ["24px", { lineHeight: "31px" }],      // SemiBold · Section Title
        h3: ["20px", { lineHeight: "26px" }],      // SemiBold · Card / Module Title
        h4: ["16px", { lineHeight: "22px" }],      // Medium  · Subheading
        "body-lg": ["16px", { lineHeight: "26px" }], // Regular · Important content
        "body-md": ["14px", { lineHeight: "22px" }], // Regular · Body text
        "body-sm": ["13px", { lineHeight: "21px" }], // Regular · Supporting text
        caption: ["11px", { lineHeight: "15px" }], // Regular · Labels, meta text
      },

      // ─── Border Radius ────────────────────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
