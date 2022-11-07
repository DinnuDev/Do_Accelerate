import styled from 'styled-components'
import { Icon,StepGroup,Step } from 'semantic-ui-react';


export const StepCircle = styled(Icon)`{
     &&&&{
        display: inline-block;
        width: 34px;
        height: 34px;
        margin-right: .5rem;
        line-height: 1.7rem;
        //color: ${props=>props.iserror === 'true'?'#F5A623':'#6BB700'};
        color: ${props=>props.color};
        text-align: center;
        //background: ${props=>props.iserror === 'true'?'#F5A623':'#6BB700'};
        border-radius: 50%;
        position: absolute;
        top: ${props=>props.top}px; //48px
        padding-left: 0px;
        right: calc(100% - 9px);
        z-index:1;
        ::before{
            background: #F7F8F9 0% 0% no-repeat padding-box !important;
        }
        font-size:2em;
        cursor:pointer;
     }`;
export const StyledStepGroup = styled(StepGroup)`
    &&&&& {
        &.ui.steps {
            background: none;
            //border-left: 1px solid rgba(34,36,38,.15);
            width: calc(100% - 20px);
            border-radius:0;
            border-right: 0;
            border-top: 0;
            border-bottom: 0;
            border:0;
            margin-top:0;
            margin-left: 20px;
        }
        ::before {
            //top: 14px;
            bottom: 0;
            position: absolute;
            content: "";
            width: 1px;
            height: calc(100% - 131px);
            background-color: rgba(34,36,38,.15);
            margin-left: -15px;
        }
    }
`;

export const StyledStep = styled(Step)`
    &&&& {
        &.step {
            border-bottom:none;
            background:none;
            padding-right: 0;
        }
    }
`;

