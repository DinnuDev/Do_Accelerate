import React from 'react';
import styled from 'styled-components';
import { Segment } from 'semantic-ui-react';

const NoPadding = styled(Segment)`
&&&{
    padding: 0;
    width: 100%;
    float: left;
    margin-bottom: 10px;
}

`
// Give a meaningful name here.
const NoPaddedSegment = ({ ...props }) => {
    return (
        <NoPadding
            {...props}
        />
    )
}

export { NoPaddedSegment };