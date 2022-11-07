import React from "react";
import styled from "styled-components";
import { Header } from 'semantic-ui-react';

//PageHeader
const PHeader = styled.span`
&&&{
    font-size : 28px;
    font-family: "Segoe UI Semibold";
    font-weight: normal; 
}
`
// SubHeader
const SHeader = styled.span`
&&&{
    font-size : 20px;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    
}
`
//Headers 
const Headerr = styled.span`
&&& {
    font-size : 1.125rem;
    font-family: "Segoe UI Regular";
    font-weight: bold;
    padding: 5px;
    cursor:pointer;
}
`
//Title
const Titl = styled.span`
&&& {
    font-size : 1rem;
    font-family: Segoe UI Regular;
    //font-weight: normal;
    
}
`
//Content
const Cont = styled.span`
&&& {
    font-size : 14px;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    
}
`
// RegularHeader
const RHeader = styled.span`
&&& {
    font-size : 18px;
    font-family : "Segoe UI Regular";
    font-weight : normal;
}
`
// RegularTitle
const Rtitile = styled.span`
&&& {
    font-size : 16px;
    font-family : "Segoe UI Regular";
    font-weight : normal;
}
`
// RegularContent
const RContent = styled.span`
&&& {
    font-size : 1rem;
    font-family : "Segoe UI Regular";
    font-weight : normal;
}
`
const PageHeader = (props) => {
    return(
        <PHeader>{props.children}</PHeader>
    )

}
const SubHeader = (props) => {
    return(
    <SHeader>{props.children}</SHeader>
    )
}

const Headers = (props) => {
    return (
    <Headerr>{props.children}</Headerr>
    )
}
const Title = (props) => {
    return (
    <Titl>{props.children}</Titl>
    )
}
const Content = (props) => {
    return (
    <Cont>{props.children}</Cont>
    )
}
const RegularHeader =(props) => {
    return (
    <RHeader>{props.children}</RHeader>
    )
}
const RegularTitle =(props) => {
    return (
    <Rtitile>{props.children}</Rtitile>
    )
}
const RegularContent = (props) => {
    return (
    <RContent>{props.children}</RContent>
    )
}

const HelperText = styled.h6`{
    color: #A5A4B2;
    opacity: 1;
    // font: 55 Roman 14px/24px Volta Modern Text;
    text-align: left;
    margin-top: 4px;
    margin-bottom: 0;
}`;
export {PageHeader,SubHeader,Headers,Title,Content,RegularHeader,RegularTitle,RegularContent,HelperText}