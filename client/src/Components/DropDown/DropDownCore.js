import React ,{useState}from 'react'
import styled from 'styled-components'
import { Dropdown, Menu } from 'semantic-ui-react'




const StyledMenu = styled(Menu)`{
    &&&&{
        &.ui.compact.menu{
            color: white;
            background-color: #0460a9;
            background-image: none;
            border-color: #0460a9;
            border-radius: 0;
            float:right;
        }
        &.ui.menu {
            height:28px;
            min-height: 0;
        }
        .ui.item.dropdown {
            color: white;
        }
    }
}`;
export default function DropDownCore(props) {
    const[option,handleSelection] = useState({key:props.options[0].text,value:props.options[0].value});
    const onChange =(e,result) => {
        e.preventDefault();
        let currentSelection = props.options.find(option => result.value === option.value);
        handleSelection({key:currentSelection.text,value:currentSelection.value});
        if(props.onChangeCB) 
        {
            props.onChangeCB(currentSelection);
        }
    }
    return (
        <>
            <StyledMenu compact>
                <Dropdown text={option.key} options={props.options}  item onChange={onChange}/>
            </StyledMenu>
        </>
    )
}
