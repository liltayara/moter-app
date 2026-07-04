/** نظام التصميم الموحّد لتطبيق موتر — كل الألوان/الخطوط/المسافات المخصّصة من هنا فقط. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Cairo هو خط العرض الأساسي لكل التطبيق (عربي + لاتيني)
        sans: ["Cairo", "system-ui", "sans-serif"],
      },
      colors: {
        // درجات محايدة موحّدة (بديل مضبوط لـ gray-950 ودرجات الحدود المخصصة القديمة)
        ink: {
          950: "#0A0A0A",
          900: "#171717",
          800: "#262626",
        },
        hairline: {
          DEFAULT: "#EFEFEF",
          soft: "#F5F5F5",
          softer: "#F8F8F8",
          strong: "#E8E8E8",
        },
        brand: {
          DEFAULT: "#0A0A0A",
          foreground: "#FFFFFF",
        },
        status: {
          pending: "#F59E0B",
          transit: "#3B82F6",
          delivered: "#22C55E",
          cancelled: "#F87171",
          offline: "#9CA3AF",
        },
      },
      borderRadius: {
        card: "1rem",
        pill: "9999px",
      },
      keyframes: {
        "fade-in": { from: { opacity: 0 }, to: { opacity: 1 } },
        "slide-up": {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "slide-in-end": {
          from: { opacity: 0, transform: "translateX(12px)" },
          to: { opacity: 1, transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pop-in": {
          "0%": { opacity: 0, transform: "scale(0.9)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in .25s ease-out both",
        "slide-up": "slide-up .3s cubic-bezier(.22,1,.36,1) both",
        "slide-in-end": "slide-in-end .3s cubic-bezier(.22,1,.36,1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "pop-in": "pop-in .2s cubic-bezier(.34,1.56,.64,1) both",
      },
    },
  },
  plugins: [],
};
