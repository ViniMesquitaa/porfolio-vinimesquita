import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import {
  SiReact,
  SiTypescript,
  SiDotnet,
  SiPostgresql,
  SiTailwindcss,
  SiDocker,
  SiPython,
  SiNodedotjs,
  SiOpenai,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

const ease = [0.16, 1, 0.3, 1] as const

interface TechItem { name: string; role: string; desc: string }

const TECH_ICON: Record<string, IconType> = {
  'React':        SiReact,
  '.NET':         SiDotnet,
  'PostgreSQL':   SiPostgresql,
  'TypeScript':   SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  'Docker':       SiDocker,
}

const TECH_HUE: Record<string, string> = {
  'React':        '#61dafb',
  '.NET':         '#512bd4',
  'PostgreSQL':   '#4169e1',
  'TypeScript':   '#3178c6',
  'Tailwind CSS': '#38bdf8',
  'Docker':       '#2496ed',
}

const AI_TOOLS: { name: string; Icon: IconType; color: string; role: string }[] = [
  { name: 'Python',  Icon: SiPython,   color: '#3776ab', role: 'Backend' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933', role: 'Backend' },
  { name: 'OpenAI',  Icon: SiOpenai,   color: '#10a37f', role: 'AI' },
  { name: 'n8n',     Icon: (() => (
    <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ea4b71', lineHeight: 1 }}>n8n</span>
  )) as unknown as IconType, color: '#ea4b71', role: 'Automation' },
]

export default function Technology() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const items = t('tech.items', { returnObjects: true }) as TechItem[]
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!modalOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [modalOpen])

  return (
    <section
      id="stack"
      className="py-28 md:py-44 px-5 md:px-8"
      style={{ background: 'transparent', borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-[1500px] mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 16 }}
          transition={{ duration: 0.65, ease }}
          className="flex items-center gap-5 mb-14"
        >
          <span className="text-[0.55rem] tracking-[0.32em] uppercase font-medium tabular-nums opacity-30" style={{ color: 'var(--accent)' }}>
            02
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--grad-div)' }} />
          <span className="text-[0.58rem] tracking-[0.3em] uppercase font-medium opacity-40" style={{ color: 'var(--accent)' }}>
            {t('tech.label')}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 28 }}
          transition={{ duration: 0.85, delay: 0.08, ease }}
          className="font-extralight leading-[1.04] tracking-[-0.025em] mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 4.4rem)', color: 'var(--fg)' }}
        >
          {t('tech.h1')}<br />{t('tech.h2')}
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {items.map((item, i) => (
            <TechCard key={item.name} item={item} index={i} inView={inView} />
          ))}
        </div>

        {/* AI & Automation trigger */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 12 }}
          transition={{ duration: 0.55, delay: 0.08 + items.length * 0.06 + 0.1, ease }}
          className="mt-5 flex justify-end"
        >
          <button
            onClick={() => setModalOpen(true)}
            className="group flex items-center gap-2 rounded-full px-4 py-2 text-[0.72rem] font-medium tracking-[0.04em] transition-all duration-200"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--accent)',
              background: 'transparent',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-dim)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            IA & Automação
            <span
              className="w-4 h-4 rounded-full flex items-center justify-center text-[0.65rem] font-bold transition-transform duration-200 group-hover:rotate-45"
              style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
            >
              +
            </span>
          </button>
        </motion.div>
      </div>

      {/* AI Modal */}
      <AnimatePresence>
        {modalOpen && <AIModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  )
}

function TechCard({ item, index, inView }: { item: TechItem; index: number; inView: boolean }) {
  const ease = [0.16, 1, 0.3, 1] as const
  const Icon = TECH_ICON[item.name]
  const hue = TECH_HUE[item.name] ?? 'var(--accent)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 18 }}
      transition={{ duration: 0.55, delay: 0.08 + index * 0.06, ease }}
      className="group relative p-5 rounded-2xl cursor-default transition-all duration-200"
      style={{
        background: 'var(--bg-up)',
        border: '1px solid var(--border)',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = hue + '55'
        el.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'var(--border)'
        el.style.transform = 'translateY(0)'
      }}
    >
      <div className="flex items-start justify-between mb-4">
        {Icon ? (
          <Icon size={28} style={{ color: hue, flexShrink: 0 }} aria-hidden />
        ) : (
          <span className="text-2xl" style={{ color: hue }}>◆</span>
        )}
        <span
          className="text-[0.5rem] tracking-[0.16em] uppercase font-semibold px-2 py-0.5 rounded-full"
          style={{ color: hue, background: hue + '15', border: `1px solid ${hue}28` }}
        >
          {item.role}
        </span>
      </div>

      <h3 className="font-medium text-[0.98rem] tracking-[-0.01em] mb-1.5" style={{ color: 'var(--fg-muted)' }}>
        {item.name}
      </h3>
      <p className="text-[0.76rem] font-light leading-relaxed" style={{ color: 'var(--fg-faint)' }}>
        {item.desc}
      </p>
    </motion.div>
  )
}

function AIModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ backdropFilter: 'blur(12px)', background: 'rgba(0,0,0,0.55)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 8 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-sm rounded-3xl p-7"
        style={{
          background: 'var(--bg-up)',
          border: '1px solid var(--border)',
          boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-medium text-[0.98rem] tracking-[-0.01em]" style={{ color: 'var(--fg)' }}>
              IA & Automação
            </h3>
            <p className="text-[0.72rem] mt-0.5" style={{ color: 'var(--fg-faint)' }}>
              Stack de inteligência artificial
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 transition-colors duration-150"
            style={{ color: 'var(--fg-faint)', background: 'var(--accent-dim)' }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg)')}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg-faint)')}
            aria-label="Fechar"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3">
          {AI_TOOLS.map(({ name, Icon, color, role }) => (
            <div
              key={name}
              className="flex flex-col items-start gap-3 p-4 rounded-2xl transition-all duration-200"
              style={{
                background: color + '0d',
                border: `1px solid ${color}22`,
              }}
            >
              <div className="flex w-full items-start justify-between">
                <Icon size={32} style={{ color }} aria-hidden />
                <span
                  className="text-[0.48rem] tracking-[0.14em] uppercase font-semibold px-1.5 py-0.5 rounded-full"
                  style={{ color, background: color + '20', border: `1px solid ${color}30` }}
                >
                  {role}
                </span>
              </div>
              <span className="text-[0.82rem] font-medium" style={{ color: 'var(--fg-muted)' }}>
                {name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
