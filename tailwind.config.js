/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        clay: {
          50: '#fdf8f6',
          100: '#fbeee9',
          200: '#f6dcd5',
          300: '#efbba0',
          400: '#e58e72',
          500: '#C15C42',
          600: '#a94630',
          700: '#8c3525',
          800: '#752e22',
          900: '#61281f',
          950: '#35120d',
        },
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            a: {
              color: theme('colors.clay.500'),
              '&:hover': {
                color: theme('colors.clay.600'),
              },
              textDecoration: 'none',
            },

            hr: {
              borderColor: theme('colors.stone.300'),
            },

            code: {
              backgroundColor: theme('colors.clay.300'),
              padding: '0.2em 0.4em',
              borderRadius: '0.45rem',
              fontWeight: '400',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },

            // 引用块
            blockquote: {
              fontStyle: 'italic',
              borderLeftWidth: '0.3em',
              borderLeftColor: theme('colors.clay.500'),
            },
            // 引用块内容去引号
            'blockquote p:first-of-type::before': {
              content: '""',
            },
            'blockquote p:last-of-type::after': {
              content: '""',
            },

            // ul 圆点
            'ul > li::marker': {
              color: theme('colors.clay.500'),
            },
            
            // 下划线
            'u': {
              color: theme('colors.clay.500'),
              textDecorationColor: theme('colors.clay.500'),
            },
            del: {
              color: theme('colors.clay.400'),
              textDecoration: "line-through",
              textDecorationColor: theme('colors.clay.500'),
              textDecorationThickness: '0.2em',
            },
            em: {
              color: theme('colors.clay.500'),
              fontStyle: 'italic',
            },
            // strong: {
            //   color: theme('colors.clay.600'),
            // },

            // 强制变为黑色
            'table strong': {
              color: theme('colors.black'),
            },
          },
        },

        // dark mode
        invert: {
          css: {
            code: {
              color: theme('colors.black'),
            },
            hr: {
              borderColor: theme('colors.gray.700'),
            },
            // 强制变为白色
            'table strong': {
              color: theme('colors.white'),
            },
          },
        },
      }),
    },
  },
}

