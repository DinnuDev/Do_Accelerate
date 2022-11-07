import React, {useState} from "react";
import styled from "styled-components";
import { Grid,Icon,Card } from  'semantic-ui-react';
import Pagination from "./Pagination";
//import data from "../../Store/slider.json";
const StyleCard = styled(Card)`
&&&{
    height : 180px;
    width : 100%;
    border-radius : 0px;
    
}`
const StyleArrow = styled.div`
    margin-top: 7%;
`

export default (props) => {
    const [currentPage,setCurrentPage] = useState(1);
    const [postPerPage,setPostPerPage] = useState(4);
    const indexoflast = currentPage * postPerPage;
    const indexoffirst = indexoflast - postPerPage;
    const currentPost =props.data.slice(indexoffirst,indexoflast)
    const paginate = pageNumber => setCurrentPage(pageNumber)
     
  return (
    <div>
        <Grid style={{ marginLeft: "-1%"}}>
        <Grid.Row>
        {currentPost.map((post,index) => (
            <Grid.Column width={4}>
            <a href={post.link} style={{paddingLeft:'1%'}}>
                <StyleCard>
                    <Card.Content>
                    <Card.Header style={{color : 'rgb(0,0,0,.4)', marginLeft: "11px"}}><h4>{post.title}</h4></Card.Header>
                    <Card.Description style = {{marginTop: "14%"}}>
                    <Grid>
                        <Grid.Row>
                            <Grid.Column width={5} >
                                <Icon name={post.name} color="grey" size="huge"/>
                            </Grid.Column>
                            <Grid.Column width={11}>
                                <span style={{color : '#0460a9',fontWeight: '1000',fontSize: '15px'}}>{post.description}</span>
                                <StyleArrow><Icon name="long arrow alternate right" size="large" style={{color : '#0460a9'}}/></StyleArrow>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>    
                    </Card.Description> 
                    </Card.Content>
                </StyleCard> 
                </a>
                </Grid.Column>      
        ))}
        </Grid.Row>
        </Grid>
        <Pagination postPerPage={postPerPage} totalPosts={props.data.length} paginate={paginate} currentPage={currentPage} />
    </div>
  );
};


