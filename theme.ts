import { createTheme, rem } from '@mantine/core';

export const BRAND_GRADIENT = { from: '#f83600', to: '#f9d423', deg: 105 };

export const theme = createTheme({
  primaryColor: 'gray',
  fontFamilyMonospace: '"SFMono-Regular", "SF Mono", Menlo, Consolas, monospace',
  defaultGradient: BRAND_GRADIENT,
  autoContrast: true,
  cursorType: 'pointer',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  headings: {
    fontWeight: '800',
    sizes: {
      h1: { fontSize: rem(56), lineHeight: '1.05' },
    },
  },
  radius: {
    default: 'md',
  },
  defaultRadius: 'md',
});
