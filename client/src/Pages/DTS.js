import React, { useState,useContext,useEffect} from "react";
import { Container, Button, Icon } from "semantic-ui-react";
import styled from "styled-components";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
//import {DTSRecommendation} from "../PageComponents/DTS/DTSRecommendation";
import { Recommendations } from "../PageComponents/DTS/Recommendations";
import { AppContext } from '../Store/AppContext'
import { getUserrole } from '../Services/StudyDashBoardServices.js';
import AccessDenied from '../Components/AccessDenied/AccessDenied';
import { authContext } from '../adalConfig';
import Roles from '../Utils/Roles.json'
const ContentWrapper = styled(Container)`
   {
    &&&& {
      margin: 85px 0 0 0;
      padding-top: 10px;
      width: 100%;
      padding:0 0 0 115px !important;
    }
  }
`

const SRWrapper = styled.div`
  padding: 50px;
`;

function DTS(props){
   const {appState,appDispatch} = useContext(AppContext)
   const [userroleflag,setUserroleflag] =useState(false)
   const [showSDL,setShowSDL] = useState(false)
   const [ShowAccessLayout,setShowAccessLayout] =useState(false)
   const [role,setRole]=useState('')
   const urlStudyCode = props.match.params.studyCode;
   const dtsdomainid = props.match.params.dtsdomain;


   useEffect(()=>{
   
  if(appState.unique_name){
    appDispatch({type:'ACTIVEPAGE',payload:'DTS'})
          if(userroleflag==false){
            const userInfo=authContext.getCachedUser();
               getUserrole(urlStudyCode,userInfo.userName.split('@')[0]).then((res)=>{
                       if(res.data.status==="SUCCESS"&&res.data.message==="The data is retrieved successfully"){
                         appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
                           setRole(res.data.result.user_roles[0].user_role)
                          if(res.data.result.user_roles[0].user_role==Roles.RoleOptions[0].value||res.data.result.user_roles[0].user_role==Roles.RoleOptions[0].Key || res.data.result.user_roles[0].user_role==Roles.RoleOptions[1].value){
                           setUserroleflag(true)
                           setShowSDL(true)
                           setShowAccessLayout(false) 
                          }else{
                              setShowAccessLayout(true)
                          }
                       }else if(res.data.status==="FAILURE"&&res.data.message==="The data was not able to be accessed"){
                           setShowAccessLayout(true)
                           appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
                       }
                   
                })
        }
  }
  
    
  },[urlStudyCode,userroleflag,appState.unique_name])
    return (
    <ContentWrapper>
        <LeftSidebar role={role}/>
        <SRWrapper>
         {
            ShowAccessLayout?<>
             <AccessDenied/></>:null
         }
         {
            showSDL?<Recommendations role={role} id={dtsdomainid} studyCode={urlStudyCode} />:null
         }   
        </SRWrapper>
    </ContentWrapper>
  );
}
export default DTS;