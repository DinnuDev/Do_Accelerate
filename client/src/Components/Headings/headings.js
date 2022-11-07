import React from "react";
import styled from "styled-components";

const H1 = styled.h1`
  width: 61.5px;
  height: 17.5px;
  font-family: Segoe UI Regular;
  font-size: 13px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.46;
  letter-spacing: normal;
  text-align: left;
  color: #000000;

`
const H2 = styled.h2`
  width: 43px;
  height: 16px;
  font-family: Segoe UI Regular;
  font-size: 12px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.08;
  letter-spacing: 0.6px;
  text-align: left;
  color: #43465a;


`
const H3 = styled.h3`
  width: 47.5px;
  height: 15.5px;
  font-family: Segoe UI Regular;
  font-size: 10px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.2;
  letter-spacing: 0.6px;
  text-align: left;
  color: #43465a;`

//Task Card Header
const H4 = styled.h4`
  //width: 332.5px;
  //height: 35.5px;
  font-family: Segoe UI Regular;
  font-size: 13px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.22;
  letter-spacing: 0.54px;
  text-align: left;
  color: #43465a;`


//Description for Study Card
const H5 = styled.h5`
  //width: 214.5px;
  //height: 24px;
  font-family: Segoe UI Regular;
  font-size: 13px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.38;
  letter-spacing: 0.48px;
  text-align: left;
  color: #43465a;
  position:relative;
  `

//For Study card's Header
const H6 = styled.h6`
  //width: 69px;
  //height: 9.5px;
  font-family: Segoe UI Regular;
  font-size: 13px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.21;
  letter-spacing: 0.42px;
  text-align: left;
  color: #303034;
`
const TaskDescription = styled.h4`
  //width: 332.5px;
  //height: 35.5px;
  font-family: Segoe UI Regular;
  font-size: 13px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.22;
  letter-spacing: 0.54px;
  text-align: left;
  color: #43465a;
`;

const StudyCardSubHeader = styled.h5`
    right: 15px;
    position:relative;
    //top:-20px
    //width: 34.4px;
    //height: 9.5px;
    font-family: Segoe UI Regular;
    font-size: 12px;
    font-weight: 600;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.31;
    letter-spacing: normal;
    text-align: right;
    color: #43465a;
;`

const TaskCardSubHeader = styled.h5`
//width: 214.5px;
//height: 24px;
font-family: Segoe UI Regular;
font-size: 11px;
font-weight: 600;
font-stretch: normal;
font-style: normal;
line-height: 1.38;
letter-spacing: 0.48px;
text-align: right;
color: #43465a;
position:relative;
top:-18px;`

const TaskCardLastRow = styled.h5`
//width: 214.5px;
//height: 24px;
font-family: Segoe UI Regular;
font-size: 11px;
font-weight: 600;
font-stretch: normal;
font-style: normal;
line-height: 1.38;
letter-spacing: 0.48px;
text-align: right;
color: #43465a;
position:relative;
//top:-18px;`

const SRHeading1 = styled.div`
text-align: left;
font-size: 1.25rem;
font-weight: bold;
font-family: Segoe UI Semibold;
letter-spacing: 0px;
color: #0460A9;
opacity: 1;
`;

const SRErrorHeading1 = styled.div`
text-align: left;
font-size: 16px;
font-weight: bold;
//font: Semibold 26px Segoe UI;
letter-spacing: 0px;
color: red;
opacity: 1;
`;

const SRWarningHeading1 = styled.div`
text-align: left;
font-size: 16px;
font-weight: bold;
//font: Semibold 26px Segoe UI;
letter-spacing: 0px;
color: black;
opacity: 1;
`;

const SRDescription = styled.div`
text-align: left;
font-size: 0.875rem;
//font-weight: bold;
font-family: Segoe UI Regular;
letter-spacing: 0px;
color: #000000;
opacity: 1;
`;

const SRErrorDescription = styled.div`
text-align: left;
font-size: 12px;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: red;
opacity: 1;
`;

const SRWarningDescription = styled.div`
text-align: left;
font-size: 12px;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: black;
opacity: 1;
`;

const SRWarning = styled.div`
text-align: left;
font-size: 12px;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: #FDA42F;
opacity: 1;
`;

const SRError = styled.div`
text-align: left;
font-size: 12px;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: red;
opacity: 1;
`;

const SRHeading2 = styled.div`
text-align: left;
font-size: 1rem;
//font-weight: bold;
font-family: Segoe UI Regular;
letter-spacing: 0px;
//color: #657280;
color : #00;
opacity: 1;
`;

const SRErrorHeading2 = styled.div`
text-align: left;
font-size: 14px;
font-weight: bold;
font: Semibold 18px/24px Segoe UI;
letter-spacing: 0px;
color: red;
opacity: 1;
`;

