import React from 'react';
import styled from 'styled-components';
import { Container } from 'semantic-ui-react';

const VerticalPadded = styled.div`&&&{
    padding: 50px;
}
`
// Give a meaningful name here.
const MainContainer = ({  ...props }) => {
    return (
        <VerticalPadded
            {...props}
        />
    )
}

export { MainContainer };