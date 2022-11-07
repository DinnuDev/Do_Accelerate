import React from 'react';
import styled from 'styled-components';
import { Grid } from 'semantic-ui-react';

const BorderedGrid = styled(Grid)`
&&&{
    border-top: 4px solid #0460a9;
    background: #fff;
    box-shadow: 0 3px 10px 0 rgba(10, 10, 10, 0.16);
    padding: 20px;
    margin-top:60px;
}

`
// Give a meaningful name here.
const TopBorderedGrid = ({ ...props }) => {
    return (
        <BorderedGrid
            {...props}
        />
    )
}

export { TopBorderedGrid };