import React, { useState, useEffect, useContext } from "react";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
import { Recommendations } from "../PageComponents/EditChecks/Recommendations";
import { Container, Button, Icon, Grid } from "semantic-ui-react";
import styled from "styled-components";
import { AppContext } from "../Store/AppContext";
import { TopBorderedGrid } from "../Components/Grids/Grids";
import StyledIcon from "../Components/Icons/StyledIcon";
import PostDescription from "../Store/demographics.json";
import { SubHeadings } from "../Components/Typography/Typography";
import { Link } from 'react-router-dom';
import ReactHtmlParser from 'react-html-parser'
import { retiveVisitDetails, getcommentAndCartCount, retiveCartDetails } from '../Services/ECSServices';
import { getUserrole } from "../Services/StudyDashBoardServices";
import AccessDenied from '../Components/AccessDenied/AccessDenied';
import { authContext } from '../adalConfig';
import Roles from '../Utils/Roles.json';
import { getStudyDetails } from "../Services/StudyDashBoardServices";
import ic_chat_bubble_outline_24 from "../Assets/img/ic_chat_bubble_outline_24.svg";
import ic_shopping_cart_24 from '../Assets/img/ic_shopping_cart_24.svg';
import { getIsstudydetailsVisitsValid } from '../Utils/validationservice';
import messages from '../Utils/messages.json';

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

