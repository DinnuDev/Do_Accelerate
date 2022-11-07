import React from 'react'
import { Icon } from 'semantic-ui-react'
import styled from 'styled-components'

const Styled = styled(Icon)`
    &&&&{
        color:#0460a9;
        cursor:pointer
    }
 `;
const StyledIcon = (props) => (
    <Styled name={props.name}></Styled>
)

export default StyledIcon











