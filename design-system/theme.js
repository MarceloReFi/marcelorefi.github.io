// Shared Tailwind theme for every page. Load after the Tailwind CDN script.
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "paper-cream": "#FAF7F2",
        "deep-ink": "#1A1A1A",
        "warm-amber": "#E8A838",
        "terracotta": "#C4533A",
        "olive-drab": "#6B7C3F",
        "primary": "#805600",
        "primary-container": "#e8a838",
        "tertiary-container": "#a8bb77",
        "surface-container": "#f0ede9",
        "surface-container-low": "#f6f3ee",
        "surface-container-high": "#ebe8e3",
        "surface-container-highest": "#e5e2dd",
        "on-surface": "#1c1c19",
        "on-surface-variant": "#504535",
        "outline-variant": "#d5c4af",
        "outline": "#837563",
        "surface-dim": "#dcdad5",
        "secondary": "#a43c25",
        "secondary-container": "#fd7e61",
        "tertiary": "#54642a",
        "error": "#ba1a1a"
      },
      spacing: {
        "stroke-weight": "1px",
        "gutter": "24px",
        "base": "8px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "container-max": "1120px"
      },
      borderWidth: {
        "stroke-weight": "1px"
      },
      fontFamily: {
        "headline-xl": ["Source Serif 4", "Georgia", "serif"],
        "headline-lg": ["Source Serif 4", "Georgia", "serif"],
        "headline-md": ["Source Serif 4", "Georgia", "serif"],
        "body-lg": ["Inter", "system-ui", "sans-serif"],
        "body-md": ["Inter", "system-ui", "sans-serif"],
        "label-caps": ["Courier Prime", "monospace"],
        "caption": ["Courier Prime", "monospace"]
      },
      fontSize: {
        "headline-xl": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.01em", "fontWeight": "600"}],
        "headline-lg": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
        "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "label-caps": ["14px", {"lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "700"}],
        "caption": ["12px", {"lineHeight": "1.4", "fontWeight": "400"}]
      }
    }
  }
}
