import ProductStatus from "../model/ProductStatus";

const PORTFOLIO_STATUS_COLOR = new Map([
    [ProductStatus.PLANNED, 'RGB(157, 26, 26)'],
    [ProductStatus.GIVE_UP, 'RGB(157, 26, 26)'],

    [ProductStatus.STARTED, ' RGB(188, 157, 26)'],
    
    [ProductStatus.RELEASED, 'RGB(188, 157, 26)'],
    [ProductStatus.PRODUCTION, 'RGB(26, 157, 61)'],
])

export { PORTFOLIO_STATUS_COLOR }
