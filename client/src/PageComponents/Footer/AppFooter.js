import React from 'react'
import { Icon } from 'semantic-ui-react';
import styled from 'styled-components';

const StyledFooter = styled.footer`
    bottom: 0;
    display: flex;
    justify-content: center;
    background-color:whitesmoke;
    width: 100%;
    position: absolute;
    height:2.5rem;
    align-items:center;
    z-index:3;
`;
export default function AppFooter() {
    return (
        <StyledFooter>
            <Icon name="copyright outline" fitted={true}/> Novartis Accelerate
        </StyledFooter>
    )
}
