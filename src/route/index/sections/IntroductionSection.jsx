import React from 'react'
import styled from 'styled-components';
import WebLink from "../../../common/WebLink";
import Images from "../../../images/Images";
import {useMessages} from "../../../i18n/messages";

const IntroductionSection = ({websites}) => {
    const t = useMessages()

    return (
        <Container>
            <Profile src={Images.profile} alt='jinkyumpark-profile'/>

            <div>
                <Title>{t.heroLines.map((line) => <span key={line}>{line} </span>)}</Title>

                <Summaries>
                    {t.heroSummaries.map((summary) => <li key={summary}>{summary}</li>)}
                </Summaries>

                <Channels>
                    {websites.map((website) => <WebLink key={website.url} website={website} border={website.border}/>)}
                </Channels>
            </div>
        </Container>
    )
}

const Container = styled.header.attrs({
    className: 'container',
})`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 32px 72px;
    padding-top: 112px;
    padding-bottom: 112px;
    word-break: keep-all;

    @media (max-width: 767.98px) {
        flex-direction: column;
        padding-top: 64px;
        padding-bottom: 64px;
        text-align: center;
    }
`

const Profile = styled.img`
    width: clamp(200px, 22vw, 260px);
    height: clamp(200px, 22vw, 260px);
    border-radius: 50%;
    object-fit: cover;
`

const Title = styled.h1`
    font-size: clamp(26px, 3.6vw, 44px);
    line-height: 1.35;
    margin: 0;

    span {
        display: block;
    }
`

const Summaries = styled.ul`
    display: table;
    padding-left: 22px;
    margin: 22px 0 28px;
    font-size: 19px;
    line-height: 1.8;
    text-align: left;

    @media (max-width: 767.98px) {
        margin-left: auto;
        margin-right: auto;
    }

    color: var(--text-secondary);

    li {
        color: inherit;
    }
`

const Channels = styled.div`
    @media (min-width: 768px) {
        margin-left: -1rem;
    }
`

export default IntroductionSection
