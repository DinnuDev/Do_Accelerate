import React, { useState,useContext,useEffect} from "react";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
import { Recommendations } from "../PageComponents/CRF/Recommendations";
import { Container, Button, Icon } from "semantic-ui-react";
import styled from "styled-components";
import CRFModal from "../PageComponents/CRF/CRFModal";
import CustomFormModal from "../PageComponents/CRF/CustomFormModal";
//import CustomFieldModal from "../PageComponents/CRF/CustomFieldModal";
//import AddVisitModal from "../PageComponents/CRF/AddVisitModal";
import BlockUi from "react-block-ui";
import "react-block-ui/style.css";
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

const H1 = styled.h1`
  width: 61.5px;
  height: 17.5px;
  font-family: Segoe UI Regular;
  font-size: 20px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.46;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
  margin: 0px -2% 1% 0px;
  padding: 0% 0% 0% 2%;
`;

export const UpdateButton = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
  }
`;
export const UpdateButton1 = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
  }
`;
const StyledBlocker = styled(BlockUi)`
   {
    &&&& {
      .block-ui-overlay {
        background-color: #555;
      }
      .block-ui-container {
        position: absolute;
        z-index: 1;
        right: -22px;
        bottom: 0;
        left: 0;
        height: 100%;
        min-height: 2em;
        cursor: wait;
        overflow: hidden;
      }
      .block-ui-message-container {
        top: 10%;
      }
    }
  }
`;

function CRF(props) {
  const {appState,appDispatch} = useContext(AppContext)
  const [openCRFModal, toggleCRFModal] = useState(false);
  const [userroleflag,setUserroleflag] =useState(false)
  const [showSDL,setShowSDL] = useState(false)
  const [ShowAccessLayout,setShowAccessLayout] =useState(false)
  const [role,setRole]=useState('')
  const urlStudyCode = props.match.params.studyCode;
  const urlCrfId = props.match.params.crfId;
  useEffect(()=>{
   
  if(appState.unique_name){
    appDispatch({type:'ACTIVEPAGE',payload:'CRF'})
          if(userroleflag==false){
          //   debugger
          //   console.log("appState.unique_name",appState.unique_name)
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
                              appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
                          }
                       }else if(res.data.status==="FAILURE"&&res.data.message==="The data was not able to be accessed"){
                           setShowAccessLayout(true)
                           appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
                       }
                   
                })
        }
  }
  
    
  },[urlStudyCode,userroleflag,appState.unique_name])

  const closeCRFModal = () => {
    toggleCRFModal(false);
  };

  //   const [openCustomModal, toggleCustomModal] = useState(false);

  //   const closeCustomModal = () => {
  //     toggleCustomModal(false);
  //   };

  const [openFieldModal, toggleFieldModal] = useState(false);

  const closeFieldModal = () => {
    toggleFieldModal(false);
  };

  const [openVisitModal, toggleVisitModal] = useState(false);

  const closeVisitModal = () => {
    toggleVisitModal(false);
  };

  return (
    <ContentWrapper>
      <StyledBlocker tag="div" blocking={appState.loading}>
        <LeftSidebar role={role}/>
        <SRWrapper>
            {/* <H1>DEMOGRAPHICS</H1> */}
              {
            ShowAccessLayout?<>
       
             <AccessDenied/></>:null
         }
          {
            showSDL?<Recommendations role={role} id={urlCrfId} studyCode={urlStudyCode} />:null

          }
            
           
        </SRWrapper>
      </StyledBlocker>
    </ContentWrapper>
  );
}

export default CRF;
