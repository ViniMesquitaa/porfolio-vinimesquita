import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const ease = [0.16, 1, 0.3, 1] as const

const ROBOT_WAVE = '/robot-wave.png'

const links = [
  { label: 'marcos.vinicius@veridiait.com.br', href: 'mailto:marcos.vinicius@veridiait.com.br' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
]

export default function Contact() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 md:py-52 px-5 md:px-8"
      style={{ background: 'transparent', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}
    >
      <div className="max-w-[1500px] mx-auto w-full" style={{ position: 'relative' }}>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 16 }}
          transition={{ duration: 0.65, ease }}
          className="flex items-center gap-5 mb-14"
        >
          <span
            className="text-[0.55rem] tracking-[0.32em] uppercase font-medium tabular-nums opacity-30"
            style={{ color: 'var(--accent)' }}
          >
            04
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--grad-div)' }} />
          <span
            className="text-[0.58rem] tracking-[0.3em] uppercase font-medium opacity-40"
            style={{ color: 'var(--accent)' }}
          >
            {t('contact.label')}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 36 }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
          className="font-extralight leading-[1.0] tracking-[-0.03em] mb-10"
          style={{ fontSize: 'clamp(2.6rem, 7.5vw, 7.5rem)', color: 'var(--fg)', position: 'relative', zIndex: 1 }}
        >
          {t('contact.h1')}
          <br />
          {t('contact.h2')}
        </motion.h2>

        {/* Robô — flutuando acima dos links, ancorado à direita */}
        <motion.div
          initial={{ opacity: 0, x: 220 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 220 }}
          transition={{ duration: 1.2, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block"
          style={{
            position: 'absolute',
            right: '4%',
            bottom: '3rem',
            width: 'min(680px, 50vw)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '5% 0 0 0',
              background:
                'radial-gradient(ellipse 70% 65% at 50% 55%, rgba(34,211,238,0.09) 0%, transparent 70%)',
            }}
          />
          <motion.img
            src={ROBOT_WAVE}
            alt="Robô acenando"
            draggable={false}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            style={{
              width: '100%',
              position: 'relative',
              zIndex: 1,
              filter: 'drop-shadow(0 12px 32px rgba(34,211,238,0.07))',
              userSelect: 'none',
            }}
          />
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 18 }}
          transition={{ duration: 0.75, delay: 0.2, ease }}
          className="flex flex-col sm:flex-row gap-7 sm:gap-10 mb-28"
        >
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3 text-[0.82rem] font-light tracking-[0.01em] transition-colors duration-200"
              style={{ color: 'var(--fg-faint)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg-faint)')}
            >
              <span className="w-5 h-px flex-shrink-0" style={{ background: 'currentColor' }} />
              {link.label}
            </a>
          ))}
        </motion.div>

        {/* Footer bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="flex items-center justify-between pt-8"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <span
            className="text-[0.57rem] tracking-[0.22em] uppercase font-medium opacity-25"
            style={{ color: 'var(--accent)' }}
          >
            Marcos Vinícius © 2025
          </span>
          <span
            className="text-[0.57rem] tracking-[0.22em] uppercase font-medium opacity-20 hidden sm:block"
            style={{ color: 'var(--accent)' }}
          >
            {t('contact.footer')}
          </span>
        </motion.div>

      </div>
    </section>
  )
}
