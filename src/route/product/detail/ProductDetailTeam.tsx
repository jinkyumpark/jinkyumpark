import React from 'react'
import styled from 'styled-components'
import {useMessages} from '../../../i18n/messages'

const COLORS = [
    {background: '#5cc98a', color: '#0d1f14'},
    {background: '#0a7a50', color: '#ffffff'},
    {background: '#45494d', color: '#ffffff'},
]

const ProductDetailTeam: React.FC<{ positions: string[] }> = ({positions}) => {
    const t = useMessages()

    const counts = new Map<string, number>()
    positions.forEach((position) => counts.set(position, (counts.get(position) ?? 0) + 1))

    return (
        <Team>
            {[...counts].map(([position, count], index) => (
                <div key={position} style={{...COLORS[index % COLORS.length], flexGrow: count}}>
                    <strong>{t.people(count)}</strong>
                    <span>{position}</span>
                </div>
            ))}
        </Team>
    )
}

const Team = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    div {
        flex: 1 1 180px;
        padding: 18px;
        border-radius: 10px;
    }

    strong {
        display: block;
        font-size: 32px;
        line-height: 1.1;
    }
`

export default ProductDetailTeam
