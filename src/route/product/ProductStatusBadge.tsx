import React from 'react'
import styled from 'styled-components';
import {PORTFOLIO_STATUS_COLOR} from '../../data/PortfolioStatusData';
import ProductStatus from "../../model/ProductStatus";
import {useMessages} from "../../i18n/messages";

const ProductStatusBadge: React.FC<{ status: ProductStatus }> = ({status}) => {
    const t = useMessages()

    return <Badge $color={PORTFOLIO_STATUS_COLOR.get(status) ?? 'black'}>{t.statusLabels[status]}</Badge>
}

const Badge = styled.span<{ $color: string }>`
    flex: none;
    padding: 3px 10px;
    border-radius: 6px;
    background-color: ${props => props.$color};
    color: white;
    font-size: 13px;
`

export default ProductStatusBadge
