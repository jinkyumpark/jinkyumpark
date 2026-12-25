import React from 'react'
import styled from 'styled-components';
import ProductStatusBadge from './ProductStatusBadge';
import Product from "../../model/Product";
import {localePath, useLanguage} from "../../i18n/language";
import {useMessages} from "../../i18n/messages";
import {productName, productShort} from "../../i18n/products";
import {CARD_TECHNOLOGIES, platformsOf} from "./productFilter";
import {platformLabel} from "./platformLabel";

const ProductCard: React.FC<{ product: Product }> = ({product}) => {
    const language = useLanguage()
    const t = useMessages()

    const detailUrl = localePath(language, `/products/${product.name.url}`)
    const externalLinks = product.link.filter((l) => !l.link.includes('github.com'))
    const meta = [
        ...platformsOf(product).map((platform) => platformLabel(platform, t)),
        ...product.technologyUsed.filter((technology) => CARD_TECHNOLOGIES.includes(technology.id)).map((technology) => technology.name),
    ].join(' · ')

    return (
        <Card>
            <ThumbnailWrapper>
                <a href={detailUrl} tabIndex={-1} aria-hidden='true'><Image src={product.thumbnailImage} alt=''/></a>
                {externalLinks.length > 0 && (
                    <LinkOverlay>
                        {externalLinks.map((link) => (
                            <LinkIcon key={link.link} href={link.link} target="_blank" rel="noreferrer" aria-label={new URL(link.link).hostname}>
                                <LinkIconImage src={link.icon} alt=""/>
                            </LinkIcon>
                        ))}
                    </LinkOverlay>
                )}
            </ThumbnailWrapper>

            <Body href={detailUrl}>
                <Name>
                    {product.icon && <img src={product.icon} alt=''/>}
                    <strong>{productName(product, language)}</strong>
                    <ProductStatusBadge status={product.status}/>
                </Name>
                <span>{productShort(product, language)}</span>
                {meta && <small>{meta}</small>}
            </Body>
        </Card>
    )
}

const Card = styled.article`
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--card-border);
    border-radius: 12px;
    background: var(--card-bg);
    word-break: keep-all;
`

const ThumbnailWrapper = styled.div`
    position: relative;
`;

const Image = styled.img`
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
`

const LinkOverlay = styled.div`
    position: absolute;
    bottom: 8px;
    right: 8px;
    display: flex;
    gap: 6px;
`;

const LinkIcon = styled.a.attrs({
    className: 'link-hover-effect',
})`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--link-overlay-bg);
    box-shadow: 0 2px 8px var(--link-overlay-shadow);
`;

const LinkIconImage = styled.img`
    width: 28px;
    height: 28px;
    border-radius: 50%;
`;

const Body = styled.a`
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: 6px;
    padding: 18px;
    color: var(--text-secondary);
    text-decoration: none;

    &:hover {
        color: var(--text-secondary);
    }

    small {
        font-size: 14px;
    }
`

const Name = styled.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);

    img {
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 6px;
    }

    strong {
        flex-grow: 1;
        font-size: 19px;
        line-height: 1.3;
    }
`

export default ProductCard
