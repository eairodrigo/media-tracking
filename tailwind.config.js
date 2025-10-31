/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f0f10",
        card: "#1a1a1d",
        textPrimary: "#ffffff",
        textSecondary: "#9ca3af",
        accent: "#4ade80"
      },
      borderRadius: {
        card: "1.5rem"
      },
      boxShadow: {
        card: "0 30px 80px rgba(0,0,0,0.8)"
      }
    }
  },
  plugins: []
};
