import React from 'react'
import styled from 'styled-components';
import Product from "../../../model/Product";
import {localePath, useLanguage} from "../../../i18n/language";
import {useMessages} from "../../../i18n/messages";
import {productName, productShort} from "../../../i18n/products";

const PortfolioSection: React.FC<{ products: Product[] }> = ({products}) => {
    const language = useLanguage()
    const t = useMessages()

    return (
        <section className='container py-5'>
            <Heading>
                <h2>{t.products}</h2>
                <a href={localePath(language, '/products')}>{t.allProducts}</a>
            </Heading>

            <Grid>
                {products.slice(0, 6).map((product) => (
                    <Item key={product.name.url} href={localePath(language, `/products/${product.name.url}`)}>
                        <Thumbnail src={product.thumbnailImage} alt=''/>
                        <Name>
                            {product.icon && <img src={product.icon} alt=''/>}
                            {productName(product, language)}
                        </Name>
                        <span>{productShort(product, language)}</span>
                    </Item>
                ))}
            </Grid>
        </section>
    )
}

const Heading = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 24px;
    margin-bottom: 20px;

    a {
        color: var(--accent);
    }
`

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 300px), calc((100% - 48px) / 3)), 1fr));
    gap: 32px 24px;
`

const Item = styled.a`
    display: flex;
    flex-direction: column;
    gap: 6px;
    color: var(--text-secondary);
    text-decoration: none;
    word-break: keep-all;

    &:hover {
        color: var(--text-secondary);
    }
`

const Thumbnail = styled.img.attrs({className: 'hover-effect'})`
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 10px;
    margin-bottom: 6px;
`

const Name = styled.strong`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 19px;
    color: var(--text-primary);

    img {
        width: 28px;
        height: 28px;
        border-radius: 6px;
    }
`

export default PortfolioSection
