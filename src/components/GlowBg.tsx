/**
 * Pure-CSS ambient glow background.
 * Uses a static radial gradient animated via CSS @keyframes opacity only.
 * opacity animation is GPU-composited — essentially zero CPU cost.
 * Replaces the SVG feTurbulence approach that was causing frame drops.
 */
export default function GlowBg() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      {/* Top-center primary glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 90% 65% at 50% 15%, var(--glow-a) 0%, transparent 70%)',
          animation: 'glow-breathe 14s ease-in-out infinite',
          willChange: 'opacity',
        }}
      />
      {/* Bottom-right secondary glow (offset phase) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 55% 45% at 78% 82%, var(--glow-b) 0%, transparent 65%)',
          animation: 'glow-breathe 18s ease-in-out infinite reverse',
          willChange: 'opacity',
        }}
      />
    </div>
  )
}