const SRWarningHeading2 = styled.div`
text-align: left;
font-size: 14px;
font-weight: bold;
font: Semibold 18px/24px Segoe UI;
letter-spacing: 0px;
color: black;
opacity: 1;
`;

const SRHeading3 = styled.div`
text-align: left;
font-size: 1rem;
font-weight: regular;
font-family: Segoe UI Semibold;
letter-spacing: 0px;
color: #7B7E81;
opacity: 1;
`;

//FOR ECS
const Ttitle = styled.div`
  font-size: 16px;
  text-align: left;
  font: Semibold 22px/30px Segoe UI;
  letter-spacing: 0px;
  color: #0460a9;
  opacity: 1;
`;

const ECSSubHeading = styled.div`
  text-align: left;
  font-size: 11px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;

const Heading1 = (props) => {
    return(
        <div>
            <H1>{props.children}</H1>
        </div>
    )
}
const Heading2 = (props) => {
    return(
        <div>
            <H2>{props.children}</H2>
        </div>
    )
}
const Heading3 = (props) => {
    return(
        <div>
            <H3>{props.children}</H3>
        </div>
    )
}
const Heading4 = (props) => {
    return(
        <div>
            <H4>{props.children}</H4>
        </div>
    )
}
const Heading5 = (props) => {
    return(
        <div>
            <H5>{props.children}</H5>
        </div>
    )
}
const Heading6 = (props) => {
    return(
        <div>
            <H6>{props.children}</H6>
        </div>
    )
}
const StudySubHeading = (props) => {
    return(
        <div>
            <StudyCardSubHeader>{props.children}</StudyCardSubHeader>
        </div>
    )
}
const TaskSubHeading = (props) => {
    return(
        <div>
            <TaskCardSubHeader>{props.children}</TaskCardSubHeader>
        </div>
    )
}
const TaskCardLast = (props) => {
    return(
        <div>
            <TaskCardLastRow>{props.children}</TaskCardLastRow>
        </div>
    )
}

const TaskDescriptor = (props) => {
    return(
        <div>
            <TaskDescription>{props.children}</TaskDescription>
        </div>
    )
}

const SRHeadingOne = (props) => {
    return(
        <div>
            <SRHeading1>{props.children}</SRHeading1>
        </div>
    )
}


const SRHeadingOneWarning = (props) => {
    return(
        <div>
            <SRWarningHeading1>{props.children}</SRWarningHeading1>
        </div>
    )
}

const SRHeadingTwo = (props) => {
    return(
        <div>
            <SRHeading2>{props.children}</SRHeading2>
        </div>
    )
}


const SRWarningHeadingTwo = (props) => {
    return(
        <div>
            <SRWarningHeading2>{props.children}</SRWarningHeading2>
        </div>
    )
}

const SRHeadingDesc = (props) => {
    return(
        <div>
            <SRDescription>{props.children}</SRDescription>
        </div>
    )
}

const ECSSmallTitle = (props) => {
    return(
        <div>
            <ECSSubHeading style={{'color':'#1e70bf'}}>{props.children}</ECSSubHeading>
        </div>
    )
}
const ECSTitle = (props) => {
    return(
        <div>
            <h3 style={{fontFamily:"Segoe UI Semibold", wordBreak: 'break-all'}}>{props.children}</h3>
        </div>
    )
}

const SRHeadingOneError = (props) => {
    return(
        <div>
            <SRErrorHeading1>{props.children}</SRErrorHeading1>
        </div>
    )
}

const SRErrorHeadingTwo = (props) => {
    return(
        <div>
            <SRErrorHeading2>{props.children}</SRErrorHeading2>
        </div>
    )
}

const SRErrorHeadingDesc = (props) => {
    return(
        <div>
            <SRErrorDescription>{props.children}</SRErrorDescription>
        </div>
    )
}
const SRHeadingThree = (props) => {
    return(
        <div>
            <SRHeading3>{props.children}</SRHeading3>
        </div>
    )
}


const SRWarningHeadingDesc = (props) => {
    return(
        <div>
            <SRWarningDescription>{props.children}</SRWarningDescription>
        </div>
    )
}

const SRWarnings = (props) => {
    return(
        <div>
            <SRWarning>{props.children}</SRWarning>
        </div>
    )
}

const SRErrors = (props) => {
    return(
        <div>
            <SRError>{props.children}</SRError>
        </div>
    )
}
export { Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, StudySubHeading, 
    TaskSubHeading, TaskDescriptor, TaskCardLast, SRHeadingOne, SRHeadingDesc, 
    SRHeadingTwo, SRHeadingThree, ECSTitle, ECSSmallTitle, SRHeadingOneError, 
    SRErrorHeadingDesc, SRErrorHeadingTwo, SRHeadingOneWarning, SRWarningHeadingDesc, SRWarningHeadingTwo, SRWarnings, SRErrors };