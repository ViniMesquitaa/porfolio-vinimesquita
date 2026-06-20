import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const ease = [0.16, 1, 0.3, 1] as const

const PROJECT_IMAGES: Record<string, string> = {
  'Studio AriBeauty':
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=85',
  'Planning Study':
    'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&q=85',
  'PersonalizeA4':
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85',
}

interface ProjectItem {
  title: string
  desc: string
  tech: string[]
  year: string
}

function ProjectCard({ item }: { item: ProjectItem }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex-shrink-0 overflow-hidden rounded-2xl select-none"
      style={{ width: 'min(520px, calc(100vw - 2.5rem))', aspectRatio: '16 / 9', cursor: 'grab' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={PROJECT_IMAGES[item.title] ?? 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=85'}
        alt={item.title}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.05)' : 'scale(1.0)' }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(5,5,8,0.96) 0%, rgba(5,5,8,0.55) 45%, rgba(5,5,8,0.12) 100%)',
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex justify-end">
          <span
            className="text-[0.52rem] tracking-[0.18em] tabular-nums font-medium"
            style={{ color: 'rgba(228,238,246,0.3)' }}
          >
            {item.year}
          </span>
        </div>

        <div>
          <div className="flex flex-wrap gap-x-3 mb-2.5">
            {item.tech.map(tag => (
              <span
                key={tag}
                className="text-[0.52rem] tracking-[0.14em] uppercase font-medium transition-colors duration-300"
                style={{ color: hovered ? 'rgba(34,211,238,0.7)' : 'rgba(228,238,246,0.28)' }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h3
            className="font-extralight leading-[1.05] tracking-[-0.02em] mb-1.5 transition-colors duration-300"
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.6rem)',
              color: hovered ? '#e4eef6' : 'rgba(228,238,246,0.88)',
            }}
          >
            {item.title}
          </h3>

          <p
            className="text-[0.7rem] font-light leading-relaxed line-clamp-2 transition-colors duration-300"
            style={{ color: hovered ? 'rgba(228,238,246,0.48)' : 'rgba(228,238,246,0.32)' }}
          >
            {item.desc}
          </p>
        </div>
      </div>

      {/* Accent border on hover */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{
          boxShadow: 'inset 0 0 0 1px var(--accent)',
          opacity: hovered ? 0.32 : 0,
        }}
      />
    </div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const headerRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })
  const items = t('projects.items', { returnObjects: true }) as ProjectItem[]

  /* Drag-to-scroll */
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const dragScrollLeft = useRef(0)

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    dragStartX.current = e.clientX
    dragScrollLeft.current = railRef.current?.scrollLeft ?? 0
    if (railRef.current) railRef.current.style.cursor = 'grabbing'
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !railRef.current) return
    e.preventDefault()
    railRef.current.scrollLeft = dragScrollLeft.current - (e.clientX - dragStartX.current)
  }
  const stopDrag = () => {
    isDragging.current = false
    if (railRef.current) railRef.current.style.cursor = 'grab'
  }

  return (
    <section
      id="work"
      className="py-16 md:py-28"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      {/* Heading */}
      <div
        className="max-w-[1500px] mx-auto px-5 md:px-8"
        style={{ marginBottom: '3.5rem' }}
      >
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 16 }}
          transition={{ duration: 0.65, ease }}
          className="flex items-center gap-5 mb-14"
        >
          <span
            className="text-[0.55rem] tracking-[0.32em] uppercase font-medium tabular-nums opacity-30"
            style={{ color: 'var(--accent)' }}
          >
            01
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--grad-div)' }} />
          <span
            className="text-[0.58rem] tracking-[0.3em] uppercase font-medium opacity-40"
            style={{ color: 'var(--accent)' }}
          >
            {t('projects.label')}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 28 }}
          transition={{ duration: 0.85, delay: 0.08, ease }}
          className="font-extralight leading-[1.03] tracking-[-0.026em]"
          style={{ fontSize: 'clamp(2rem, 5vw, 4.4rem)', color: 'var(--fg)' }}
        >
          {t('projects.h1')}
          <br />
          <span style={{ color: 'rgba(228,238,246,0.42)' }}>{t('projects.h2')}</span>
        </motion.h2>
      </div>

      {/* Carousel — começa no padding do site, vai além da margem direita */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 32 }}
        transition={{ duration: 0.9, delay: 0.2, ease }}
        className="pl-5 md:pl-8"
      >
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: 'grab',
            paddingRight: '5rem',
            paddingBottom: '4px',
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {items.map(item => (
            <ProjectCard key={item.title} item={item} />
          ))}
        </div>
      </motion.div>

      {/* Hint */}
      <div
        className="max-w-[1500px] mx-auto px-5 md:px-8 flex justify-end"
        style={{ marginTop: '1rem' }}
      >
        <span
          className="text-[0.52rem] tracking-[0.2em] uppercase"
          style={{ color: 'rgba(228,238,246,0.18)' }}
        >
          arrastar →
        </span>
      </div>
    </section>
  )
}
