import {useEffect} from 'react'
import {Route, Routes} from 'react-router-dom'
import './common.css'

import Topnav from './common/Topnav'
import Error from './common/Error'

import IndexRoute from './route/index/IndexRoute'
import CareerRoute from './route/career/CareerRoute'
import ProductDetailRoute from './route/product/detail/ProductDetail';
import ProductsRoute from './route/product/ProductRoute';
import ProductPrivacyRoute from './route/product/ProductPrivacy';
import {useLanguage} from './i18n/language'

function App() {
    const language = useLanguage()

    useEffect(() => {
        document.documentElement.lang = language
    }, [language])

    return (
        <div className='App h-100'>
            <Topnav/>

            <Routes>
                {['/', '/en', '/ja'].map((root) => (
                    <Route key={root} path={root}>
                        <Route index element={<IndexRoute/>}/>
                        <Route path='about' element={<CareerRoute/>}/>
                        <Route path='products' element={<ProductsRoute/>}/>
                        <Route path='products/:productName' element={<ProductDetailRoute/>}/>
                        <Route path='products/:productName/privacy' element={<ProductPrivacyRoute/>}/>
                    </Route>
                ))}

                <Route path='*' element={<Error message={{main: '없는 페이지에요', sub: 'URL을 다시 확인해 주세요'}} mt={100}/>}/>
            </Routes>
        </div>
    )
}

export default App
