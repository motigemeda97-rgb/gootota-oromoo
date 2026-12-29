import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGUAGES, translations } from '../i18n/translations'

const STORAGE_KEY = 'gootota-oromoo-language'

const LanguageContext = createContext(null)

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return LANGUAGES.EN
  }
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === LANGUAGES.OM || saved === LANGUAGES.EN) {
    return saved
  }
  return LANGUAGES.EN
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
      isOromo: language === LANGUAGES.OM,
    }),
    [language]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
