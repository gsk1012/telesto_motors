import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F0EC",
        paper: "#FDFAF6",
        bronze: "#A68463",
        "bronze-dark": "#8C6E50",
        ink: "#111111",
        charcoal: "#191D23",
        footer: "#14181E",
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1500px",
      },
      screens: {
        // `ls:` = telefoon in liggende stand: breed maar hooguit ~500px hoog.
        // Raw screens komen ná sm/md in de CSS, dus `ls:` wint van `md:`.
        // Begrensd tot <1024px zodat de desktop-layout (lg) er nooit onder valt.
        // Let op: met een object-screen werken `max-*`/`min-[..]`-varianten niet.
        ls: { raw: "(orientation: landscape) and (max-height: 500px) and (max-width: 1023px)" },
      },
    },
  },
  plugins: [],
};

export default config;
