import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const ease = [0.16, 1, 0.3, 1] as const

interface Step { title: string; desc: string }

function StepRow({
  step,
  index,
  active,
  onActivate,
  inView,
}: {
  step: Step
  index: number
  active: boolean
  onActivate: () => void
  inView: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const on = active || hovered

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 16 }}
      transition={{ duration: 0.6, delay: 0.14 + index * 0.08, ease }}
      onClick={onActivate}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full text-left flex items-start gap-5 py-6 pl-4 -ml-4"
      style={{
        borderTop: '1px solid var(--border)',
        boxShadow: active
          ? 'inset 2px 0 0 var(--accent)'
          : hovered
          ? 'inset 2px 0 0 rgba(34,211,238,0.3)'
          : 'inset 2px 0 0 transparent',
        background: active ? 'rgba(34,211,238,0.025)' : 'transparent',
        transition: 'box-shadow 0.3s ease, background 0.3s ease',
        cursor: 'pointer',
      }}
    >
      <span
        className="text-[0.52rem] tracking-[0.22em] tabular-nums font-medium flex-shrink-0 mt-0.5"
        style={{
          color: active ? 'var(--accent)' : 'rgba(228,238,246,0.2)',
          transition: 'color 0.3s ease',
          width: '1.6rem',
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="flex-1 min-w-0">
        <p
          className="font-medium leading-snug mb-1 transition-colors duration-300"
          style={{
            fontSize: 'clamp(0.88rem, 1.2vw, 1.02rem)',
            color: on ? 'var(--fg)' : 'var(--fg-muted)',
          }}
        >
          {step.title}
        </p>
        <p
          className="text-[0.76rem] font-light leading-relaxed transition-colors duration-300"
          style={{ color: on ? 'rgba(228,238,246,0.45)' : 'rgba(228,238,246,0.24)' }}
        >
          {step.desc}
        </p>
      </div>
    </motion.button>
  )
}

export default function Process() {
  const { t } = useTranslation()
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-8%' })
  const steps = t('process.steps', { returnObjects: true }) as Step[]
  const [active, setActive] = useState(0)

  return (
    <section
      id="process"
      style={{ borderTop: '1px solid var(--border)', overflow: 'hidden', position: 'relative' }}
    >
      {/* Label — padding próprio no topo */}
      <div className="max-w-[1500px] mx-auto px-5 md:px-8 pt-28 md:pt-44">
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
            03
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--grad-div)' }} />
          <span
            className="text-[0.58rem] tracking-[0.3em] uppercase font-medium opacity-40"
            style={{ color: 'var(--accent)' }}
          >
            {t('process.label')}
          </span>
        </motion.div>
      </div>

      {/* Layout: robô esquerda | conteúdo direita */}
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row items-stretch">

        {/* ESQUERDA — só a foto, sobe até o topo da section */}
        <motion.div
          initial={{ opacity: 0, x: -200 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -200 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex lg:w-1/2 items-start justify-center"
          style={{
            marginTop: '8rem',
            paddingLeft: '1.25rem',
            paddingBottom: '4rem',
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: '860px' }}>
            {/* Glow */}
            <div
              style={{
                position: 'absolute',
                inset: '10% 0 0 5%',
                background:
                  'radial-gradient(ellipse 70% 60% at 45% 55%, rgba(34,211,238,0.10) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
            <motion.img
              src="/robot-point.png"
              alt="Robô"
              draggable={false}
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.3 }}
              style={{
                width: '100%',
                display: 'block',
                filter: 'drop-shadow(0 16px 40px rgba(34,211,238,0.08))',
                userSelect: 'none',
                position: 'relative',
                zIndex: 1,
              }}
            />
          </div>
        </motion.div>

        {/* DIREITA — heading + steps */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 20 }}
          transition={{ duration: 0.85, delay: 0.18, ease }}
          className="w-full lg:w-1/2 px-5 md:px-8 pt-8 lg:pt-0 pb-20 md:pb-44"
          style={{ position: 'relative', zIndex: 1 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 24 }}
            transition={{ duration: 0.85, delay: 0.08, ease }}
            className="font-extralight leading-[1.03] tracking-[-0.026em] mb-8"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.8rem)', color: 'var(--fg)' }}
          >
            {t('process.h1')}
            <br />
            <span style={{ color: 'rgba(228,238,246,0.42)' }}>{t('process.h2')}</span>
          </motion.h2>

          <p
            className="text-[0.82rem] font-light leading-relaxed mb-10"
            style={{ color: 'var(--fg-faint)', maxWidth: '420px' }}
          >
            {t('process.label') === 'How I Build'
              ? 'A disciplined, repeatable process that minimises waste and maximises output quality at every stage.'
              : 'Um processo disciplinado e repetível que minimiza desperdício e maximiza a qualidade em cada etapa.'}
          </p>

          {steps.map((step, i) => (
            <StepRow
              key={step.title}
              step={step}
              index={i}
              active={active === i}
              onActivate={() => setActive(prev => (prev === i ? -1 : i))}
              inView={inView}
            />
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />

          <p
            className="mt-4 text-[0.54rem] tracking-[0.2em] uppercase"
            style={{ color: 'rgba(228,238,246,0.16)' }}
          >
            {active >= 0 ? `${active + 1} / ${steps.length}` : '—'}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
