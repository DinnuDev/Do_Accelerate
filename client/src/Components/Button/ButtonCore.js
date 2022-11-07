import React from 'react'
import styled from 'styled-components'
import {Button} from 'semantic-ui-react'

const StyledPrimaryButton = styled(Button)`
&&&{
    background-color : #0460A9;
    font-family:Segoe UI Regular;
    font-size:13px;
    border-radius : 0;
    color: white;
    padding-top: 6px;
    padding-bottom: 8px;
    padding-left: 9.1px;
    padding-right: 9.1px;
    width: 100%;
}
`
const StyledSecondaryButton = styled(Button)`
&&&{
    background-color : white;
    height : ${props => {
        if(props.small) return '2.5rem'
        return '2.875'
    }};
    font-family:Segoe UI Regular;
    font-sixe:14px;
    border-radius : 0;
    color: #0460A9;
    border: 1px solid  #0460A9;
    
}
`
const PrimaryButton = ({ small, ...props }) => {
    return (
        
            <StyledPrimaryButton
            small = {small}
            {...props}
            />
        
    )
}

const  SecondaryButton = ({ small, ...props }) => {
    return (
        <StyledSecondaryButton
            small = {small}
            {...props}
        />
    )
}

const StudyDetailsButton = styled(Button)`{
    &&&& {
        background-color: #0460A9;
        color: white;
        border-radius: 0;
        width:116px;
    }
}`;
export {PrimaryButton,SecondaryButton,StudyDetailsButton};