import {Language} from '../i18n/language'
import WebsiteIcon from './websiteIcon'
import ezenIcon from '../images/url-icon/ezen.png'
import qemIcon from '../images/url-icon/qem.png'
import stonyBrookIcon from '../images/url-icon/stony-brook.svg'

interface Organization {
    name: string
    icon?: string
}

interface CareerEvent {
    period: string
    organization: Organization
    title: string
    link?: string
    description: string
    development: boolean
}

interface Career {
    headline: string
    summary: string
    careerTitle: string
    events: CareerEvent[]
    languageTitle: string
    languages: { name: string, score: string }[]
    educationTitle: string
    education: Organization[]
    contactTitle: string
    resume: string
}

// 이력서 PDF 를 public/ 에 넣고 '/resume.pdf' 처럼 적으면 소개 페이지에 다운로드 버튼이 나옵니다.
export const RESUME_URL: string | null = null

const DONATION_URL = 'https://www.instagram.com/p/DDMHIwtJZxh/?img_index=8'

const TOSS_KO: Organization = {name: '토스', icon: WebsiteIcon.toss}
const TOSS: Organization = {name: 'Toss', icon: WebsiteIcon.toss}

export const CAREER: Record<Language, Career> = {
    ko: {
        headline: '박진겸',
        summary: '기술을 깊게 파고 메몰되기보다는 비즈니스 가치를 만들어 내는 실용적인 걸 선호합니다.',
        careerTitle: '경력',
        events: [
            {period: '2024년 5월 – 지금', organization: TOSS_KO, title: '정산팀', description: '토스코어 서비스 전반의 정산 어드민', development: true},
            {period: '2024년 11월 – 12월', organization: TOSS_KO, title: 'TF: 장애인의 날 별자리 기부', link: DONATION_URL, description: '토스 기부 캠페인 서버 개발', development: true},
            {period: '2023년 9월 – 2024년 5월', organization: TOSS_KO, title: '주택 대출 팀', description: '주담대, 전세대, 청약 관련 서버 개발', development: true},
            {period: '2021년 2월 – 12월', organization: {name: '큐이엠 학원', icon: qemIcon}, title: '영어 학원 교사', description: '학원 설립 직후 중학생 교사로 참여, 문법과 독해 수업', development: false},
            {period: '2019년 10월 – 12월', organization: {name: '뉴욕주립대 스토니브룩', icon: stonyBrookIcon}, title: '대학교 수학 Tutor', description: 'Calculus 1, 2 수강생 대상 Tutoring', development: false},
        ],
        languageTitle: '언어',
        languages: [{name: '영어', score: 'TOEIC 970'}, {name: '일본어', score: 'JLPT N1'}, {name: '중국어', score: 'HSK 3급'}],
        educationTitle: '학력과 교육',
        education: [{name: '뉴욕주립대 스토니브룩 본캠 수학과 휴학 (4학년)', icon: stonyBrookIcon}, {name: '국비지원학원 자바 웹개발자 과정 수료 (7개월)', icon: ezenIcon}],
        contactTitle: '연락',
        resume: '이력서 PDF 받기',
    },
    en: {
        headline: 'Jinkyum Park',
        summary: 'I prefer practical work that creates business value over technology for its own sake.',
        careerTitle: 'Experience',
        events: [
            {period: 'May 2024 – present', organization: TOSS, title: 'Settlements team', description: 'Settlement admin tools across Toss Core services', development: true},
            {period: 'Nov – Dec 2024', organization: TOSS, title: 'TF: Disability Day constellation donation', link: DONATION_URL, description: 'Backend for a Toss donation campaign', development: true},
            {period: 'Sep 2023 – May 2024', organization: TOSS, title: 'Home loans team', description: 'Backend for mortgages, jeonse loans and housing subscriptions', development: true},
            {period: 'Feb – Dec 2021', organization: {name: 'QEM Academy', icon: qemIcon}, title: 'English teacher at a private academy', description: 'Taught grammar and reading to middle school students from soon after the academy opened', development: false},
            {period: 'Oct – Dec 2019', organization: {name: 'Stony Brook University', icon: stonyBrookIcon}, title: 'University math tutor', description: 'Tutored Calculus 1 and 2 students', development: false},
        ],
        languageTitle: 'Languages',
        languages: [{name: 'English', score: 'TOEIC 970'}, {name: 'Japanese', score: 'JLPT N1'}, {name: 'Chinese', score: 'HSK 3'}],
        educationTitle: 'Education',
        education: [{name: 'Mathematics, Stony Brook University, main campus (on leave, senior year)', icon: stonyBrookIcon}, {name: 'Government-funded Java web development course (7 months)', icon: ezenIcon}],
        contactTitle: 'Contact',
        resume: 'Download résumé (PDF)',
    },
    ja: {
        headline: 'パク・ジンキュム',
        summary: '技術そのものに没頭するより、ビジネス価値を生み出す実用的なことを好みます。',
        careerTitle: '経歴',
        events: [
            {period: '2024年5月 – 現在', organization: TOSS, title: '精算チーム', description: 'Tossコアサービス全般の精算管理ツール', development: true},
            {period: '2024年11月 – 12月', organization: TOSS, title: 'TF: 障害者の日 星座寄付', link: DONATION_URL, description: 'Tossの寄付キャンペーンのサーバー開発', development: true},
            {period: '2023年9月 – 2024年5月', organization: TOSS, title: '住宅ローンチーム', description: '住宅ローン、チョンセローン、住宅申し込み関連のサーバー開発', development: true},
            {period: '2021年2月 – 12月', organization: {name: 'QEM塾', icon: qemIcon}, title: '英語塾の講師', description: '塾の設立直後から中学生を担当し、文法と読解を指導', development: false},
            {period: '2019年10月 – 12月', organization: {name: 'ニューヨーク州立大学ストーニーブルック校', icon: stonyBrookIcon}, title: '大学の数学チューター', description: 'Calculus 1、2の受講生を対象に指導', development: false},
        ],
        languageTitle: '語学',
        languages: [{name: '英語', score: 'TOEIC 970'}, {name: '日本語', score: 'JLPT N1'}, {name: '中国語', score: 'HSK 3級'}],
        educationTitle: '学歴と教育',
        education: [{name: 'ニューヨーク州立大学ストーニーブルック校 本キャンパス 数学科 休学中（4年）', icon: stonyBrookIcon}, {name: '国費支援スクール Java Web開発者コース修了（7か月）', icon: ezenIcon}],
        contactTitle: '連絡先',
        resume: '履歴書PDFをダウンロード',
    },
}
