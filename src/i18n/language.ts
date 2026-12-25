import {useLocation} from 'react-router-dom'

export type Language = 'ko' | 'en' | 'ja'

export const LANGUAGES: { code: Language, label: string }[] = [
    {code: 'ko', label: '한국어'},
    {code: 'en', label: 'English'},
    {code: 'ja', label: '日本語'},
]

export const getLanguage = (pathname: string): Language => {
    const first = pathname.split('/')[1]
    return first === 'en' || first === 'ja' ? first : 'ko'
}

// '/en/products' → '/products'
export const stripLanguage = (pathname: string): string => pathname.replace(/^\/(en|ja)(?=\/|$)/, '') || '/'

// ('en', '/products') → '/en/products'
export const localePath = (language: Language, path: string): string => {
    if (language === 'ko') return path
    return path === '/' ? `/${language}` : `/${language}${path}`
}

export const useLanguage = (): Language => getLanguage(useLocation().pathname)
