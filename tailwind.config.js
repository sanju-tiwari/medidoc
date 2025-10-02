/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",       // Next.js 15 app folder
    "./pages/**/*.{js,ts,jsx,tsx}",     // agar pages folder hai
    "./components/**/*.{js,ts,jsx,tsx}", // components folder
    "./src/**/*.{js,ts,jsx,tsx}"        // shadcn ke components agar src me hai
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}