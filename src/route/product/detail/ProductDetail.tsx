import React, {useEffect} from 'react'
import {useParams} from 'react-router';
import styled from 'styled-components';
import parse from 'html-react-parser'
import Product from "../../../model/Product";
import PortfolioData from "../../../data/portfolioData";
import PrivacyPolicy from "../../../data/privacyPolicy";
import Error from '../../../common/Error'
import Footer from "../../../common/Footer";
import WebsiteLink from "../../../common/WebsiteLink";
import {localePath, useLanguage} from "../../../i18n/language";
import {useMessages} from "../../../i18n/messages";
import {productName, productShort} from "../../../i18n/products";
import ProductStatusBadge from "../ProductStatusBadge";
import ProductDetailTeam from "./ProductDetailTeam";
import ProductDetailTechnology from "./ProductDetailTechnology";

interface Section {
    id: string
    label: string
    title?: string
    visible: boolean
    content: React.ReactNode
}

const ERROR_MESSAGE = {
    main: `해당 제품을 찾을 수 없어요`,
    sub: `URL을 다시 확인하거나 있는 제품인지 다시 확인해 주세요.`,
}

const ProductDetail = () => {
    const {productName: productUrl} = useParams()
    const language = useLanguage()
    const t = useMessages()

    const index = PortfolioData.findIndex((p) => p.name.url.toUpperCase() === productUrl?.toUpperCase())
    const product: Product | undefined = PortfolioData[index]

    useEffect(() => {
        if (product === undefined) return
        document.title = `${productName(product, language)} | ${productShort(product, language)}`
    }, [product, language])

    if (product === undefined) {
        return <Error message={ERROR_MESSAGE} mt={100}/>
    }

    const next = PortfolioData[(index + 1) % PortfolioData.length]
    const positions = product.participants.map((participant) => participant.position).filter((position) => position !== '')

    const sections: Section[] = [
        {
            id: 'overview', label: t.overview, visible: product.description.long.trim() !== '',
            content: <Overview>{parse(product.description.long)}</Overview>,
        },
        {
            id: 'team', label: t.team, title: t.teamTitle(positions.length), visible: positions.length > 1,
            content: <ProductDetailTeam positions={positions}/>,
        },
        {
            id: 'features', label: t.features, visible: product.features.length > 0,
            content: <Lines>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</Lines>,
        },
        {
            id: 'technologies', label: t.technologies, visible: product.technologyUsed.length > 0,
            content: <ProductDetailTechnology technologies={product.technologyUsed}/>,
        },
        {
            id: 'explanations', label: t.explanations, visible: product.explanations.length > 0,
            content: <Lines>{product.explanations.map((explanation) => <li key={explanation}>{explanation}</li>)}</Lines>,
        },
        {
            id: 'challenges', label: t.challenges, visible: product.challenges.length > 0,
            content: <Lines>{product.challenges.map((challenge) => <li key={challenge}>{parse(challenge)}</li>)}</Lines>,
        },
        {
            id: 'etc', label: t.etc, visible: PrivacyPolicy.has(product.name.url.toUpperCase()),
            content: <PrivacyLink href={localePath(language, `/products/${product.name.url}/privacy`)}>{t.privacy}</PrivacyLink>,
        },
    ].filter((section) => section.visible)

    return (
        <>
            <Hero>
                <div className='container'>
                    <div>
                        <ProductStatusBadge status={product.status}/>
                        <h1>
                            {product.icon && <img src={product.icon} alt=''/>}
                            {productName(product, language)}
                        </h1>
                        <p>{productShort(product, language)}</p>
                        <Links>
                            {product.link.map((link) => <WebsiteLink key={link.link} link={link.link} icon={link.icon} border={link.border} onDark/>)}
                        </Links>
                    </div>
                    <Screenshot src={product.detailImage} alt={productName(product, language)}/>
                </div>
            </Hero>

            {sections.length > 0 &&
                <Contents aria-label={t.onThisPage}>
                    <div className='container'>
                        {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
                    </div>
                </Contents>
            }

            <Main>
                {t.koreanOnly && <p>{t.koreanOnly}</p>}
                {sections.map((section) => (
                    <section key={section.id} id={section.id}>
                        <h2>{section.title ?? section.label}</h2>
                        {section.content}
                    </section>
                ))}
            </Main>

            <Next href={localePath(language, `/products/${next.name.url}`)}>
                <span className='container'>
                    {next.icon && <img src={next.icon} alt=''/>}
                    <span>
                        <small>{t.nextProduct}</small>
                        <strong>{productName(next, language)}</strong>
                    </span>
                </span>
            </Next>

            <Footer/>
        </>
    )
}

const Hero = styled.section`
    background: var(--bg-band);
    color: #ffffff;
    word-break: keep-all;

    > div {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 32px 48px;
        padding-top: 48px;
        padding-bottom: 48px;
    }

    > div > div {
        flex: 1 1 300px;
    }

    h1 {
        display: flex;
        align-items: center;
        gap: 14px;
        margin: 14px 0 10px;
        font-size: clamp(30px, 4vw, 42px);
        font-weight: 700;
        color: #ffffff;
    }

    h1 img {
        width: 52px;
        height: 52px;
        border-radius: 12px;
    }

    p {
        margin-bottom: 20px;
        font-size: 18px;
        color: #e6f8ee;
    }
`

const Links = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-left: -5px;
`

const Screenshot = styled.img`
    flex: 1.6 1 300px;
    width: 100%;
    min-width: 0;
    max-width: 640px;
    border-radius: 12px;
`

const Contents = styled.nav`
    background: var(--bg-secondary);

    > div {
        display: flex;
        flex-wrap: wrap;
        gap: 0 28px;
    }

    a {
        padding: 12px 0;
        font-size: 15px;
        color: var(--text-primary);
        text-decoration: none;
    }

    a:hover {
        text-decoration: underline;
    }
`

const Main = styled.main.attrs({className: 'container'})`
    display: flex;
    flex-direction: column;
    gap: 56px;
    padding-top: 48px;
    padding-bottom: 56px;

    > p {
        margin: 0;
        color: var(--text-secondary);
    }

    section {
        scroll-margin-top: 72px;
    }

    h2 {
        margin-bottom: 18px;
        font-size: 28px;
    }
`

const Overview = styled.div`
    max-width: 760px;
    font-size: 18px;
    line-height: 1.75;
`

const Lines = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    border-bottom: 1px solid var(--border-color);

    li {
        padding: 14px 0;
        border-top: 1px solid var(--border-color);
        font-size: 17px;
        line-height: 1.7;
    }
`

const PrivacyLink = styled.a`
    color: var(--accent);
`

const Next = styled.a`
    display: block;
    background: var(--bg-secondary);
    color: var(--text-primary);
    text-decoration: none;

    &:hover {
        color: var(--text-primary);
    }

    > span {
        display: flex;
        align-items: center;
        gap: 16px;
        padding-top: 32px;
        padding-bottom: 32px;
    }

    img {
        width: 56px;
        height: 56px;
        border-radius: 12px;
    }

    small {
        display: block;
        color: var(--text-secondary);
    }

    strong {
        font-size: 22px;
    }
`

export default ProductDetail
