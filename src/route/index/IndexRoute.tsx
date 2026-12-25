import React, {useEffect} from 'react'
import IntroductionSection from './sections/IntroductionSection'
import PostSection from './sections/PostSection'
import PortfolioSection from './sections/PortfolioSection'
import Footer from "../../common/Footer";
import PortfolioData from "../../data/portfolioData";
import {channels} from "../../data/channels";
import {useMessages} from "../../i18n/messages";

const IndexRoute = () => {
    const t = useMessages()

    useEffect(() => {
        document.title = t.homeTitle
    }, [t])

    return (
        <>
            <IntroductionSection websites={channels}/>
            <PostSection/>
            <PortfolioSection products={PortfolioData}/>
            <Footer/>
        </>
    )
}

export default IndexRoute
