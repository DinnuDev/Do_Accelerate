import React from "react";
import styled from "styled-components";
import { Header } from 'semantic-ui-react'

//LP
const Acce = styled.h1`{
 font-size: 1rem;
 font-family: "SegoeUI";
 font-weight: 500;
 line-height: 1.19;
  letter-spacing: normal;
}
`
//LP: STUDY AND TASK 
const Head = styled.h1`
font-size: 1rem;
font-family: "SegoeUI";
 font-weight: 500;
 line-height: 1.21;
  letter-spacing: 0.6px;
`
const Sub = styled(Header)`
    &&&& {font-family: "Segoe UI Regular";
    font-size: 1rem;
    font-weight: 600;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.35;
    letter-spacing: normal;
    text-align: left;
    color: #313130;
}
`;

  const Cont = styled.h4`
  &&&& {
  font-size: 1rem;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.36;
  letter-spacing: normal;
  text-align: left;
  color: #43465a;
  margin-bottom:5px;
  font-family : "Segoe UI Regular";
  }
  `;

  const Para = styled.p`
  font-family: "SegoeUI";
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.38;
  letter-spacing: 0.48px;`

  const StudyDetailsHeading = styled.div`
        font-size: 1rem;
        font-weight: 600;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.56;
        letter-spacing: 0.45px;
        //color: #43465a;
        font-family:Segoe UI Regular
  `;

  const ComponentTitle = styled.div`
        font-size: 1.2rem;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.56;
        letter-spacing: 0.45px;
        //color: #43465a;
        font-family: "Segoe UI Regular";
        font-weight: bold;
  `;
  const ComponentSpan = styled.span`
  &&&{
        font-size: 1.2rem;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.56;
        letter-spacing: 0.45px;
        //color: #43465a;
        font-family: "Segoe UI Regular";
        font-weight: bold;
        cursor : pointer;
        }
  `;
const Headerr = styled.div`
&&& {
    font-size : 1.125rem;
    font-family: "Segoe UI Regular";
    font-weight: bold;
    padding: 5px;
}
`
const SidebarHeaderr = styled.div`
&&& {
    font-size : 1.25rem;
    font-family: "Segoe UI Regular";
    font-weight: bold;
    padding: 5px;
}
`
const StudyDetailsContent = styled.div `
        font-size: 1rem;
        font-weight: normal;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.44;
        letter-spacing: 0.34px;
        color: #43465a;
`;
const Accelerate = (props) => {
    return(
        <div>
            <Acce>{props.children}</Acce>
        </div>
    )
}
const Headings = (props) => {
    return(
        <div>
            <Head>{props.children}</Head>
        </div>
    )
}
const SubHeadings = (props) => {
    return(
        <div>
            <Sub>{props.children}</Sub>
        </div>
    )
}
const Content = (props) => {
    return(
        <div>
            <Cont>{props.children}</Cont>
        </div>
    )
}
const Paragraph = (props) => {
    return(
        <div>
            <Para>{props.children}</Para>
        </div>
    )
}


export {Accelerate,Headings,SubHeadings,Content,Paragraph,StudyDetailsContent,StudyDetailsHeading,SidebarHeaderr,ComponentTitle,ComponentSpan,Headerr};