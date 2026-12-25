import Product from '../../model/Product'
import ProductStatus from '../../model/ProductStatus'
import {productName, productShort} from '../../i18n/products'
import {Language} from '../../i18n/language'

export type Platform = 'ios' | 'web' | 'toss' | 'chrome' | 'raycast'

export const PLATFORMS: Platform[] = ['ios', 'web', 'toss', 'chrome', 'raycast']

// 제품 카드에 보여줄 주요 기술
export const CARD_TECHNOLOGIES = ['kotlin', 'java', 'spring', 'react', 'typescript', 'swift', 'swiftui']

const platformOf = (link: string): Platform | null => {
    const host = new URL(link).hostname
    if (host === 'github.com') return null
    if (host === 'apps.apple.com') return 'ios'
    if (host === 'minion.toss.im') return 'toss'
    if (host === 'chromewebstore.google.com') return 'chrome'
    if (host.endsWith('raycast.com')) return 'raycast'
    return 'web'
}

export const platformsOf = (product: Product): Platform[] => {
    const platforms = product.link.map((link) => platformOf(link.link))
    return PLATFORMS.filter((platform) => platforms.includes(platform))
}

export interface ProductFilter {
    query: string
    status: string
    platform: string
}

export const matchesFilter = (product: Product, filter: ProductFilter, language: Language): boolean => {
    const query = filter.query.trim().toLowerCase()
    const searchable = [
        product.name.korean,
        product.name.english,
        productName(product, language),
        productShort(product, language),
        ...product.technologyUsed.map((technology) => technology.name),
    ].join(' ').toLowerCase()

    return (filter.status === '' || ProductStatus[product.status].toLowerCase() === filter.status)
        && (filter.platform === '' || platformsOf(product).includes(filter.platform as Platform))
        && searchable.includes(query)
}
