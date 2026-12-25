import Product from '../model/Product'
import {Language} from './language'

interface Translation {
    en: string
    ja: string
}

// 한 줄 소개 번역. key 는 product.name.url
const SHORT_DESCRIPTIONS: Record<string, Translation> = {
    'booksitout': {en: 'An easier reading life for bookworms', ja: '本好きの読書生活を、もう少し快適に'},
    'lost-things': {en: 'Lost items from many places, in one place', ja: 'いろいろな場所の落とし物を、ひとつの場所で'},
    'purrfit-tracker': {en: 'Keep track of your income, easily', ja: '自分の収入を、かんたんに管理'},
    'substrack': {en: 'All your subscriptions, easily managed', ja: '増え続けるサブスクを、かんたんに管理'},
    'featured-days': {en: 'Record the days you want to remember', ja: '覚えておきたい日を記録しましょう'},
    'piano-man': {en: 'One app for everyone who makes music', ja: '音楽をするすべての人のための、たったひとつのアプリ'},
    'raycast-naver-extension': {en: 'A pull request adding a feature to the Raycast Naver Search extension', ja: 'RaycastのNaver検索拡張機能に機能を追加したPR'},
    'simplified-google-task': {en: 'A cleaner Google Tasks interface', ja: 'Google ToDoリストの画面をすっきりと'},
    'everyones-garden': {en: 'Garden plots from all over Korea in one place', ja: '韓国各地の貸し農園をひとつの場所で'},
    'simply-journal': {en: 'Even one line a day becomes a memory', ja: '毎日一行だけでも、日記で思い出に'},
    'bold-people': {en: 'A community for verified university students', ja: '学校認証制のコミュニティ'},
    'beauty-industry': {en: 'Easy hiring for the beauty industry', ja: '美容業界で働く人のための、かんたんな採用プラットフォーム'},
    'springfeed': {en: 'A bootcamp project: a social network inspired by Instagram', ja: 'スクールの課題で作った、Instagramを参考にしたSNS'},
}

export const productName = (product: Product, language: Language): string =>
    language === 'ko' ? product.name.korean : product.name.english

export const productShort = (product: Product, language: Language): string =>
    language === 'ko' ? product.description.short : SHORT_DESCRIPTIONS[product.name.url]?.[language] ?? product.description.short
