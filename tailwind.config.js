/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter var', 'sans-serif'],
      },
      // "Azure lavender" palette used by the light theme only.
      // Dark mode keeps using the original gray/blue/cyan classes via `dark:` variants.
      colors: {
        ink: {
          DEFAULT: '#0F1B4C', // navy headings
          soft: '#475569', // paragraph text
          muted: '#64748B', // small meta text
        },
        az: {
          base: '#F3F1FF', // page background (soft lavender)
          ice: '#EEF3FF', // secondary background
          blue: '#DCE7FF',
          lavender: '#E8E3FF',
          cyan: '#DDF6FB',
          border: '#DCE6F5',
        },
      },
      backgroundImage: {
        // Colourful pastel backgrounds — a different mix of light colours for every section
        'mesh-hero':
          'radial-gradient(circle at 8% 12%, #DDD6FE 0, transparent 45%), radial-gradient(circle at 92% 10%, #BAE6FD 0, transparent 45%), radial-gradient(circle at 55% 100%, #FBCFE8 0, transparent 50%), radial-gradient(circle at 5% 90%, #A5F3FC 0, transparent 40%), radial-gradient(circle at 98% 70%, #C7D2FE 0, transparent 40%), linear-gradient(135deg, #EEF2FF, #F5F3FF 50%, #ECFEFF)',
        // About
        'mesh-lavender':
          'radial-gradient(circle at 0% 0%, #DDD6FE 0, transparent 50%), radial-gradient(circle at 100% 100%, #FBCFE8 0, transparent 50%), radial-gradient(circle at 100% 0%, #C7D2FE 0, transparent 40%), linear-gradient(135deg, #F5F3FF, #FDF4FF)',
        // Skills
        'mesh-sky':
          'radial-gradient(circle at 100% 0%, #BAE6FD 0, transparent 50%), radial-gradient(circle at 0% 100%, #A5F3FC 0, transparent 50%), radial-gradient(circle at 50% 50%, #E0E7FF 0, transparent 60%), linear-gradient(135deg, #EFF6FF, #ECFEFF)',
        // Projects
        'mesh-peach':
          'radial-gradient(circle at 0% 0%, #FED7AA 0, transparent 45%), radial-gradient(circle at 100% 100%, #FBCFE8 0, transparent 50%), radial-gradient(circle at 100% 0%, #FDE68A 0, transparent 38%), linear-gradient(135deg, #FFF7ED, #FDF2F8)',
        // Experience
        'mesh-dawn':
          'radial-gradient(circle at 100% 0%, #C7D2FE 0, transparent 50%), radial-gradient(circle at 0% 100%, #BAE6FD 0, transparent 50%), radial-gradient(circle at 0% 0%, #DDD6FE 0, transparent 40%), linear-gradient(135deg, #EEF2FF, #F0F9FF)',
        // Certifications
        'mesh-blush':
          'radial-gradient(circle at 0% 0%, #FBCFE8 0, transparent 48%), radial-gradient(circle at 100% 100%, #DDD6FE 0, transparent 50%), radial-gradient(circle at 100% 0%, #FED7AA 0, transparent 38%), linear-gradient(135deg, #FDF2F8, #F5F3FF)',
        // Highlights
        'mesh-mint':
          'radial-gradient(circle at 100% 0%, #A7F3D0 0, transparent 48%), radial-gradient(circle at 0% 100%, #BAE6FD 0, transparent 50%), radial-gradient(circle at 0% 0%, #FDE68A 0, transparent 35%), linear-gradient(135deg, #ECFDF5, #F0F9FF)',
        // Contact
        'mesh-sunset':
          'radial-gradient(circle at 0% 0%, #DDD6FE 0, transparent 48%), radial-gradient(circle at 100% 100%, #FED7AA 0, transparent 48%), radial-gradient(circle at 100% 0%, #FBCFE8 0, transparent 40%), linear-gradient(135deg, #F5F3FF, #FFF7ED)',
        'mesh-footer': 'linear-gradient(90deg, #C7D2FE, #FBCFE8 50%, #BAE6FD)',
        'dot-grid': 'radial-gradient(#818CF8 1.2px, transparent 1.3px)',
      },
      boxShadow: {
        glass: '0 10px 30px -12px rgba(37, 99, 235, 0.20), 0 2px 8px -2px rgba(15, 27, 76, 0.06)',
        'glass-hover': '0 22px 44px -16px rgba(79, 70, 229, 0.30), 0 4px 12px -4px rgba(37, 99, 235, 0.14)',
      },
    },
  },
  plugins: [require('@tailwindcss/aspect-ratio')],
};
