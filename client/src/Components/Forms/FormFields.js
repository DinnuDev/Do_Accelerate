import styled from 'styled-components'
import { Input,Checkbox } from 'semantic-ui-react'

export const StudyFormInput = styled(Input)`
&&&& {
    &.ui.input>input {
        width: 303px;
        height: 25px;
        padding: 3px 4px 3px 4px;
        font-size:14px;
        border-color:${props=>props.error?'red':'none'};
        background:${props=>props.error?'none':'none'};
    }
    & i {
        font-size:xx-small;
    }
}
`;

export const StyledCheckBox= styled(Checkbox)`
    &&&&{
        &.ui.checkbox label:before {
            border-color:${props=>props.disabled?'grey':'#0460a9'};
            height:20px;
            width:20px;
        }
        &.ui.checkbox label:after {
            border-color:#0460a9;
            height:10px;
            width:10px;
            top:5px;
            left:5px;
        }
        &.ui.checkbox input:checked~label:after {
            content:'';
            background-color:${props=>props.disabled?'grey':'#0460a9'};
        }
    }
`;
