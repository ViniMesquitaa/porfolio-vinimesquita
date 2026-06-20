import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'
import i18n from '@/i18n/index'

export default function Navigation() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [lang, setLang] = useState(i18n.language)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLang = () => {
    const next = lang.startsWith('pt') ? 'en' : 'pt-BR'
    void i18n.changeLanguage(next)
    try { localStorage.setItem('lang', next) } catch { /* noop */ }
    setLang(next)
  }

  const links = [
    { href: '#work',    label: t('nav.work') },
    { href: '#stack',   label: t('nav.stack') },
    { href: '#process', label: t('nav.process') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(5,5,8,0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <div className="max-w-[1500px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-[0.72rem] font-semibold tracking-[0.32em] uppercase transition-opacity duration-200 hover:opacity-60"
          style={{ color: 'var(--fg)' }}
        >
          MV
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.68rem] tracking-[0.15em] uppercase font-medium transition-colors duration-200"
              style={{ color: 'var(--fg-faint)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg-faint)')}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={switchLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.63rem] tracking-[0.1em] uppercase font-medium transition-all duration-200"
          style={{ color: 'var(--fg-faint)', border: '1px solid var(--border)' }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--accent)')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--fg-faint)')}
          aria-label="Switch language"
        >
          <Globe size={11} />
          {lang.startsWith('pt') ? 'PT' : 'EN'}
        </button>
      </div>
    </header>
  )
}
