import React, { useState, useEffect, useLayoutEffect ,useContext} from 'react';
import styled from "styled-components";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
import { Container ,Grid} from "semantic-ui-react";
import { StudyRecomm } from "../PageComponents/StudyRecommendationPage/StudyRecomm";
import {StudyRecommMain} from "../PageComponents/StudyRecommendationPage/StudyRecommMain";
import {getStudyRecommendation} from '../Services/StudyRecommendationServices';
import BlockUi from 'react-block-ui';
import { TopBorderedGrid } from "../Components/Grids/Grids";
import { AppContext } from '../Store/AppContext'
import {fetchCartLabel,getStudyDetails,getUserrole} from "../Services/StudyDashBoardServices";
import AccessDenied from '../Components/AccessDenied/AccessDenied';
import { authContext } from '../adalConfig';
import Roles from '../Utils/Roles.json';
import { getIsstudydetailsVisitsValid } from '../Utils/validationservice'
import messages from '../Utils/messages.json';
import { Redirect } from "react-router-dom"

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



const StyledBlocker =  styled(BlockUi)`{
  &&&& {
    .block-ui-overlay {
      background-color: #555;
    }
    .block-ui-container{
      position: absolute;
      z-index: 1;
      right: -22px;
      bottom: 0;
      left: 0;
      height: 100%;
      min-height: 50em;
      cursor: wait;
      overflow: hidden;
    }
    .block-ui-message-container {
      top:35%;
    }
  }
}`;

const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
    text-align:center;
`;


export default function StudyRecommendation(props) {
  const urlStudyCode = props.match.params.studyCode;
   var data = [];
   var prefered_study_data=[]
   const {appState,appDispatch} = useContext(AppContext)
     var studyCodeData = { "study_code": urlStudyCode };
     const [SSPreferedData,setSSPreferedData]= useState([])
     const [SRData,setSRData]  = useState([])
     const [metaStudyArray, setMetaStudyArray] = useState([]);
     const [errmsg,setErrmsg]=useState('')
     const [showerrmsg,setShowerrmsg]=useState(false)
    const [userroleflag,setUserroleflag] =useState(false)
    const [showSDL,setShowSDL] = useState(false)
    const [ShowAccessLayout,setShowAccessLayout] =useState(false)
    const [role,setRole]=useState('')
     console.log("global metastudy",metaStudyArray)
     console.log("global srdata",SRData)
      useEffect(() => {
      if(appState.unique_name){
        appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
        appDispatch({type:'ACTIVEPAGE',payload:'SR'})
      
        if(userroleflag==false){
          const userInfo=authContext.getCachedUser();
               getUserrole(urlStudyCode,userInfo.userName.split('@')[0]).then((res)=>{
                       if(res.data.status==="SUCCESS"&&res.data.message==="The data is retrieved successfully"){
                           console.log("userrole",res.data.result.user_roles[0].user_role)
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
                       }
                   
                })
        }else if(userroleflag==true){
             
        getStudyRecommendation(studyCodeData)
            .then(res => {
               // console.log("res",res)
                if(res.data.status=="SUCCESS" && res.data.message=="Recommendations generated successfully"){
                  //debugger
                  if(appState.cart_label_id.length<=0){
                  getStudyDetails(urlStudyCode).then((response)=>{
                        if(response.data.status=="SUCCESS"){
                          appDispatch({type:'LOAD_CRF',payload:response.data.result})
                          appDispatch({type:'CRF_COUNT',payload:response.data.result.cart_count_details})
                          console.log("LOAD_CRF",response.data.result)
                          if(typeof response.data.result !== 'undefined' && typeof response.data.result.visit_details !== 'undefined' && typeof response.data.result.study_details !== 'undefined' &&  response.data.result.study_details.length>0 && !getIsstudydetailsVisitsValid(response.data.result.visit_details,response.data.result.study_details[0]) ){
                          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
                          window.open('#/dashboard/'+urlStudyCode,'_self');
                         }else{
                         fetchCartLabel(urlStudyCode).then((res)=>{
                            let cartlabelid=res.data.cart_count_details.filter((cd)=>{
                               return cd.label_status=="Shopping"
                             })
                            appDispatch({type:'CART_LABEL',payload:res.data.cart_count_details})
                          if(cartlabelid.length){

                             appDispatch({type:'LABEL_ID',payload:cartlabelid[0].label_id})
                             appDispatch({type:'LABEL_NAME',payload:cartlabelid[0].label_name})
                          }else{
                              appDispatch({type:'LABEL_ID',payload:''}) 
                               appDispatch({type:'LABEL_NAME',payload:''})
                           }  
                         })
                       }
                       }
                  })
                        
                  }else if(!appState.isStudyDetailsVisitValid){
                  appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
                  window.open('#/dashboard/'+urlStudyCode,'_self');
                  }
                 
                    let metaValue = res.data.preferred_studies_meta;
                    setMetaStudyArray(metaValue);
               prefered_study_data=res.data.result.preferred_study
                  setSSPreferedData(prefered_study_data)
                data = res.data.result.recommended_study;
                if(prefered_study_data.length){
                  function comparer(otherArray){
                  return function(current){
                      return otherArray.filter(function(other){
                           return other.id === current.id
                  }).length == 0;
                  }
                 }
                 console.log("dta",data,prefered_study_data)
                   //var onlyInA = data.filter(comparer(prefered_study_data));
                   var onlyInA = data.map((dt)=>{
                     if(prefered_study_data && prefered_study_data.length>0){
                       let fitervalue=prefered_study_data.filter(psd=>psd.id===dt.id)
                     if(fitervalue.length){
                       dt["is_selected"]=true
                     }else{
                       dt["is_selected"]=false
                     }
                     }else{
                       dt["is_selected"]=false
                     }
                    
                     return dt
                   })
                   setSRData(onlyInA)
                }else{
                    setSRData(data)
                }
                }
                else{
                  setErrmsg(res.data.message)
                  setShowerrmsg(true)
                }     
            })
            .catch(err => {
                console.log("err: ", err);
            });
        }
      
      }
    
    }, [userroleflag,appState.unique_name]);
  return (
    <ContentWrapper>
      <LeftSidebar role={role} />
      <SRWrapper>
        {
            ShowAccessLayout?<>
       
            <AccessDenied role={role}/></>:null
        }

        {
          SRData.length>0?<StudyRecommMain role={role} studyCodeData={studyCodeData} SRData={SRData} metaStudy={metaStudyArray} SSPreferedData={SSPreferedData} />:null
          
            
       
        }
        {
          showerrmsg==true ? 
          <TopBorderedGrid
            container
            columns={16}
            style={{ marginTop: "100px"}}
          >
            <div style={{height:'50px',overflow:'hidden',padding: '1px',width:'100%',overflowWrap:'break-word'}}>
            <Grid.Row style={{paddingLeft:'14px',paddingBottom:'25px'}}>
            <Grid.Column >
                <ErrorMsg>{errmsg}</ErrorMsg>
              </Grid.Column>
            </Grid.Row>
            </div>
            </TopBorderedGrid>:null
        }
    
     
      </SRWrapper>
      </ContentWrapper>
  );
}
