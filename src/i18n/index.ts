import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en'
import pt from './locales/pt'

const savedLang = (() => { try { return localStorage.getItem('lang') } catch { return null } })()

void i18n
  .use(initReactI18next)
  .init({
    resources: {
      en:     { translation: en },
      'pt-BR': { translation: pt },
    },
    lng: savedLang ?? 'pt-BR',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

export default i18n
