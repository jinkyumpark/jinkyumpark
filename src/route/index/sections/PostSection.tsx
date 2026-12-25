import React from 'react'
import styled from 'styled-components'
import posts from '../../../data/posts.json'
import breakpoints from '../../../common/breakpoints'
import {useLanguage} from '../../../i18n/language'
import {useMessages} from '../../../i18n/messages'

const BLOG_URL = 'https://jinkpark.tistory.com'

const PostSection = () => {
    const language = useLanguage()
    const t = useMessages()
    const [latest, ...others] = posts

    if (latest === undefined) return null

    const meta = (post: typeof latest) => {
        const date = new Date(post.date).toLocaleDateString(language, {dateStyle: 'long', timeZone: 'Asia/Seoul'})
        return post.category ? `${post.category} · ${date}` : date
    }

    return (
        <Band>
            <Container>
                <Latest>
                    <h2>{t.latestPost}</h2>
                    <a href={latest.url} target='_blank' rel='noreferrer' lang='ko'>{latest.title}</a>
                    <p>{meta(latest)}</p>
                </Latest>

                <Others>
                    <Posts>
                        {others.map((post) => (
                            <li key={post.url}>
                                <a href={post.url} target='_blank' rel='noreferrer'>
                                    <strong lang='ko'>{post.title}</strong>
                                    <span>{meta(post)}</span>
                                </a>
                            </li>
                        ))}
                        <li>
                            <MoreLink href={BLOG_URL} target='_blank' rel='noreferrer'>
                                {t.allPosts}
                                <svg width='18' height='18' viewBox='0 0 16 16' fill='none' stroke='currentColor'
                                     strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                                    <path d='M6 3l5 5-5 5'/>
                                </svg>
                            </MoreLink>
                        </li>
                    </Posts>
                </Others>
            </Container>
        </Band>
    )
}

const Band = styled.section`
    background: var(--bg-band);
    word-break: keep-all;
`

const Container = styled.div.attrs({className: 'container'})`
    display: flex;
    gap: 40px 56px;
    padding-top: 112px;
    padding-bottom: 104px;

    @media (max-width: ${breakpoints.lg}) {
        flex-direction: column;
        padding-top: 64px;
        padding-bottom: 56px;
    }
`

const Latest = styled.div`
    flex: 1 1 0;

    h2 {
        font-size: 18px;
        font-weight: 500;
        color: #e6f8ee;
    }

    > a:first-of-type {
        display: block;
        margin: 14px 0;
        font-size: clamp(28px, 4vw, 48px);
        font-weight: 700;
        line-height: 1.2;
        color: #ffffff;
        text-decoration: none;
    }

    > a:first-of-type:hover {
        text-decoration: underline;
    }

    p {
        color: #e6f8ee;
    }
`

const Others = styled.div`
    flex: 1.4 1 0;
`

const Posts = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;

    li {
        border-top: 1px solid #ffffff40;
    }

    a {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 4px 24px;
        padding: 20px 0;
        color: #ffffff;
        text-decoration: none;
    }

    a:hover strong {
        text-decoration: underline;
    }

    strong {
        font-size: 18px;
        font-weight: 600;
    }

    span {
        font-size: 14px;
        color: #e6f8ee;
    }
`

const MoreLink = styled.a`
    && {
        flex-wrap: nowrap;
        align-items: center;
        font-weight: 500;
        color: #e6f8ee;
    }

    &&:hover {
        color: #ffffff;
        text-decoration: underline;
    }

    svg {
        flex-shrink: 0;
    }
`

export default PostSection
