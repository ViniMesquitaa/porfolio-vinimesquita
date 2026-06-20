import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'

export type FocusRailItem = {
  id: string | number
  title: string
  description?: string
  imageSrc: string
  href?: string
  meta?: string
}

interface FocusRailProps {
  items: FocusRailItem[]
  initialIndex?: number
  loop?: boolean
  autoPlay?: boolean
  interval?: number
  className?: string
}

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

const BASE_SPRING = { type: 'spring' as const, stiffness: 260, damping: 28, mass: 1 }
const TAP_SPRING  = { type: 'spring' as const, stiffness: 400, damping: 20, mass: 1 }

export function FocusRail({
  items,
  initialIndex = 0,
  loop = true,
  autoPlay = false,
  interval = 4000,
  className = '',
}: FocusRailProps) {
  const [active, setActive] = React.useState(initialIndex)
  const [isHovering, setIsHovering] = React.useState(false)

  const count = items.length
  const activeIndex = wrap(0, count, active)
  const activeItem = items[activeIndex]

  const handlePrev = React.useCallback(() => {
    if (!loop && active === 0) return
    setActive(p => p - 1)
  }, [loop, active])

  const handleNext = React.useCallback(() => {
    if (!loop && active === count - 1) return
    setActive(p => p + 1)
  }, [loop, active, count])

  React.useEffect(() => {
    if (!autoPlay || isHovering) return
    const timer = setInterval(handleNext, interval)
    return () => clearInterval(timer)
  }, [autoPlay, isHovering, handleNext, interval])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrev()
    if (e.key === 'ArrowRight') handleNext()
  }

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const swipe = Math.abs(offset.x) * velocity.x
    if (swipe < -10000) handleNext()
    else if (swipe > 10000) handlePrev()
  }

  const visibleOffsets = [-2, -1, 0, 1, 2]

  return (
    <div
      className={`group relative flex flex-col h-[520px] w-full outline-none select-none overflow-visible ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      {/* 3D Card Rail */}
      <div className="relative flex flex-1 flex-col justify-center px-4 md:px-8 overflow-hidden">
        <motion.div
          className="relative mx-auto flex h-[340px] w-full max-w-6xl items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ perspective: '1100px' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={onDragEnd}
        >
          {visibleOffsets.map(offset => {
            const absIndex = active + offset
            const index = wrap(0, count, absIndex)
            const item = items[index]
            if (!loop && (absIndex < 0 || absIndex >= count)) return null

            const isCenter = offset === 0
            const dist = Math.abs(offset)

            return (
              <motion.div
                key={absIndex}
                className={`absolute rounded-2xl overflow-hidden ${isCenter ? 'z-20' : 'z-10'}`}
                style={{
                  width: '560px',
                  aspectRatio: '16/9',
                  background: 'var(--bg-up)',
                  border: isCenter ? '1px solid var(--border)' : '1px solid transparent',
                  boxShadow: isCenter
                    ? '0 40px 80px rgba(0,0,0,0.45), 0 0 0 1px var(--border)'
                    : 'none',
                }}
                initial={false}
                animate={{
                  x: offset * 600,
                  z: -dist * 150,
                  scale: isCenter ? 1 : 0.82,
                  rotateY: offset * -12,
                  opacity: isCenter ? 1 : Math.max(0.08, 1 - dist * 0.52),
                  filter: `blur(${isCenter ? 0 : dist * 4.5}px) brightness(${isCenter ? 1 : 0.45})`,
                }}
                transition={{
                  scale: isCenter ? TAP_SPRING : BASE_SPRING,
                  default: BASE_SPRING,
                }}
                onClick={() => { if (offset !== 0) setActive(p => p + offset) }}
              >
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="h-full w-full object-cover pointer-events-none"
                  loading="lazy"
                  decoding="async"
                />
                {/* bottom fade */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)' }}
                />
                {isCenter && (
                  <div className="absolute bottom-0 inset-x-0 px-5 pb-5">
                    <p style={{
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '0.78rem',
                      fontWeight: 400,
                      letterSpacing: '0.01em',
                    }}>
                      {item.title}
                    </p>
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Info + controls row */}
        <div className="mx-auto mt-10 flex w-full max-w-5xl flex-col items-center justify-between gap-5 md:flex-row pointer-events-auto">
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left" style={{ minHeight: '7rem', justifyContent: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                transition={{ duration: 0.26 }}
                className="space-y-2"
              >
                {activeItem.meta && (
                  <span style={{
                    color: 'var(--accent)',
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.16em',
                    display: 'block',
                  }}>
                    {activeItem.meta}
                  </span>
                )}
                <h3 style={{
                  color: 'var(--fg)',
                  fontSize: 'clamp(1.35rem, 2.8vw, 2rem)',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}>
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p style={{
                    color: 'var(--fg-faint)',
                    fontSize: '0.82rem',
                    fontWeight: 300,
                    lineHeight: 1.65,
                    maxWidth: '28rem',
                  }}>
                    {activeItem.description}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div
              className="flex items-center gap-1 rounded-full p-1"
              style={{ background: 'var(--bg-up)', border: '1px solid var(--border)' }}
            >
              <button
                onClick={handlePrev}
                className="rounded-full p-2.5 transition-colors duration-150"
                style={{ color: 'var(--fg-faint)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg)')}
                onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg-faint)')}
                aria-label="Previous"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span style={{
                color: 'var(--fg-faint)',
                fontSize: '0.62rem',
                fontFamily: 'monospace',
                minWidth: '2.4rem',
                textAlign: 'center' as const,
              }}>
                {activeIndex + 1} / {count}
              </span>
              <button
                onClick={handleNext}
                className="rounded-full p-2.5 transition-colors duration-150"
                style={{ color: 'var(--fg-faint)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg)')}
                onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg-faint)')}
                aria-label="Next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {activeItem.href && (
              <a
                href={activeItem.href}
                className="flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.76rem] font-semibold transition-opacity duration-200 hover:opacity-80"
                style={{ background: 'var(--accent)', color: '#050508' }}
              >
                Ver
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Dots indicator */}
      <div className="flex items-center justify-center gap-1.5 pb-2 pointer-events-auto">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? '20px' : '5px',
              height: '5px',
              background: i === activeIndex ? 'var(--accent)' : 'var(--border)',
            }}
            aria-label={`Go to ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
