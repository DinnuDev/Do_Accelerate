import React from 'react'
import styled from 'styled-components'
import {Button} from 'semantic-ui-react'

const StyledButton = styled(Button)`&&&{
    background-color : #0460a9;
    color: #ffffff;
    //font-family: VoltaModernText-65;
    font-size: ${props => {
        if(props.add) return '14px'
        return '14px'
    }};
    box-shadow: 0 1px 2px 0 rgba(124, 124, 124, 0.5);
    border-radius: 0px;
    font-weight: 500;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.2;
    letter-spacing: 0.5px;
}
`
// Give a meaningful name here.
const Button2 = ({ add, ...props }) => {
    return (
        <StyledButton
            add = {add}
            {...props}
        />
    )
}

export default Button2