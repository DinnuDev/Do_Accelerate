import React from "react";
import styled from 'styled-components'
 
const ImgTextStyle = styled.div` 
    &&&&{
    border-radius:100%;
    width:70px;
    height:70px;
    background-color:#ededed;
    margin: 0 10px 0 -10px;
    }
`
 
const TextStyle = styled.h5`
    &&&&{
    padding-top:30px;
    font-size: 9px;
    font-weight: normal;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.15;
    letter-spacing: 0.33px;
    text-align: center;
    color: #a9b5bd;
    }
;`
 
export default function ImgSampleIcon() {
    return (
        <ImgTextStyle>
            <TextStyle>
                IMG
            </TextStyle>
        </ImgTextStyle>
 
    )
}