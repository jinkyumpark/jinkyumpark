import {Language, useLanguage} from './language'

const ko = {
    brand: '서버개발자 박진겸',
    brandShort: '박진겸',
    homeTitle: '서버 개발자, 박진겸',
    products: '제품',
    productsSubtitle: '서비스 중이거나 포기한 제품들',
    allProducts: '제품 전체 보기',
    about: '소개',
    language: '언어 선택',

    heroLines: ['깊게 몰입해 의미있는 것을 이뤄', '동기부여를 얻는 개발자, 박진겸입니다.'],
    heroSummaries: [
        '비바리퍼블리카 (토스) 서버 개발자',
        '기술의 원리를 이해하는걸 즐깁니다',
        '유저들이 필요하고 쓰기 편한 서비스를 만들고 싶습니다',
    ],

    latestPost: '가장 최근에 쓴 글',
    allPosts: '블로그 전체 보기',

    search: '이름이나 기술로 찾기',
    searchPlaceholder: '예: 책잇아웃',
    status: '상태',
    platform: '플랫폼',
    all: '전체',
    web: '웹',
    toss: '토스',
    productCount: (count: number) => `제품 ${count}개`,
    clearFilters: '필터 지우기',
    noProducts: '조건에 맞는 제품이 없어요. 필터를 하나 지워 보세요.',
    statusLabels: ['준비중', '개발중', '개발중지', '배포됨', '출시됨'],

    koreanOnly: '',
    overview: '소개',
    team: '팀',
    teamTitle: (count: number) => `${count}명이 함께 만들었어요`,
    people: (count: number) => `${count}명`,
    features: '주요 기능',
    technologies: '사용된 기술',
    explanations: '기술적 설명',
    challenges: '어려웠던 점',
    etc: '기타',
    privacy: '개인정보처리방침',
    onThisPage: '이 페이지의 내용',
    nextProduct: '다음 제품',
}

type Messages = typeof ko

const en: Messages = {
    brand: 'Jinkyum Park, backend engineer',
    brandShort: 'Jinkyum',
    homeTitle: 'Jinkyum Park, backend engineer',
    products: 'Products',
    productsSubtitle: 'Products I run, and some I gave up on',
    allProducts: 'See all products',
    about: 'About',
    language: 'Choose a language',

    heroLines: ['I do my best work when I’m fully immersed', 'in building something that matters.'],
    heroSummaries: [
        'Backend engineer at Viva Republica (Toss)',
        'I enjoy understanding how technology really works',
        'I want to build services people need and find easy to use',
    ],

    latestPost: 'Latest post (in Korean)',
    allPosts: 'See the whole blog',

    search: 'Search by name or technology',
    searchPlaceholder: 'e.g. booksitout',
    status: 'Status',
    platform: 'Platform',
    all: 'All',
    web: 'Web',
    toss: 'Toss',
    productCount: (count) => `${count} ${count === 1 ? 'product' : 'products'}`,
    clearFilters: 'Clear filters',
    noProducts: 'No products match. Try removing a filter.',
    statusLabels: ['Planned', 'In development', 'Discontinued', 'Deployed', 'Released'],

    koreanOnly: 'The details below are only available in Korean.',
    overview: 'Overview',
    team: 'Team',
    teamTitle: (count) => `Built by a team of ${count}`,
    people: (count) => `${count}`,
    features: 'Key features',
    technologies: 'Technologies',
    explanations: 'Technical notes',
    challenges: 'Challenges',
    etc: 'More',
    privacy: 'Privacy policy (in Korean)',
    onThisPage: 'On this page',
    nextProduct: 'Next product',
}

const ja: Messages = {
    brand: 'サーバー開発者 パク・ジンキュム',
    brandShort: 'パク',
    homeTitle: 'サーバー開発者、パク・ジンキュム',
    products: 'プロダクト',
    productsSubtitle: '運営中のプロダクトと、開発をやめたプロダクト',
    allProducts: 'すべてのプロダクトを見る',
    about: '紹介',
    language: '言語を選択',

    heroLines: ['深く集中して、意味のあるものを成し遂げる。', 'それが原動力の開発者です。'],
    heroSummaries: [
        'Viva Republica (Toss) サーバー開発者',
        '技術の原理を理解することが好きです',
        '必要とされ、使いやすいサービスを作りたいです',
    ],

    latestPost: '最新の記事（韓国語）',
    allPosts: 'ブログをすべて見る',

    search: '名前や技術で探す',
    searchPlaceholder: '例: booksitout',
    status: '状態',
    platform: 'プラットフォーム',
    all: 'すべて',
    web: 'ウェブ',
    toss: 'Toss',
    productCount: (count) => `プロダクト ${count}件`,
    clearFilters: '絞り込みを解除',
    noProducts: '条件に合うプロダクトがありません。絞り込みを減らしてみてください。',
    statusLabels: ['準備中', '開発中', '開発中止', 'デプロイ済み', 'リリース済み'],

    koreanOnly: '以下の詳細は韓国語のみです。',
    overview: '概要',
    team: 'チーム',
    teamTitle: (count) => `${count}人で作りました`,
    people: (count) => `${count}人`,
    features: '主な機能',
    technologies: '使用技術',
    explanations: '技術的な説明',
    challenges: '難しかった点',
    etc: 'その他',
    privacy: 'プライバシーポリシー（韓国語）',
    onThisPage: 'このページの内容',
    nextProduct: '次のプロダクト',
}

export const MESSAGES: Record<Language, Messages> = {ko, en, ja}

export const useMessages = (): Messages => MESSAGES[useLanguage()]
