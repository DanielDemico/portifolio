import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from '@/theme/ThemeProvider'
import { I18nProvider, type MetaSelector } from '@/i18n/I18nProvider'
import '@/styles/global.css'

/**
 * Monta uma página com os provedores do site (tema, idioma, preferência de movimento).
 * Cada HTML (index.html, projects/index.html) tem sua entrada e chama isto.
 */
export function mount(page: ReactNode, meta?: MetaSelector) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ThemeProvider>
        <I18nProvider meta={meta}>
          {/* reducedMotion="user": respeita a preferência do sistema por menos movimento */}
          <MotionConfig reducedMotion="user">{page}</MotionConfig>
        </I18nProvider>
      </ThemeProvider>
    </StrictMode>,
  )
}
