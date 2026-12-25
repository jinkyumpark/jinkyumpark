import React from 'react'
import styled from 'styled-components';
import Technology from '../../../model/Technology'

const ProductDetailTechnology: React.FC<{ technologies: Technology[] }> = ({technologies}) => (
    <List>
        {technologies.map((technology) => (
            <li key={technology.id}>
                <img src={technology.icon} alt=''/>
                {technology.name}
            </li>
        ))}
    </List>
)

const List = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 16px;
        border-radius: 10px;
        background: var(--bg-secondary);
    }

    img {
        width: 28px;
        height: 28px;
        object-fit: contain;
    }
`

export default ProductDetailTechnology
