import defaultTheme from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        short: { raw: '(max-height: 500px)' },
      },
      fontFamily: {
        sans: ['Onest', ...defaultTheme.fontFamily.sans],
        display: ['Outfit', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      colors: {
        // Neutral scale for component border, underline, and surface utilities
        neutral: {
          100: '#F5F5F5',
          200: '#D4D4D4',
          300: '#B8B8B8',
          700: '#525252',
          800: '#383838',
          900: '#171717',
        },
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 3px 0 rgba(0, 0, 0, 0.02)',
        'subtle-hover': '0 4px 12px -2px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'subtle-dark': '0 1px 2px 0 rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.03)',
        'subtle-dark-hover': '0 4px 12px -2px rgba(0, 0, 0, 0.7), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
        'popover': '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 4px 10px -4px rgba(0, 0, 0, 0.04)',
        'popover-dark': '0 10px 25px -5px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.04)',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': '#262626',
            '--tw-prose-headings': '#111111',
            '--tw-prose-lead': '#262626',
            '--tw-prose-links': '#111111',
            '--tw-prose-bold': '#111111',
            '--tw-prose-counters': '#525252',
            '--tw-prose-bullets': '#525252',
            '--tw-prose-hr': '#D4D4D4',
            '--tw-prose-quotes': '#262626',
            '--tw-prose-quote-borders': '#525252',
            '--tw-prose-captions': '#525252',
            '--tw-prose-kbd': '#111111',
            '--tw-prose-kbd-shadows': 'rgb(17 17 17 / 10%)',
            '--tw-prose-code': '#111111',
            '--tw-prose-pre-code': '#F5F5F5',
            '--tw-prose-pre-bg': '#141414',
            '--tw-prose-th-borders': '#D4D4D4',
            '--tw-prose-td-borders': '#D4D4D4',
            '--tw-prose-invert-body': '#D4D4D4',
            '--tw-prose-invert-headings': '#F5F5F5',
            '--tw-prose-invert-lead': '#D4D4D4',
            '--tw-prose-invert-links': '#F5F5F5',
            '--tw-prose-invert-bold': '#F5F5F5',
            '--tw-prose-invert-counters': '#9E9E9E',
            '--tw-prose-invert-bullets': '#9E9E9E',
            '--tw-prose-invert-hr': '#383838',
            '--tw-prose-invert-quotes': '#D4D4D4',
            '--tw-prose-invert-quote-borders': '#9E9E9E',
            '--tw-prose-invert-captions': '#9E9E9E',
            '--tw-prose-invert-kbd': '#F5F5F5',
            '--tw-prose-invert-kbd-shadows': 'rgb(245 245 245 / 10%)',
            '--tw-prose-invert-code': '#F5F5F5',
            '--tw-prose-invert-pre-code': '#F5F5F5',
            '--tw-prose-invert-pre-bg': '#141414',
            '--tw-prose-invert-th-borders': '#383838',
            '--tw-prose-invert-td-borders': '#383838',
            hr: {
              marginTop: '2.25em',
              marginBottom: '2.25em',
            },
            blockquote: {
              fontWeight: '400',
              fontStyle: 'normal',
              marginInlineStart: '0.5rem',
              borderInlineStartWidth: '1px',
              paddingInlineStart: '0.5rem',
              quotes: 'none',
            },
            'blockquote p:first-of-type::before': {
              content: 'none',
            },
            'blockquote p:last-of-type::after': {
              content: 'none',
            },
            h1: {
              fontWeight: '600',
            },
            h2: {
              fontWeight: '600',
            },
            'h1 strong': {
              fontWeight: '600',
            },
            'h2 strong': {
              fontWeight: '600',
            },
            'h3 strong': {
              fontWeight: '600',
            },
            'h4 strong': {
              fontWeight: '600',
            },
            h4: {
              fontSize: '1.08em',
              lineHeight: '1.45',
            },
            kbd: {
              fontFamily: theme('fontFamily.mono').join(', '),
              fontWeight: '500',
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
