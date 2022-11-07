import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, Icon, Grid, Accordion, Pagination, Dropdown, Search } from 'semantic-ui-react';
import { SRHeadingOne, SRHeadingDesc, SRHeadingTwo, SRHeadingThree } from '../../Components/Headings/headings';
import Roles from '../../Utils/Roles.json'
import { ComponentTitle } from '../../Components/Typography/Typography'

const StyledAccordion = styled(Accordion)`
    &.ui.accordion .title:not(.ui){
    border: 1px solid #D4D4D5;
        //border-bottom: none;
        margin: 1px 0 20px 0;
        padding: 10px;
       
    }
    &.ui.accordion .title:not(.ui)::selection:active{
       
        border: 1px solid #D4D4D5;
        border-bottom: none;
        margin: 1px 0 20px 0;
        padding: 10px;
    }
    &.ui.accordion .active.content{
        border: 1px solid #D4D4D5;
        margin: 1px 0 40px 0;
        border-top: none;
        margin-top: -20px;
    }
    &.ui.accordion .title~.content{
        //border-bottom: none;
    }
   
    //   &.ui.accordion .title:not(.ui):hover{
    // border-left: 3px solid #0460A9;
    // background:#BCE0FD
 
    // }
    //    &.ui.accordion :hover{
    // background:#BCE0FD
 
    // }
  
`;
const StyledBackground = styled.span`
    background: #E7F7F0;
    border: 1px solid #E7F7F0;
    border-right-width: 10px;
    border-left-width: 10px;
    text-align: center;
`;
const StyledAddIcon = styled(Icon)`
    border: 1px solid #0460a9;
    color: #0460a9;

    &:hover{
        background: #0460a9;
        color: white;
    }
`;

function SelectedStudies({role,selectedpost,handleRemove}){
    const [activeindexvalue,setAiv]=useState(null)
      const handleindex= (index)=>{
      // console.log("index",index)
       if(activeindexvalue===index){
        setAiv(null)
       }else{
        setAiv(index)
       }
  
   }
   useEffect(()=>{
setAiv(null)
   },[selectedpost])
   
        let SSpanels = selectedpost.map((data, index) => (        
        {
       
        key: `panel-${index}`,
           title: {
            content:
                (<div style={{ marginTop: "-1.4em", marginLeft: "1em"}}>
                    <Grid padded>
                        <Grid.Row style={{marginTop: "-1em"}}>
                            <Grid.Column width={10}>
                               <div style={{display:"flex"}}> <SRHeadingOne >{data.study_code}  &nbsp;  &nbsp; &nbsp; &nbsp; </SRHeadingOne> <SRHeadingThree><div><StyledBackground>{data.rank}</StyledBackground> &nbsp; {data.similarity}% &nbsp;  | &nbsp; Source :  &nbsp; {data.study_state} &nbsp; </div></SRHeadingThree>
                               </div>
                            </Grid.Column>
                            
                        </Grid.Row>
                        <Grid.Row style={{paddingBottom:"0"}}>
                            <Grid.Column width={4}>
                             <SRHeadingTwo> Study Indication</SRHeadingTwo>
                                <SRHeadingDesc>{data.study_indication}</SRHeadingDesc>
                            </Grid.Column>
                            <Grid.Column width={3}>
                               <SRHeadingTwo>Study Type</SRHeadingTwo>
                                <SRHeadingDesc>{data.interventional_study === true ?
                                    'Interventional Study ' : 'Non-Interventional Study '}
                                    {data.pediatric_study === true ? 'Pediatric Study ' : ""}
                                    {data.healthy_volunteer === true ? 'Healthy Volunteer Study ' : ""}

                                </SRHeadingDesc>
                            </Grid.Column>
                            <Grid.Column width={4}>
                               <SRHeadingTwo>Study Status</SRHeadingTwo>
                               <SRHeadingDesc>{data.study_status}</SRHeadingDesc>
                            </Grid.Column>
                            <Grid.Column width={4}>
                                <SRHeadingTwo>Study Phase</SRHeadingTwo>
                                <SRHeadingDesc>{data.study_phase}</SRHeadingDesc>
                            </Grid.Column>
                            {
                                role==Roles.RoleOptions[0].value &&
                             <Grid.Column width={1} floated='right' >
                                <StyledAddIcon style={{fontSize: '1em',float:'right'}} floated='right' name='minus' size='small' circular onClick={() => handleRemove(data, index)} />
                            </Grid.Column>
                            }
                           
                        </Grid.Row>
                    </Grid>
                </div>),
         icon:(
            activeindexvalue!==index?<Icon onClick={() => handleindex(index)}name='angle right' />: (<Icon onClick={() => handleindex(index)}name='angle down' />))
        },
        content: {
            content: (
                <Grid  >
                    <Grid.Row columns={3} style={{ marginLeft: '35px' }}>
                        <Grid.Column width={7}>
                            <Grid.Row><SRHeadingTwo>Title</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.title}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4} floated='right' style={{ display: "flex", justifyContent: "space-evenly", marginLeft: "35px" }}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>FPFV</SRHeadingTwo></Grid.Row>
                                {
                                    data.planned_fpfv=="0"? <Grid.Row><SRHeadingDesc></SRHeadingDesc></Grid.Row>: <Grid.Row><SRHeadingDesc>{data.planned_fpfv}</SRHeadingDesc></Grid.Row>
                                }
                               
                            </Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>Lock</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.lock_date}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            ),
        },
    }));
return(
    <div>
      <Card fluid style={{ borderRadius: "0px", padding: "30px" }}>
                <Card.Content style={{padding: "0px"}}>
                    <Grid.Row ><ComponentTitle>Selected Studies</ComponentTitle></Grid.Row><br />
                    {
                        selectedpost.length==0?
                        <Grid.Row >
                        There are no selected studies. Please select studies from the below list.</Grid.Row>:
                                 <StyledAccordion   activeIndex={activeindexvalue} panels={SSpanels} />
                    }
                    </Card.Content>
                    <div id = "recList"></div>
                  </Card>
                  
    </div>
)
}

export default SelectedStudies