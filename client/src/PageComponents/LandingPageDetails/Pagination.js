import React, {useState} from "react";
import data from "../../Store/slider.json";
import styled from "styled-components";
import { Image, Button,Segment,Grid,Icon,Card, CardContent, } from  'semantic-ui-react';

const StyleCard = styled(Card)`
&&&{
    height : 180px;
    width : 100%;
    border-radius : 0px;
}`
const StyledIcon = styled(Icon)`
color : #0460a9;
 : hover {
     background : #0460a9;
     border-radius : 50%;
 }
`
const Styleddiv = styled.div`
&& {
    display:block;
    height:20px;
    width:20px;
    border-radius:50%;
    border:1px solid #0460a9;
    background-color : ${props => props.index == props.currentPage ? "#0460a9":"white"};
   : hover {
        background : #0460a9;
        border-radius : 50%
    }
}
`


const Pagination = ({postPerPage,totalPosts,paginate,currentPage }) => {
    const PageNumbers = [];
    

    for (let i=1; i<= Math.ceil(totalPosts/postPerPage);i++){
        PageNumbers.push(i)
    }
    return (
        <nav>
            <div style={{paddingLeft :'46%',paddingTop : '2%'}}>
            <Grid>
            <Grid.Row>
                {PageNumbers.map((number,index) => (
                    
                    <Grid.Column width={1}>
                {console.log("Pagenumber",currentPage)}
                    <div style={{display:'inline-block'}}>
                    <span onClick={() => paginate(number)}>
                        <Styleddiv index={index} currentPage={currentPage-1}/> 
                        </span>
                        </div>
                        </Grid.Column>
                   
                ))}
                </Grid.Row>
                </Grid>
            </div>
        </nav>
    )
}
export default Pagination;

