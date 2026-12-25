import React from 'react'
import styled from 'styled-components'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import {useLocation} from 'react-router-dom'
import {LANGUAGES, localePath, stripLanguage, useLanguage} from '../i18n/language'
import {useMessages} from '../i18n/messages'

const Topnav = () => {
    const {pathname, search} = useLocation()
    const language = useLanguage()
    const t = useMessages()

    const path = stripLanguage(pathname)
    const languageUrl = (code) => localePath(code, path) + search

    return (
        <Navbar bg='dark' variant='dark' fixed='top' className='p-1 m-0'>
            <Container>
                <Navbar.Brand href={localePath(language, '/')} className='me-2 me-md-3'>
                    <span className='d-none d-md-inline'>{t.brand}</span>
                    <span className='d-md-none'>{t.brandShort}</span>
                </Navbar.Brand>
                <NavLinks className='me-auto'>
                    <Nav.Link href={localePath(language, '/products')} active={path.startsWith('/products')}>{t.products}</Nav.Link>
                    <Nav.Link href={localePath(language, '/about')} active={path.startsWith('/about')}>{t.about}</Nav.Link>
                </NavLinks>

                <LanguageLinks className='d-none d-md-flex' aria-label={t.language}>
                    {LANGUAGES.map(({code, label}) => (
                        <a key={code} href={languageUrl(code)} lang={code} aria-current={code === language ? 'true' : undefined}>{label}</a>
                    ))}
                </LanguageLinks>
                <LanguageSelect className='d-md-none' aria-label={t.language} value={language}
                                onChange={(e) => window.location.assign(languageUrl(e.target.value))}>
                    {LANGUAGES.map(({code, label}) => <option key={code} value={code} aria-label={label}>{code.toUpperCase()}</option>)}
                </LanguageSelect>
            </Container>
        </Navbar>
    )
}

const NavLinks = styled(Nav)`
    white-space: nowrap;

    @media (max-width: 575.98px) {
        font-size: 14px;

        .nav-link {
            padding-left: 6px !important;
            padding-right: 6px !important;
        }
    }
`

const LanguageLinks = styled.nav`
    border: 1px solid #6a7076;
    border-radius: 8px;
    overflow: hidden;

    a {
        padding: 6px 12px;
        font-size: 14px;
        color: #e4e4e4;
        text-decoration: none;
    }

    a:hover {
        background: #3a4047;
    }

    a[aria-current] {
        background: #5cc98a;
        color: #0d1f14;
        font-weight: 600;
    }
`

const LanguageSelect = styled.select`
    height: 36px;
    border: 1px solid #6a7076;
    border-radius: 8px;
    background: #212529;
    color: #ffffff;
    font-size: 14px;
`

export default Topnav
