import {MESSAGES} from '../../i18n/messages'
import {Platform} from './productFilter'

export const platformLabel = (platform: Platform, t: typeof MESSAGES.ko): string => ({
    ios: 'iOS',
    web: t.web,
    toss: t.toss,
    chrome: 'Chrome',
    raycast: 'Raycast',
}[platform])
