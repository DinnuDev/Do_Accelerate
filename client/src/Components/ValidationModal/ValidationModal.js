import React from 'react'
import {Icon} from "semantic-ui-react";
import styled from "styled-components";

const ArrowDiv = styled.div`
&&&&& {
  position: relative;
  background: ${props => props.color};
  width:100%;
  border-radius: 2px;
 /* top: 17px; */
  /*transition: opacity 0.5s linear;*/
  &:before  {
    content: "";
    position: absolute;
    /* border: 14px solid transparent; */
    /*border-top: 14px solid ${props => props.color};*/
    top: 21px;
    left: -17px;
    width: 0;
    height: 0;
    border-top: 11px solid transparent;
    border-bottom: 21px solid transparent;
    border-right: 28px solid ${props => props.color};
    }
}
`;
const HeadingDiv = styled.div`
&&&&& {
  font-weight: bold;
}
`;
const ValidationModal = (props) => {
  let validations = '';
  validations = props.validations.map((item) => {
     return <div className = 'validMessage'>
              <Icon name = 'checkmark' color = '#ffffff'/><div>{item}</div>
            </div>;
  })
  let validLength = props.validations.length;
  let heading = ''
  if(props.color === '#6BB700') {
    heading = 'Success'
  } else if(props.color === '#EC9A1E') {
    heading = 'Warnings ('+ validLength + ')';
  } else if(props.color === '#E74A21') {
    heading = 'Errors ('+ validLength + ')';
  }
  return (
    <ArrowDiv color = {props.color}>
    <div className = "validHeader">
    <HeadingDiv>
      {heading} 
    </HeadingDiv>
    <div className = 'validClose' onClick = {props.validationClose}><Icon name = 'close' /></div>
      </div>
      <div className = 'validContent'> 
      
      {validations}
      {/* <div className = 'validMessage'>
        <Icon name = 'checkmark' color = '#ffffff'/><div>warning message warning message</div>
      </div> */}
      </div>
  </ArrowDiv>
    
  )
}

export default ValidationModal;