import React from 'react';
import styled from 'styled-components';

const Loader = styled.div`
border: 4px solid #f3f3f3;
border-radius: 50%;
border-top: 4px solid #0460a9;
width: 40px;
height: 40px;
margin-top: 15px;
animation: spin 2s linear infinite;

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
export default function SimpleLoader(props){
    return(
        <>
            <Loader />
            <div style={{marginLeft: "-15%", marginTop: "8%", color: "#0460a9"}}>
                <h6>{props.renderText}</h6>
            </div>
        </>
    )
}