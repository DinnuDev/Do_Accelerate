import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, Icon, Grid, Accordion, Pagination, Dropdown, Search } from 'semantic-ui-react';
import { SRHeadingOne, SRHeadingDesc, SRHeadingTwo, SRHeadingThree } from '../../Components/Headings/headings';
import Roles from '../../Utils/Roles.json'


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
        border-bottom: 1px solid #D4D4D5;
         border-left: 1px solid #D4D4D5;
         border-right: 1px solid #D4D4D5;
       // border: 1px solid #D4D4D5;
        margin: 1px 0 40px 0;
        border-top: none;
        margin-top: -20px;
    }
    &.ui.accordion .title~.content{
        //border-bottom: none;
    }
    & .ui.accordion:not(.styled) .title~.content:not(.ui):last-child{
        padding-bottom:1em
    }
  
`;
const StyledAddIcon = styled(Icon)`
    border: 1px solid #0460a9;
    color: #0460a9;
    
    &i.small.icon{
    font-size: 1em
    }

    &:hover{
        background: #0460a9;
        color: white;
    }
`;
const StyledBackground = styled.span`
    background: #E7F7F0;
    border: 1px solid #E7F7F0;
    border-right-width: 10px;
    border-left-width: 10px;
    text-align: center;
`;

const StudyRecommPost = ({ role, posts ,handleAdd}) => {
    const [activeindexvalue,setAiv]=useState(null)
    let sortedposts=[]
    let activePost=posts.filter((data)=>{
        if(data.study_status=="Active"){
             return data
        }
    })
    let sortBy = [{
  prop:'planned_fpfv',
  direction: -1
},{
  prop:'lock_date',
  direction: -1
}];
if(activePost.length>2){
activePost.sort(function(a,b){
  let i = 0, result = 0;
  while(i < sortBy.length && result === 0) {
         if(a[sortBy[i].prop]==""){
      a[sortBy[i].prop]="0"
      // x=new Date("0")
    }
     let x=new Date(a[sortBy[i].prop])
     let y=new Date(b[sortBy[i].prop])
      result = sortBy[i].direction*(y<x? 1 : y > x? -1 : 0);
     //  result = sortBy[i].direction*(a[ sortBy[i].prop ] < b[ sortBy[i].prop ].toString() ? -1 : (a[ sortBy[i].prop ].toString() > b[ sortBy[i].prop ].toString() ? 1 : 0));
   // result = sortBy[i].direction*(new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? -1 : new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? 1 : 0));
    i++;
  }
  return result;
})
}

//     if(activePost.length>2){
//       activePost.sort(function(a,b){
//   return new Date(b.planned_fpfv) - new Date(a.planned_fpfv);
// });

//     }
    
    let completedPost=posts.filter((data)=>{
        if(data.study_status=="Completed"){
             return data
        }
    })
  console.log(completedPost)
  if(completedPost.length>2){
completedPost.sort(function(a,b){
  let i = 0, result = 0;
  while(i < sortBy.length && result === 0) {
         if(a[sortBy[i].prop]==""){
      a[sortBy[i].prop]="0"
      // x=new Date("0")
    }
     let x=new Date(a[sortBy[i].prop])
     let y=new Date(b[sortBy[i].prop])
      result = sortBy[i].direction*(y<x? 1 : y > x? -1 : 0);
     //  result = sortBy[i].direction*(a[ sortBy[i].prop ] < b[ sortBy[i].prop ].toString() ? -1 : (a[ sortBy[i].prop ].toString() > b[ sortBy[i].prop ].toString() ? 1 : 0));
   // result = sortBy[i].direction*(new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? -1 : new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? 1 : 0));
    i++;
  }
  return result;
})
  }
    let cancelledPost=posts.filter((data)=>{
        if(data.study_status!="Completed"&&data.study_status!="Active"&&data.study_status!="Planned"){
             return data
        }
    })
  //console.log(cancelledPost)
  if(cancelledPost>2){
cancelledPost.sort(function(a,b){
  let i = 0, result = 0;
  while(i < sortBy.length && result === 0) {
         if(a[sortBy[i].prop]==""){
      a[sortBy[i].prop]="0"
      // x=new Date("0")
    }
     let x=new Date(a[sortBy[i].prop])
     let y=new Date(b[sortBy[i].prop])
      result = sortBy[i].direction*(y<x? 1 : y > x? -1 : 0);
     //  result = sortBy[i].direction*(a[ sortBy[i].prop ] < b[ sortBy[i].prop ].toString() ? -1 : (a[ sortBy[i].prop ].toString() > b[ sortBy[i].prop ].toString() ? 1 : 0));
   // result = sortBy[i].direction*(new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? -1 : new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? 1 : 0));
    i++;
  }
  return result;
})
  }
    // cancelledPosts=cancelledPost
    let plannedPost=posts.filter((data)=>{
        if(data.study_status=="Planned"){
            return data
        }
    })
    if(plannedPost.length>2){
 plannedPost.sort(function(a,b){
  let i = 0, result = 0;
  while(i < sortBy.length && result === 0) {
       if(a[sortBy[i].prop]==""){
      a[sortBy[i].prop]="0"
      // x=new Date("0")
    }

       let x=new Date(a[sortBy[i].prop])
 
     

     let y=new Date(b[sortBy[i].prop])
      result = sortBy[i].direction*(y<x? 1 : y > x? -1 : 0);
     //  result = sortBy[i].direction*(a[ sortBy[i].prop ] < b[ sortBy[i].prop ].toString() ? -1 : (a[ sortBy[i].prop ].toString() > b[ sortBy[i].prop ].toString() ? 1 : 0));
   // result = sortBy[i].direction*(new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? -1 : new Data(a.sortBy[i].prop) < new Data(b.sortBy[i].prop) ? 1 : 0));
    i++;
  }
  return result;
})
    }
   // console.log(plannedPost)

    sortedposts.push(...activePost,...completedPost,...plannedPost,...cancelledPost)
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
   },[posts])
   // console.log(sortedposts,"sortedposts")
    let SRpanels = sortedposts.map((data, index) => (        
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
                        <Grid.Row style={{paddingBottom:"0"}} >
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
                            <Grid.Column width={3}>
                                <SRHeadingTwo>Study Phase</SRHeadingTwo>
                                <SRHeadingDesc>{data.study_phase}</SRHeadingDesc>
                            </Grid.Column>
                            {
                               !data.is_selected && role==Roles.RoleOptions[0].value &&
                             <Grid.Column width={2} floated='right' >
                                <StyledAddIcon style={{fontSize: '1em',float:'right'}} floated='right' name='add' size='small' circular onClick={() => handleAdd(data, index)} />
                            </Grid.Column>
                            }
                            {
                               data.is_selected && 
                             <Grid.Column width={2} floated='right' style={{textAlign:'right'}} >
                              <span style={{color: '#0460A9'}}>&#10003; Selected</span>
                                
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
    return (
        <div style={{ width: '100%' }}>
            
         <StyledAccordion   activeIndex={activeindexvalue} panels={SRpanels} />
        </div>
  
    );
  };

  export default StudyRecommPost