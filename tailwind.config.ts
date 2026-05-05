import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'm-50': '#F3F4F9',
        'm-100': '#CED1D1',
        'm-200': '#808484',
        'm-300': '#787878',
        'm-400': '#6E7171',
        'm-500': '#3B3E3E',
        'm-600': '#2E3030',
        'm-700': '#202222',
        'm-800': '#171818',
        'm-900': '#0E0F0F',
        'lime-primary': '#D5FE52',
        'lime-100': '#E4FF8F',
        'lime-300': '#C0EF2A',
        'meiro-red': '#FF7C7C',
        'tp-green': '#00B67A',
        'g2-red': '#FF492C',
      },
      fontFamily: {
        hoves: ['"TT Hoves"', 'sans-serif'],
        // font-tt-regular / font-tt-medium / font-tt-demibold defined as
        // utility classes in globals.css to keep family + weight together.
      },
      fontSize: {
        'h1': ['50px', { lineHeight: '140%' }],
        'h2': ['40px', { lineHeight: '140%' }],
        'h3': ['32px', { lineHeight: '140%' }],
        'h4': ['24px', { lineHeight: '140%' }],
        'h5': ['20px', { lineHeight: '130%' }],
        'h6': ['17px', { lineHeight: '140%' }],
        's1': ['20px', { lineHeight: '130%' }],
        's2': ['18px', { lineHeight: '130%' }],
        's3': ['17px', { lineHeight: '130%' }],
        's4': ['16px', { lineHeight: '125%' }],
        't1': ['20px', { lineHeight: '150%' }],
        'body-2': ['18px', { lineHeight: '150%' }],
        'body-3': ['17px', { lineHeight: '140%' }],
        'body-4': ['16px', { lineHeight: '150%' }],
      },
      maxWidth: {
        'container': '1200px',
        'container-lg': '1280px',
      },
      borderRadius: {
        '4xl': '32px',
        '5xl': '40px',
        '6xl': '48px',
      }
    },
  },
  plugins: [],
}

export default config
