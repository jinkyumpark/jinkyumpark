import React, {useEffect} from 'react'
import styled from 'styled-components'
import Images from '../../images/Images'
import Footer from '../../common/Footer'
import breakpoints from '../../common/breakpoints'
import useDarkMode from '../../common/useDarkMode'
import WebsiteIcon from '../../data/websiteIcon'
import {CAREER, RESUME_URL} from '../../data/career'
import {useLanguage} from '../../i18n/language'
import {useMessages} from '../../i18n/messages'

const CareerRoute = () => {
    const career = CAREER[useLanguage()]
    const t = useMessages()
    const isDark = useDarkMode()

    useEffect(() => {
        document.title = `${t.about} | ${t.brand}`
    }, [t])

    return (
        <>
            <Hero>
                <div className='container'>
                    <img src={Images.profile} alt=''/>
                    <div>
                        <h1>{career.headline}</h1>
                        <p>{career.summary}</p>
                    </div>
                    {RESUME_URL && <ResumeButton href={RESUME_URL} download>{career.resume}</ResumeButton>}
                </div>
            </Hero>

            <Main>
                <section>
                    <h2>{career.careerTitle}</h2>
                    <Timeline>
                        {career.events.map((event) => (
                            <li key={event.period} data-development={event.development}>
                                <small>{event.period}</small>
                                <h3>
                                    {event.link
                                        ? <a href={event.link} target='_blank' rel='noreferrer'>{event.title}</a>
                                        : event.title}
                                </h3>
                                <Organization>
                                    {event.organization.icon && <img src={event.organization.icon} alt=''/>}
                                    {event.organization.name}
                                </Organization>
                                <p>{event.description}</p>
                            </li>
                        ))}
                    </Timeline>
                </section>

                <aside>
                    <section>
                        <h2>{career.languageTitle}</h2>
                        <Scores>
                            {career.languages.map((language) => (
                                <div key={language.name}>
                                    <dt>{language.name}</dt>
                                    <dd>{language.score}</dd>
                                </div>
                            ))}
                        </Scores>
                    </section>

                    <section>
                        <h2>{career.educationTitle}</h2>
                        {career.education.map((education) => (
                            <Education key={education.name}>
                                {education.icon && <img src={education.icon} alt=''/>}
                                {education.name}
                            </Education>
                        ))}
                    </section>

                    <section>
                        <h2>{career.contactTitle}</h2>
                        <Contact href='https://www.linkedin.com/in/jinkyumpark' target='_blank' rel='noreferrer'><img src={WebsiteIcon.linkedin} alt=''/>LinkedIn</Contact>
                        <Contact href='https://github.com/jinkyumpark' target='_blank' rel='noreferrer'><img src={isDark ? WebsiteIcon.githubLight : WebsiteIcon.github} alt=''/>GitHub</Contact>
                    </section>
                </aside>
            </Main>

            <Footer/>
        </>
    )
}

const Hero = styled.section`
    background: var(--bg-secondary);
    word-break: keep-all;

    > div {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 24px 32px;
        padding-top: 48px;
        padding-bottom: 48px;
    }

    > div > div {
        flex: 1 1 260px;
    }

    img {
        width: 132px;
        height: 132px;
        border-radius: 50%;
        object-fit: cover;
    }

    h1 {
        font-size: clamp(26px, 3.4vw, 34px);
    }

    p {
        max-width: 620px;
        margin: 0;
        color: var(--text-secondary);
    }
`

const ResumeButton = styled.a`
    display: inline-flex;
    align-items: center;
    min-height: 48px;
    padding: 0 22px;
    border-radius: 8px;
    background: var(--accent);
    color: var(--accent-ink);
    font-weight: 600;
    text-decoration: none;
`

const Main = styled.main.attrs({className: 'container'})`
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
    gap: 48px 72px;
    padding-top: 48px;
    padding-bottom: 48px;
    word-break: keep-all;

    h2 {
        margin-bottom: 20px;
        font-size: 26px;
    }

    aside {
        display: flex;
        flex-direction: column;
        gap: 40px;
    }

    @media (max-width: ${breakpoints.lg}) {
        grid-template-columns: minmax(0, 1fr);
    }
`

const Timeline = styled.ol`
    list-style: none;
    margin: 0;
    padding: 0;

    li {
        position: relative;
        padding: 0 0 32px 34px;
    }

    li:last-child {
        padding-bottom: 0;
    }

    li::before {
        content: '';
        position: absolute;
        top: 6px;
        left: 0;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--text-muted);
    }

    li[data-development='true']::before {
        background: var(--accent);
    }

    li:not(:last-child)::after {
        content: '';
        position: absolute;
        top: 24px;
        bottom: -2px;
        left: 6px;
        width: 2px;
        background: var(--border-color);
    }

    small {
        font-size: 14px;
        color: var(--text-secondary);
    }

    h3 {
        margin: 2px 0 4px;
        font-size: 21px;
    }

    h3 a {
        color: var(--accent);
    }

    p {
        margin: 0;
        color: var(--text-secondary);
    }
`

const Organization = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
    font-weight: 600;

    img {
        width: 22px;
        height: 22px;
        border-radius: 6px;
    }
`

const Scores = styled.dl`
    margin: 0;
    border-bottom: 1px solid var(--border-color);

    div {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        padding: 14px 0;
        border-top: 1px solid var(--border-color);
    }

    dt {
        font-weight: 400;
    }

    dd {
        margin: 0;
        font-size: 19px;
        font-weight: 700;
        text-align: right;
    }
`

const Education = styled.p`
    display: flex;
    align-items: center;
    gap: 10px;

    img {
        flex: none;
        width: 28px;
        height: 28px;
        border-radius: 6px;
    }
`

const Contact = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 24px 10px 0;
    color: var(--accent);

    img {
        width: 28px;
        height: 28px;
        border-radius: 50%;
    }
`

export default CareerRoute
