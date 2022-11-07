import React,{useContext} from 'react';
import styled from 'styled-components';
import { Modal, Button, Icon, Grid } from 'semantic-ui-react';
import { Link } from "react-router-dom";
//import { StudyDashbaordContext } from '../../../Store/StudyDashboardContext';
import { AppContext } from "../../../Store/AppContext";
import { getStudyDetails } from "../../../Services/StudyDashBoardServices";



const ProceedModal  = styled(Modal)`
    &&&&{
        border: 1px solid ;
        width: 60%;
        height: 70%;
        background: white;
    }
`;

const RowOne = styled.div`
    display: flex;
    justify-content: space-between;
`;

const ModalHeading = styled.h4`
    font-weight: 900;
    padding: 20px 0 10px 20px;
`;
const CloseButton = styled(Icon)`
   &&&&{
       position: relative;
       top: 20px;
   }
`;
const UpdateButton = styled(Button)`
  &&&&{
    background: #0460a9;
    color: white;
    border-radius: 0;
  }
`;
const Warn = styled.div`
   color: "#794b02"
`;

{/* Proceed to Dasboard Page Modal*/}
export default function Proceeding(props) {
   // const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
    const { appState, appDispatch } = useContext(AppContext);
    let code = props.renderCode;
    let url = "/dashboard/" + code;
    let fileName = props.renderfile;
    let warningMessage = props.warningMessage;
    let warn = '';
    if(warningMessage.uploadStatus) {
        warn = <Grid.Row style={{marginLeft:'5%',marginRight:'5%',marginBottom:'7%', display: "flex", justifyContent: "center"}}>
        <Warn> 
{warningMessage.warning}
        </Warn>
   </Grid.Row>;
    }
  const assessments = (data,input) => {
    return data.filter(ele => ele.assessment_type === input);
    }
//    const formContextObject = (data) => {
  
//         if(Object.keys(data).length > 0) {
//             return {
//                 visitsData:data.visit_details.sort((a,b)=>{ 
//                     if(a["ordinal"] && b["ordinal"]) {
//                        return a["ordinal"] - b["ordinal"]
//                     }
//                 }).map((vd)=>{
                    
//                     if(!vd.hasOwnProperty('epoch')){
//                         vd["epoch"]=""
//                     }
//                     if(!vd.hasOwnProperty('visitName')){
//                         vd["visitName"]=""
//                     }
//                     if(!vd.hasOwnProperty('visitNumber')){
//                         vd["visitNumber"]=""
//                     }
//                     if(!vd.hasOwnProperty('day')){
//                         vd["day"]=""
//                     }
//                     if(!vd.hasOwnProperty('folderName')){
//                         vd["folderName"]=""
//                     }
//                     if(!vd.hasOwnProperty('folderOID')){
//                         vd["folderOID"]=""
//                     }
//                     if(!vd.hasOwnProperty('folderLevelDynamic')){
//                         vd["folderLevelDynamic"]=""
//                     }
//                     return {
//                         ...vd
//                     }
//                 }),
//                 assesments:{
//                     crf:assessments(data.assessment_details,"CRF"),
//                     non_crf:assessments(data.assessment_details,"NCRF"),
//                     idontknow:assessments(data.assessment_details,"IDK")
//                 },
//                 accessData:data.assessment_description[0].mapProtocolData,
//                 assessmentSchedule:data.assessment_schedule,
//                 studyDetails:{ 
//                     project_code:data.study_details[0].project_code,
//                     study_indication:data.study_details[0].study_indication,
//                     study_code:data.study_details[0].study_code,
//                     study_phase:data.study_details[0].study_phase,
//                     title:data.study_details[0].title,
//                     protocol_version:data.study_details[0].protocol_version,
//                     planned_fpfv:data.study_details[0].planned_fpfv,
//                     pediatric_study:data.study_details[0].pediatric_study,
//                     interventional_study:data.study_details[0].interventional_study,
//                     healthy_volunteer:data.study_details[0].healthy_volunteer,
//                     //protocolTitle:StudyDashBoardJSON.protocolTitle,
//                     last_upload:data.study_details[0].last_upload,
//                     created_on:data.study_details[0].created_on,
//                     id:data.study_details[0].id,
//                     _rid:data.study_details[0]._rid,
//                     _self:data.study_details[0]._self,
//                     _etag:data.study_details[0]._etag,
//                     _attachments:data.study_details[0]._attachments,
//                     _ts:data.study_details[0]._ts,
//             },
//                 label_list:data.label_list,
//                 noncrf_label_list:data.noncrf_label_list,
//                 // users:StudyDashBoardJSON.results.users_listings,
//                 isStudyDetailsValid: dashBoardState.formatedData.isStudyDetailsValid,
//                 isVisitSectionValid : dashBoardState.formatedData.isVisitSectionValid,
//                 isAssessmentValid:dashBoardState.formatedData.isAssessmentValid,
//                 isCRFSectionValid:dashBoardState.formatedData.isCRFSectionValid
//             }
//         }
//     }
    const  refereshState = () =>{
        props.onClose()
            //  getStudyDetails(appState.studyCode)
            //     .then((res)=> {
            //         const formatedData = formContextObject(res.data.result)
            //         dashBoardDispatch({type:'FORMATED',payload:formatedData})
            //         dashBoardDispatch({type:'FETCH_SUCCESS',payload:res.data.result})
            //         appDispatch({type:'LOAD_CRF',payload:res.data.result})
            //         appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details});
            //         dashBoardDispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles})
            //         dashBoardDispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles});
            //         props.onClose()
            //     }).catch(err=>{console.log(err);
            //         props.onClose()
            //         //dispatch({type:'FETCHING',payload:false})
            //     })
    }
    return(
        <div style={{display: "grid", justifyContent: "center"}}>
           <Grid.Row style={{width: "100%", marginBottom: "7%", display: "flex", justifyContent: "center"}}>
                    <Icon
                        size="large"
                        circular
                        inverted
                        color="green"
                        name="check"
                    ></Icon>
           </Grid.Row>
           <Grid.Row style={{width: "100%", marginBottom: "7%", display: "flex", justifyContent: "center",fontWeight:'bold'}}>
                <h2>Protocol successfully uploaded!</h2>
           </Grid.Row>
           <Grid.Row style={{width: "100%", marginBottom: "7%", display: "flex", justifyContent: "center"}}>
                {code} has been created successfully.
           </Grid.Row>
           <Grid.Row style={{width: "100%", marginBottom: "7%", display: "flex", justifyContent: "center"}}>
           {
               props.isEdit?<UpdateButton  size='large'  onClick={refereshState}>Proceed to Dashboard</UpdateButton>:
                <Link to={url}>
                    <UpdateButton  size='large'>Proceed to Dashboard</UpdateButton>
                </Link>
           }
               
           </Grid.Row>
           {warn}
        </div>
    )
}