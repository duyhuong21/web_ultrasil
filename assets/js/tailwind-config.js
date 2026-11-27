/* =============================================================
   UltraSil — Cấu hình Tailwind CSS (dùng chung cho mọi trang)
   Màu thương hiệu lấy theo logo UltraSil.
   ============================================================= */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#E03A26',
          red: '#E03A26',     // Đỏ cam — màu nhấn nút kêu gọi hành động
          orange: '#F37021',  // Cam — màu nhấn phụ
          dark: '#C22E1C',
        },
        navy: {
          DEFAULT: '#162A4C', // Xanh navy doanh nghiệp — tiêu đề, thanh điều hướng
          950: '#0A1528',
          900: '#0E1C35',
          800: '#162A4C',
          700: '#1F3A66',
          600: '#2A4B80',
          100: '#DCE4F0',
          50: '#EEF2F8',
        },
        plum: {
          DEFAULT: '#7A1C6B', // Tím đậm — dùng cho nhãn hiệu KLC & điểm nhấn
          800: '#5E1452',
          100: '#F3E3F0',
        },
        surface: '#F5F7FA',   // Nền xám sáng
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 32px -14px rgba(22, 42, 76, 0.22)',
        cta: '0 14px 28px -10px rgba(224, 58, 38, 0.55)',
      },
      container: {
        center: true,
        padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
        screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' },
      },
    },
  },
};
