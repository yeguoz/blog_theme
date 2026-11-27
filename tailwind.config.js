/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: 'selector',
  theme: {
    extend: {
      typography: () => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': 'var(--text-secondary)',
            '--tw-prose-headings': 'var(--text-primary)',
            '--tw-prose-lead': 'var(--text-secondary)',
            '--tw-prose-links': 'var(--color-clay-500)',
            '--tw-prose-bold': 'var(--text-primary)',
            '--tw-prose-counters': 'var(--text-muted)',
            '--tw-prose-bullets': 'var(--color-clay-500)',
            '--tw-prose-hr': 'var(--border-subtle)',
            '--tw-prose-quotes': 'var(--text-primary)',
            '--tw-prose-quote-borders': 'var(--color-clay-500)',
            '--tw-prose-captions': 'var(--text-muted)',
            '--tw-prose-code': 'var(--color-clay-700)',
            '--tw-prose-th-borders': 'var(--border-subtle)',
            '--tw-prose-td-borders': 'var(--border-subtle)',

            a: {
              color: 'var(--color-clay-500)',
              '&:hover': {
                color: 'var(--color-clay-600)',
              },
              textDecoration: 'none',
            },

            hr: {
              borderColor: 'var(--border-subtle)',
            },

            code: {
              backgroundColor: 'var(--bg-code-inline)',
              color: 'var(--color-clay-700)',
              padding: '0.18em 0.42em',
              borderRadius: '0.4rem',
              fontWeight: '400',
            },
            'pre code': {
              backgroundColor: 'transparent',
              color: 'inherit',
              padding: '0',
              borderRadius: '0',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },

            blockquote: {
              fontStyle: 'italic',
              borderLeftWidth: '0.25em',
              borderLeftColor: 'var(--color-clay-500)',
              color: 'var(--text-secondary)',
            },
            'blockquote p:first-of-type::before': {
              content: '""',
            },
            'blockquote p:last-of-type::after': {
              content: '""',
            },

            'ul > li::marker': {
              color: 'var(--color-clay-500)',
            },

            u: {
              color: 'var(--color-clay-500)',
              textDecorationColor: 'var(--color-clay-500)',
            },
            del: {
              color: 'var(--text-muted)',
              textDecoration: 'line-through',
              textDecorationColor: 'var(--color-clay-400)',
              textDecorationThickness: '0.15em',
            },
            em: {
              color: 'var(--color-clay-600)',
              fontStyle: 'italic',
            },
            'table strong': {
              color: 'var(--text-primary)',
            },
          },
        },

        invert: {
          css: {
            '--tw-prose-invert-body': 'var(--text-secondary)',
            '--tw-prose-invert-headings': 'var(--text-primary)',
            '--tw-prose-invert-lead': 'var(--text-secondary)',
            '--tw-prose-invert-links': 'var(--color-clay-400)',
            '--tw-prose-invert-bold': 'var(--text-primary)',
            '--tw-prose-invert-counters': 'var(--text-muted)',
            '--tw-prose-invert-bullets': 'var(--color-clay-400)',
            '--tw-prose-invert-hr': 'var(--border-subtle)',
            '--tw-prose-invert-quotes': 'var(--text-primary)',
            '--tw-prose-invert-quote-borders': 'var(--color-clay-400)',
            '--tw-prose-invert-captions': 'var(--text-muted)',
            '--tw-prose-invert-code': 'var(--color-clay-300)',
            '--tw-prose-invert-th-borders': 'var(--border-subtle)',
            '--tw-prose-invert-td-borders': 'var(--border-subtle)',

            a: {
              color: 'var(--color-clay-400)',
              '&:hover': {
                color: 'var(--color-clay-300)',
              },
            },
            code: {
              backgroundColor: 'var(--bg-code-inline)',
              color: 'var(--color-clay-300)',
            },
            'pre code': {
              backgroundColor: 'transparent',
              color: 'inherit',
            },
            blockquote: {
              borderLeftColor: 'var(--color-clay-400)',
              color: 'var(--text-secondary)',
            },
            'ul > li::marker': {
              color: 'var(--color-clay-400)',
            },
            em: {
              color: 'var(--color-clay-300)',
            },
            hr: {
              borderColor: 'var(--border-subtle)',
            },
            'table strong': {
              color: 'var(--text-primary)',
            },
          },
        },
      }),
    },
  },
};
