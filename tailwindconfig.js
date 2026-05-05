tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          syne: ['Syne', 'sans-serif'],
          dm:   ['DM Sans', 'sans-serif'],
        },
        keyframes: {
          pulse2: {
            '0%,100%': { boxShadow: '0 0 0 0 rgba(124,58,237,0.5)' },
            '50%':      { boxShadow: '0 0 0 6px rgba(124,58,237,0)' },
          },
          float1: {
            '0%,100%': { transform: 'translateY(0) rotate(-1deg)' },
            '50%':      { transform: 'translateY(-10px) rotate(-1deg)' },
          },
          float2: {
            '0%,100%': { transform: 'translateY(0) rotate(1.5deg)' },
            '50%':      { transform: 'translateY(-8px) rotate(1.5deg)' },
          },
          breathe: {
            '0%,100%': { opacity:'0.6', transform:'translate(-50%,-50%) scale(1)' },
            '50%':      { opacity:'1',   transform:'translate(-50%,-50%) scale(1.08)' },
          },
          scrollDrop: {
            '0%,100%': { transform:'scaleY(0)', transformOrigin:'top' },
            '50%':      { transform:'scaleY(1)', transformOrigin:'top' },
          },
          fadeUp: {
            from: { opacity:'0', transform:'translateY(20px)' },
            to:   { opacity:'1', transform:'translateY(0)' },
          },
        },
        animation: {
          pulse2:     'pulse2 2s ease-in-out infinite',
          float1:     'float1 4s ease-in-out infinite',
          float2:     'float2 3.5s ease-in-out infinite',
          breathe:    'breathe 4s ease-in-out infinite',
          scrollDrop: 'scrollDrop 1.5s ease-in-out infinite',
          fadeUp:     'fadeUp 1s 2.5s forwards',
        },
      }
    }
  }