import React, {useEffect, useRef} from 'react'
import {useSearchParams} from 'react-router-dom'
import styled from 'styled-components'
import ProductCard from "../product/ProductCard";
import {RouteSubTitle, RouteTitle} from "../../common/RouteStyle";
import portfolioData from "../../data/portfolioData";
import ProductStatus from "../../model/ProductStatus";
import {useLanguage} from "../../i18n/language";
import {useMessages} from "../../i18n/messages";
import {matchesFilter, PLATFORMS, platformsOf} from "./productFilter";
import {platformLabel} from "./platformLabel";

const STATUSES = [ProductStatus.PRODUCTION, ProductStatus.RELEASED, ProductStatus.STARTED, ProductStatus.PLANNED, ProductStatus.GIVE_UP]
    .filter((status) => portfolioData.some((product) => product.status === status))

const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform)

const ProductRoute = () => {
    const language = useLanguage()
    const t = useMessages()
    const [params, setParams] = useSearchParams()

    useEffect(() => {
        document.title = `${t.products} | ${t.brand}`
    }, [t])

    // ⌘F(Mac) · Ctrl+F 를 누르면 검색창으로 이동. 이미 검색창에 있으면 브라우저의 찾기를 그대로 연다.
    const searchRef = useRef<HTMLInputElement>(null)
    useEffect(() => {
        const focusSearch = (e: KeyboardEvent) => {
            const modifier = IS_MAC ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey
            // 한글 입력 상태에서도 동작하도록 key 대신 code 를 쓴다.
            if (!modifier || e.shiftKey || e.altKey || e.code !== 'KeyF') return
            if (searchRef.current === null || document.activeElement === searchRef.current) return
            e.preventDefault()
            searchRef.current.focus()
            searchRef.current.select()
        }
        window.addEventListener('keydown', focusSearch)
        return () => window.removeEventListener('keydown', focusSearch)
    }, [])

    const filter = {
        query: params.get('q') ?? '',
        status: params.get('status') ?? '',
        platform: params.get('platform') ?? '',
    }
    const products = portfolioData.filter((product) => matchesFilter(product, filter, language))

    const setParam = (key: string, value: string) => setParams((previous) => {
        const next = new URLSearchParams(previous)
        if (value === '') next.delete(key)
        else next.set(key, value)
        return next
    }, {replace: true})

    const groups = [
        {
            key: 'status', label: t.status, selected: filter.status,
            options: STATUSES.map((status) => ({value: ProductStatus[status].toLowerCase(), label: t.statusLabels[status]})),
        },
        {
            key: 'platform', label: t.platform, selected: filter.platform,
            options: PLATFORMS
                .filter((platform) => portfolioData.some((product) => platformsOf(product).includes(platform)))
                .map((platform) => ({value: platform, label: platformLabel(platform, t)})),
        },
    ]

    return (
        <main className='container mt-5 mb-5'>
            <Header>
                <div>
                    <RouteTitle as='h1'>{t.products}</RouteTitle>
                    <RouteSubTitle as='p'>{t.productsSubtitle}</RouteSubTitle>
                </div>

                <Search>
                    <input ref={searchRef} id='product-search' type='search' aria-label={t.search} value={filter.query} placeholder={t.searchPlaceholder}
                           onChange={(e) => setParam('q', e.target.value)}/>
                </Search>
            </Header>

            <Filters>
                {groups.map((group) => (
                    <div key={group.key} role='group' aria-label={group.label}>
                        <span>{group.label}</span>
                        {[{value: '', label: t.all}, ...group.options].map((option) => (
                            <Chip key={option.value} type='button' aria-pressed={group.selected === option.value}
                                  onClick={() => setParam(group.key, option.value)}>
                                {option.label}
                            </Chip>
                        ))}
                    </div>
                ))}
            </Filters>

            <Result>
                <strong aria-live='polite'>{t.productCount(products.length)}</strong>
                {Object.values(filter).some((value) => value !== '') &&
                    <button type='button' onClick={() => setParams({}, {replace: true})}>{t.clearFilters}</button>
                }
            </Result>

            {products.length === 0
                ? <Empty>{t.noProducts}</Empty>
                : <Grid>{products.map((product) => <ProductCard key={product.name.url} product={product}/>)}</Grid>
            }
        </main>
    )
}

const Header = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px 24px;

    p {
        margin: 0;
        font-size: 17px;
    }
`

const Search = styled.div`
    flex: 0 1 340px;
    min-width: min(100%, 260px);

    input {
        width: 100%;
        height: 46px;
        padding: 0 14px;
        border: 1px solid var(--text-muted);
        border-radius: 8px;
        background: var(--bg-primary);
        color: var(--text-primary);
    }
`

const Filters = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 28px;
    padding: 20px;
    border-radius: 12px;
    background: var(--bg-secondary);

    > div {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
    }

    span {
        min-width: 72px;
        font-size: 14px;
        color: var(--text-secondary);
    }
`

const Chip = styled.button`
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid var(--text-muted);
    border-radius: 22px;
    background: transparent;
    color: var(--text-primary);
    font-size: 15px;

    &[aria-pressed='true'] {
        border-color: var(--accent);
        background: var(--accent);
        color: var(--accent-ink);
        font-weight: 600;
    }
`

const Result = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    margin: 20px 0 12px;

    button {
        min-height: 44px;
        padding: 0 8px;
        border: 0;
        background: none;
        color: var(--accent);
        text-decoration: underline;
    }
`

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 300px), calc((100% - 48px) / 3)), 1fr));
    gap: 24px;
`

const Empty = styled.p`
    padding: 48px 20px;
    border-radius: 12px;
    background: var(--bg-secondary);
    text-align: center;
`

export default ProductRoute