function ECS(props) {
  const urlStudyCode = props.match.params.studyCode;
  const urlCartId = props.match.params.cartid;
  const urlParentStudyCode = props.match.params.parentStudy;
  const { appState, appDispatch } = useContext(AppContext);
  const [showDescription, setShowDescription] = useState(false);
  const [studyDetailsVisibility, toggleVisibility] = useState(false);
  const [showDesc, setShowDesc] = useState(true);
  const [description, handleDescription] = useState([]);
  const [commentcount, setCommentCount] = useState(0);
  const [cartcount, setCartCount] = useState(0);
  const [userroleflag, setUserroleflag] = useState(false)
  const [showerrmsg, setShowerrmsg] = useState(false)
  const [showSDL, setShowSDL] = useState(false)
  const [ShowAccessLayout, setShowAccessLayout] = useState(false)
  const [role, setRole] = useState('')
  const [errmsg, setErrmsg] = useState('')
  
  

  useEffect(() => {
    console.log(appState);
    if (appState.unique_name) {
      let studycode = urlStudyCode;
      appDispatch({ type: 'STUDY_CODE', payload: studycode });
      appDispatch({ type: 'ACTIVEPAGE', payload: 'ECS' })
      

      if (userroleflag === false) {
        const userInfo = authContext.getCachedUser();
        getUserrole(urlStudyCode , userInfo.userName.split('@')[0]).then((res) => {
          if (res.data.status === "SUCCESS" && res.data.message === "The data is retrieved successfully") {
            console.log("userrole", res.data.result.user_roles[0].user_role)
            setRole(res.data.result.user_roles[0].user_role)
            let userRole=res.data.result.user_roles[0].user_role
            if (res.data.result.user_roles[0].user_role == Roles.RoleOptions[0].value || res.data.result.user_roles[0].user_role == Roles.RoleOptions[0].Key || res.data.result.user_roles[0].user_role == Roles.RoleOptions[1].value) {
            if (appState.crf.length <= 0) {
                getStudyDetails(studycode).then((res) => {
                  if (res.data.status == "SUCCESS") {
                    appDispatch({ type: 'LOAD_CRF', payload: res.data.result })
                    appDispatch({ type: 'CRF_COUNT', payload: res.data.result.cart_count_details })
                    if( userRole===Roles.RoleOptions[0].value && typeof res.data.result !== 'undefined' && typeof res.data.result.visit_details !== 'undefined' && typeof res.data.result.study_details !== 'undefined' &&  res.data.result.study_details.length>0 && !getIsstudydetailsVisitsValid(res.data.result.visit_details,res.data.result.study_details[0]) ){
                      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
                      window.open('#/dashboard/'+studycode,'_self');
                    }
                  } 
                }).then( ()=>{
                    setUserroleflag(true)
                    setShowSDL(true)
                    setShowAccessLayout(false)
                })
              } else {
               if(!appState.isStudyDetailsVisitValid){
                      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
                      window.open('#/dashboard/'+studycode,'_self');
                }
                setUserroleflag(true)
                setShowSDL(true)
                setShowAccessLayout(false)
              }

            } else {
              setShowAccessLayout(true)
            }
          } else if (res.data.status === "FAILURE" && res.data.message === "The data was not able to be accessed") {
            setShowAccessLayout(true)
          }

        })
      } else if (userroleflag === true) {

      }

    }
  }, [appState.unique_name])



  


  const viewFullscreen = () => {
    let studycode = urlStudyCode;
    let cartId = urlCartId;
    let oid = 'oid';
    let parentstudycode = "parentstudycode";
    window.open('#/viewpopup/' + studycode + '/' + cartId + '/' + oid + '/' + parentstudycode, '_blank');
  }

  const viewDescription = () => {
    if(!showDescription){
      let studycode = urlStudyCode;
      const data = {
        "study_code": studycode,
        "doc_types": ["assessment_details"]
  
      }
      retiveVisitDetails(data).then(res => {
        var return_value_one, return_value_two = '';
        if (res.data.result.assessment_details) {
          res.data.result.assessment_details.map(item => {
            item.map_protocol_sections.map(i => { return_value_two = i.ischecked })
          });
        }
  
        if (res.data.result && res.data.result.assessment_description && res.data.result.assessment_description[0].mapProtocolData.length > 0) {
          let descData = res.data.result.assessment_description[0].mapProtocolData.map(desc => {
            return return_value_one = {
              crfTitle: desc.title,
              crfDesc: desc.description,
              isChecked: return_value_two
            }
          });
  
          handleDescription(descData);
          setShowDescription(!showDescription);
        }
      })
    }else{
      setShowDescription(!showDescription);
    }
  }

  const CommentIcon = styled(Icon)`
    color: #0e6ee0;
    margin-bottom: 7px !important;
    font-size:18px !important;
    cursor: pointer;
    position:relative
  `;

  const AngleWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
  `;

  const StyledInfo = styled(Icon)`
  &&&&
  {
    border: 1px solid #BCE0FD;
    color: #0460A9;
    margin-top: -20px;
    padding: 0% 5%;
  }
  cursor: pointer;
  `;

  const StyledDiv = styled.div`
    
  `;
  const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
    text-align:center;
`;
const Styledh4 = styled.h4`
font-family : "Segoe UI Semibold";
`
const Styledh3 = styled.h3`
font-family : "Segoe UI Semibold";
`
  const ecs = () => {
    setShowDesc(!showDesc);
  }

  return (
    <ContentWrapper>
      <LeftSidebar role={role} />
      {showSDL &&
        <SRWrapper>
          {
            ShowAccessLayout ? <>

              <AccessDenied role={role} /></> :
              <React.Fragment>
                <div style={showDesc === true ? { 'padding': "0px" } : { width: "50%", padding: "-1px -26%" }}>
                  <Styledh4>{typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : ''}</Styledh4>
                  <div style={{ display: "flex" }}>
                    <Styledh3>{typeof appState.ecs_data != 'undefined' ? appState.ecs_data.DraftFormName : ''} - {typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : ''}</Styledh3>
                    {/* <CommentIcon name="comment outline"> */}

                    <div style={{
                      'display': 'flex', 'alignItems': 'center', 'marginBottom': '9px', 'marginLeft': '10px'
                    }}>
                      <div style={{ 'position': 'relative', 'margin': "0 3px", }}><img src={ic_chat_bubble_outline_24} width="80%"  />
                        <sup style={{ 'fontSize': '10px', 'top': '-6px', 'left': '17px', 'position': 'absolute', 'color': '#0e6ee0' }}>{appState.ecsPageCmtCount.page_cmt_count}</sup></div>

                      <div style={{ 'position': 'relative', 'margin': "0 3px", }}>
                        <img src={ic_shopping_cart_24} width="80%" />
                        <sup style={{ 'fontSize': '10px', 'top': '-6px', 'left': '17px', 'position': 'absolute', 'color': '#0e6ee0' }}>{appState.ecsPageCmtCount.page_cart_count}</sup></div>

                      <div style={{ 'margin': "0 3px", }}><CommentIcon name="clipboard outline" onClick={viewFullscreen}>
                        <Link to="" style={{ marginTop: "-20px", padding: "0% 0.5%" }}> </Link>
                      </CommentIcon></div>
                      <div style={{ 'margin': "0 3px", }}>
                        <CommentIcon name="info circle" onClick={viewDescription}></CommentIcon>
                      </div>
                      <div  id = "selectedChecks"></div>
                    </div>


                  </div>
                </div>
                {showDescription ?
                  <StyledDiv>
                    <TopBorderedGrid
                      columns={16}
                    >

                      <div style={{ height: !studyDetailsVisibility ? '300px' : 'auto', overflow: !studyDetailsVisibility ? 'hidden' : '', padding: '1px', width: '100%', overflowWrap: 'break-word' }}>
                        {description && description.length > 0 && description.map((details, index) => (
                          <>
                            <Grid.Row style={{ paddingLeft: '14px', paddingBottom: '25px' }} key={index + 100}>{ReactHtmlParser(details.crfTitle)}</Grid.Row>
                            <Grid.Row style={{ paddingLeft: '14px', paddingBottom: '25px', overflowX: 'auto' }} key={index + 200}>{ReactHtmlParser(details.crfDesc)}</Grid.Row>
                          </>
                        ))}
                      </div>
                      {!studyDetailsVisibility && (
                        <Grid.Row>
                          <Grid.Column width={16}>
                            <AngleWrapper
                              onClick={() => {
                                toggleVisibility(!studyDetailsVisibility);
                              }}
                            >
                              <StyledIcon
                                name="angle double down"
                                data-cy="angledoubledown"
                              />
                            </AngleWrapper>
                          </Grid.Column>
                        </Grid.Row>
                      )}
                      {studyDetailsVisibility && (
                        <>
                          <Grid.Row>
                            <Grid.Column width={16}>

                              <AngleWrapper onClick={() => toggleVisibility(false)}>
                                <StyledIcon name="angle double up" />
                              </AngleWrapper>
                            </Grid.Column>
                          </Grid.Row>
                        </>
                      )}
                    </TopBorderedGrid>
                  </StyledDiv>
                  : null
                }
                { showSDL ? <Recommendations studyCode={urlStudyCode} parentStudy={urlParentStudyCode} ids={urlCartId}  ecs={ecs} role={role} />:null}
              </React.Fragment>
          }

          {/* <div style={width: {showDesc === true  ? "50%" : "max-content"}} > */}
          {
            showerrmsg == true ?
              <TopBorderedGrid
                container
                columns={16}
                style={{ marginTop: "100px" }}
              >
                <div style={{ height: '50px', overflow: 'hidden', padding: '1px', width: '100%', overflowWrap: 'break-word' }}>
                  <Grid.Row style={{ paddingLeft: '14px', paddingBottom: '25px' }}>
                    <Grid.Column >
                      <ErrorMsg>{errmsg}</ErrorMsg>
                    </Grid.Column>
                  </Grid.Row>
                </div>
              </TopBorderedGrid> : null
          }
        </SRWrapper>
      }
    </ContentWrapper>
  );
}

export default ECS;

