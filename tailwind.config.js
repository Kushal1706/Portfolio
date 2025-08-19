/**@type{import('tailwindcss').config} */
export default{
  darkMode: 'class',
  content:[
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme:{
    extend:{
      colors:{
        primary:'#2563EB',
        secondary:'#64748B',
        accent:'#FBBF24',
        background:'#F9FAFB',
        textPrimary: '#111827', 
        textSecondary: '#6B7280',
      },
      fontFamily:{
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins:[],
}