import { useTheme } from '@/context/ThemeContext'

// SVG feTurbulence noise rendered once → cached as raster image, zero per-frame CPU.
// Only the gradient orbs animate via CSS opacity (GPU composited).
const NOISE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
  '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/></filter>' +
  '<rect width="300" height="300" filter="url(#n)"/>' +
  '</svg>'

const NOISE_URL = `url("data:image/svg+xml;base64,${btoa(NOISE_SVG)}")`

export default function NoiseBg() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      style={{ transition: 'opacity 0.3s ease' }}
    >
      {/* Grain texture — static, no animation, zero runtime cost */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: NOISE_URL,
          backgroundSize: '300px 300px',
          opacity: isDark ? 0.055 : 0.04,
          mixBlendMode: isDark ? 'screen' : 'multiply',
        }}
      />

      {/* Top-center primary orb */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 88% 62% at 50% 0%, var(--glow-a) 0%, transparent 70%)',
          animation: 'glow-breathe 13s ease-in-out infinite',
        }}
      />

      {/* Bottom-right accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 44% at 86% 96%, var(--glow-b) 0%, transparent 60%)',
          animation: 'glow-breathe 20s ease-in-out infinite reverse',
        }}
      />

      {/* Left-side accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 50% 50% at 6% 44%, var(--glow-b) 0%, transparent 62%)',
          animation: 'glow-breathe 17s ease-in-out infinite 5s',
        }}
      />
    </div>
  )
}
