import React from 'react'
import {Icon,Menu,Sidebar,Segment} from 'semantic-ui-react'
import styled from 'styled-components';


const StyledSideBar = styled(Sidebar) `
    &.ui.sidebar{
        top:64px;
        overflow-x: hidden;
    }
    &.ui.menu:after{
        height:12%
    }
`;
const AccessSegment = styled(Segment)`
&&&&{
    border: none;
    box-shadow: none;
    padding: 1.5em 1em;
}
`;


// const SideBarTitle = styled.div`
//     display:flex;
//     justify-content:space-around;
//     align-items:center;
//     padding:1em;
//     img,i{
//         align-self: center;
//     };
   
    
// `;
const RightIcon = styled(Icon) `

float: right;
`
export default function AppSideBar(props) {
    return (
        <>
        <StyledSideBar
            forwardedAs={Menu}
            direction={props.direction}
            animation={props.animation}
            onHide={props.onHide}
            vertical
            visible={props.visible}
            width={props.width}
        >
            <AccessSegment>
                {props.title}
                <RightIcon size="large" corner="top right"  style={{cursor:'pointer',fontSize:'1.2rem'}} name="close" onClick={props.onClick} />
           </AccessSegment>
           {props.children}
        </StyledSideBar>
    </>
    )
}
