import type { ReactNode } from 'react'
import { createContext, useContext, useEffect } from 'react'

interface ThemeCtx { theme: 'dark' }

const Ctx = createContext<ThemeCtx>({ theme: 'dark' })

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('dark')
    try { localStorage.setItem('theme', 'dark') } catch { /* noop */ }
  }, [])

  return <Ctx.Provider value={{ theme: 'dark' }}>{children}</Ctx.Provider>
}

export const useTheme = () => useContext(Ctx)
