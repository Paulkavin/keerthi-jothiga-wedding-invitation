import type { Config } from 'tailwindcss'
import { theme } from './src/config/theme'
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: theme.colors, fontFamily: theme.fonts } },
} satisfies Config
