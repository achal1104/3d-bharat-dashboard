/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef0ff",
          100: "#e1e0ff",
          200: "#c7c3fd",
          300: "#a59df8",
          400: "#8b7ef4",
          500: "#6c5ce8",
          600: "#5642d6",
          700: "#4432b3",
          800: "#362a8c",
          900: "#241d5e",
        },
        gold: {
          50: "#fdf6e8",
          100: "#faecc6",
          300: "#f0c869",
          400: "#e8b23f",
          500: "#dc9a24",
          600: "#b87a17",
          700: "#8f5d12",
        },
        ink: {
          950: "#070914",
          900: "#0a0e1f",
          800: "#10142b",
          700: "#171b3a",
          600: "#212650",
        },
        surface: {
          light: "#f5f6fc",
          dark: "#0a0e1f",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(29,23,78,0.04), 0 10px 28px -10px rgba(29,23,78,0.10)",
        "card-dark": "0 1px 2px rgba(0,0,0,0.3), 0 12px 32px -8px rgba(0,0,0,0.55)",
        elevated: "0 24px 48px -16px rgba(29,23,78,0.28)",
        "elevated-dark": "0 24px 60px -12px rgba(0,0,0,0.65)",
        "glow-brand": "0 0 0 1px rgba(108,92,232,0.25), 0 12px 40px -8px rgba(108,92,232,0.45)",
        "glow-gold": "0 0 0 1px rgba(220,154,36,0.25), 0 12px 36px -8px rgba(220,154,36,0.4)",
        "glow-emerald": "0 0 0 1px rgba(16,185,129,0.25), 0 12px 36px -8px rgba(16,185,129,0.4)",
        "inner-glass": "inset 0 1px 0 rgba(255,255,255,0.5)",
        "inner-glass-dark": "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(60% 50% at 12% -10%, rgba(108,92,232,0.16), transparent 60%), radial-gradient(50% 40% at 100% 0%, rgba(220,154,36,0.14), transparent 60%), radial-gradient(45% 45% at 100% 100%, rgba(16,185,129,0.10), transparent 60%)",
        "mesh-dark":
          "radial-gradient(60% 50% at 12% -10%, rgba(108,92,232,0.30), transparent 60%), radial-gradient(50% 40% at 100% 0%, rgba(220,154,36,0.18), transparent 60%), radial-gradient(45% 45% at 100% 100%, rgba(16,185,129,0.14), transparent 60%)",
        "shimmer": "linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)",
        "shimmer-dark": "linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(0,-22px,0) scale(1.04)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pop-in": {
          "0%": { opacity: 0, transform: "translateY(10px) scale(0.98)" },
          "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 12s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        "spin-slow": "spin-slow 14s linear infinite",
        "pop-in": "pop-in 0.4s cubic-bezier(0.16,1,0.3,1) both",
      },
      transitionTimingFunction: {
        "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};
