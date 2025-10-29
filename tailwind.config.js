/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // TAMBAHKAN BAGIAN INI UNTUK GRADIENT KHUSUS
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg, #E0EAFE 0%, #F9E5FF 100%)',
      },
      // Hapus atau tambahkan font jika diperlukan (sebelumnya ada pembahasan font)
    },
  },
  plugins: [],
}