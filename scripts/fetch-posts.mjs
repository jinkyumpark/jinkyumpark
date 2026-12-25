// 블로그 RSS에서 최근 글을 가져와 src/data/posts.json 을 갱신합니다. (npm run build 전에 자동 실행)
// 실패하면 기존 posts.json 을 그대로 사용합니다.
import {writeFile} from 'node:fs/promises'

const BLOG = 'https://jinkpark.tistory.com'
const OUTPUT = new URL('../src/data/posts.json', import.meta.url)
const COUNT = 7

const ENTITIES = {lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', zwj: '', amp: '&'}
const decode = (text) => text
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(lt|gt|quot|apos|nbsp|zwj|amp);/g, (_, name) => ENTITIES[name])
const clean = (text) => decode(decode(text)).replace(/[\p{Extended_Pictographic}\u200d\ufe0f]|\d\ufe0f?\u20e3/gu, '').trim()
const field = (item, tag) => item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? ''

try {
    const response = await fetch(`${BLOG}/rss`, {signal: AbortSignal.timeout(10_000)})
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const posts = [...(await response.text()).matchAll(/<item>([\s\S]*?)<\/item>/g)]
        .map(([, item]) => ({
            title: clean(field(item, 'title')),
            url: decode(field(item, 'link')).trim(),
            category: clean(field(item, 'category')).split('/').pop().trim(),
            date: new Date(field(item, 'pubDate')),
        }))
        .filter((post) => post.title && post.url.startsWith(`${BLOG}/`) && !isNaN(post.date))
        .sort((a, b) => b.date - a.date)
        .slice(0, COUNT)
        .map((post) => ({...post, date: post.date.toISOString()}))
    if (posts.length === 0) throw new Error('no posts in RSS')

    await writeFile(OUTPUT, JSON.stringify(posts, null, 2) + '\n')
    console.log(`posts.json: ${posts.length} posts`)
} catch (error) {
    console.warn(`posts.json not updated, keeping the existing file (${error.message})`)
}
