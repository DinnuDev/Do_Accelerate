import React ,{useState,useReducer,useEffect,useRef,useContext}from 'react'
import StudyDashbaord from './StudyDashbaord'
import { StudyDashbaordContext } from '../Store/StudyDashboardContext';
import StudyDashBoardJSON from '../Store/StudyDetails.json';
import { getStudyDetails,getUsersData,getUserrole,updateUserRole,getVersionUpdates } from '../Services/StudyDashBoardServices.js';
import { AppContext } from '../Store/AppContext';
import {getMembers} from "../Services/graphapiService";
import envVariable from '../appSettings.json';
import Environment from "../config";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
import AccessDenied from '../Components/AccessDenied/AccessDenied';
import Roles from '../Utils/Roles.json';
import { Container } from 'semantic-ui-react';
import styled from 'styled-components'
import _ from 'lodash'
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
const getIsStudyDetailsValid =(study_details) => {
    if((study_details.project_code === undefined || study_details.project_code === '') ||(study_details.study_indication === undefined || study_details.study_indication === '' )
    ||(study_details.study_code === undefined || study_details.study_code === '') || (study_details.study_phase === undefined || study_details.study_phase === '') || (study_details.protocol_version === undefined || study_details.protocol_version === ''  )
    || (study_details.pediatric_study === undefined || study_details.pediatric_study === '') ||
    (study_details.interventional_study === undefined || study_details.interventional_study === '') || (study_details.healthy_volunteer === undefined || study_details.healthy_volunteer === '') || (study_details.planned_fpfv === undefined || study_details.planned_fpfv === '')) 
    {
        return "red";
    } 
    else if((study_details.title === undefined || study_details.title === '')) {
        return "amber";
    } 
    else {
        return "green";
    }
}
const getIsVisitsValid =(visit_details) => {
    let emptyFolderName = visit_details.find(el=>el.folderName === '');
    let emptyFolderOID = visit_details.find(el=>el.folderOID === '');
    let foldernamesarray= visit_details.map(vd=>vd.folderName)
    let folderoidarray=visit_details.filter(vd=>{
    if(vd.folderOID.toString().length){
         return vd.folderOID.toString();
    }
    }).map(vd=>vd.folderOID)
    let isfoldernameduplicate=_.uniq(foldernamesarray).length !== foldernamesarray.length
    let isfolderoidduplicate=_.uniq(folderoidarray).length !== folderoidarray.length
    if(emptyFolderName || isfoldernameduplicate || isfolderoidduplicate) {
        return "red";
    } else if(emptyFolderOID){
        return "amber";
    } else {
        return "green";
    }
}
const getIsASValid = (data,crf,visits) => {
    const crfAssessments = crf.filter(el => el.assessment_type === 'CRF');
    let doesAssessmentMappingExist = true;
    let doesVisitMappingExisit = true;
    let visitIds =visits.map(visit => (visit.id));
    let results = crfAssessments.map(crf => {
        let visits = data.filter(ele=>ele.assessment_id ===crf.id );
        return{
                res:visitIds.map(id=>{
                let filteredVisits = visits.find(ele=>ele.visit_id === id);
                if(filteredVisits) {
                    return filteredVisits.is_checked
                } else {
                    return false
                }
            })
        }
    });
    let visitMappings = visitIds.map(visitID => {
        let assesments = data.filter(ele=>ele.visit_id ===visitID );
        return{
                res1:crfAssessments.map(crf=>{
                let filteredAssessments = assesments.find(ele=>ele.assessment_id === crf.id);
                if(filteredAssessments) {
                    return filteredAssessments.is_checked
                } else {
                    return false
                }
            })
        }
    });
    for (let index = 0; index < results.length; index++) {
        if(!results[index].res.includes(true)) {
            doesAssessmentMappingExist = false;
            break;
        }
    }
    for (let index = 0; index < visitMappings.length; index++) {
        if(!visitMappings[index].res1.includes(true)) {
            doesVisitMappingExisit = false;
            break;
        } 
    }
    if(doesAssessmentMappingExist && doesVisitMappingExisit) {
        return "green"
    } else {
        return "amber"
    }
}
const assessments = (data,input) => {
    return data.filter(ele => ele.assessment_type === input);
}

const getIsCRFSectionValid = (data) => {
    let IDK = [];
    IDK = assessments(data,"IDK");
     let CRF =[];
    CRF = assessments(data,"CRF").map(ss => {
        return ss.name
    })
    let NCRF =[];
    NCRF = assessments(data,"NCRF").map(ss => {
        return ss.name
    })
    let IDKN =[];
    IDKN = assessments(data,"IDK").map(ss => {
        return ss.name
    })
    let namesarray = [...CRF,...NCRF,...IDKN]
    console.log("names-array",namesarray)
    console.log("arrr",!namesarray.every((e,i,a) => a.indexOf(e)=== i))
    // if(!namesarray.every((e,i,a) => a.indexOf(e)=== i)){
    //     return "red";
    // }
      if(IDK.length > 0) {
        return "amber";
    } else {
        return "green";
    }
}
const initialState = {
    fetchedData:{},
    formatedData:{},
    loading:false,
    users_roles: [],
    users: [],
    role:'',
    showmodel:{
        status:false,
        message:[]
    },
    showvisitmodal:{
        status:false,
        message:[]
    }
  };
const reducer = (state=initialState,action) => {
    const {formatedData} = state;
    switch(action.type) {
        case "STUDYDETAILS" :
            formatedData.studyDetails = {...action.payload}
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "ADDVISIT":
            formatedData.visitsData = [...action.payload]
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "ASSESSMENTSCHEDULE":
            break;
        case "ASSESSMENTEDIT":
            console.log('Edit from assessment',action.payload);
            break;
        case "STUDYDETAILSVALIDATION":
            formatedData.isStudyDetailsValid = action.payload;
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "EDITVISITS":
            formatedData.visitsData = [...action.payload]
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "DELETEVISITS":
            formatedData.visitsData = [...action.payload]
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "VISITASSESSMENTS":
            formatedData.assessmentSchedule =[...action.payload]
            state["formatedData"] = {...formatedData}
            return {
                ...state
            }
        case "ISASSESSMENTVALID":
            formatedData.isAssessmentValid = action.payload
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "ISVISITSVALID":
            formatedData.isVisitSectionValid = action.payload
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        case "ISCRFSECTIONVALID" : {
            formatedData.isCRFSectionValid = action.payload
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        }
        case "FETCH_SUCCESS":
            return {
                ...state,
                fetchedData:{...action.payload}
            }
        case "FORMATED":
                return {
                    ...state,
                    formatedData:{...action.payload}
                }
        case "FETCHING":{
            return {
                ...state,
                loading:action.payload
            }
        }
        case "ROLE":{
            return {
                ...state,
                role:action.payload
            }
        }
        case "ASSESMENTFUNCTION": {
            formatedData.assesments = {...action.payload}
            state["formatedData"] = {...formatedData}
            return {
                ...state,
            }
        }
        case "SHOWMODAL":{
   
            state.showmodel={
                status:action.payload.status,
                message:[...action.payload.message]
            }
            console.log("state",state)
            return {
                ...state,
            }
        }
        case "SHOWVISITMODAL":{

            state.showvisitmodal={
                status:action.payload.status,
                message:[...action.payload.message]
            }
            console.log("visitmodal",state)
            return {
                ...state,
            }
        }
        case "TOGGLESIDEBAR" : {
            return {
                ...state,
                sidebar:action.payload
            }
        }
        case "ISCRFEDIT" : {
            return {
                ...state,
                isCRFEdit:action.payload
            }
        }
        case "MEMBERS_DATA" : {
            let duplicateData = [...state.users,...action.payload]
            let finalDuplicateData = RemoveDuplicates(duplicateData, 'user_521')
            return {
                ...state,
                users: finalDuplicateData 
            }
        }
        case "USERS_ROLE_DATA" : {
            return {
                ...state,
                users_roles: action.payload
            }
        }
        case "USER_ADD" : {
            return {
                ...state,
                users_roles: [...action.payload]
               // users_roles: action.payload
            }
        }
        case "USER_DELETE" : {
            return {
                ...state,
                users_roles: action.payload
            }
        }
        
        default:
            return state;
    }
  }
    const RemoveDuplicates = (array, key) => {
    return array.reduce((arr, item) => {
      const removed = arr.filter(i => i[key] !== item[key]);
      return [...removed, item];
    }, []);
  };
function StudyDashBoardContextWrapper(props) {
    const [apiData,handleApiData] = useState({});
    const [userroleflag,setUserroleflag] =useState(false)
    const [showSDL,setShowSDL] = useState(false)
    const [ShowAccessLayout,setShowAccessLayout] =useState(false)
    const [state, dispatch] = useReducer(reducer, initialState )
    const { appState,appDispatch } = useContext(AppContext)
    const studyCode = useRef(null);
    studyCode.current = props.match.params.studyCode;
    const env=envVariable[Environment.Env];
    const [role,setRole]=useState('')
    useEffect(() => {
               if(appState.unique_name){

               
               appDispatch({type:'ACTIVEPAGE',payload:'Dashboard'})
                if(userroleflag==false){
                   getUserrole(studyCode.current,appState.unique_name).then((res)=>{
                       if(res.data.status==="SUCCESS"&&res.data.message==="The data is retrieved successfully"){
                           console.log("userrole",res.data.result.user_roles[0].user_role)
                           setRole(res.data.result.user_roles[0].user_role)
                           dispatch({type:'ROLE',payload:res.data.result.user_roles[0].user_role})
                          if(res.data.result.user_roles[0].user_role==Roles.RoleOptions[0].value||res.data.result.user_roles[0].user_role==Roles.RoleOptions[0].Key || res.data.result.user_roles[0].user_role==Roles.RoleOptions[1].value){
                           setUserroleflag(true)
                           setShowSDL(true)
                           setShowAccessLayout(false)
                          }else{
                              setShowAccessLayout(true)
                              appDispatch({type:'STUDY_CODE',payload:studyCode.current})
                          }
                       }else if(res.data.status==="FAILURE"&&res.data.message==="The data was not able to be accessed"){
                           setShowAccessLayout(true)
                           appDispatch({type:'STUDY_CODE',payload:studyCode.current})
                       }
                   
                })
                 }else if(userroleflag==true){
                   dispatch({type:'FETCHING',payload:true})
                getStudyDetails(studyCode.current)
                .then((res)=> {
                    let url = document.location.href;
                    console.log("url",url);
                    let urlStudyCode = url.split("/")[5];
                    let studyCode = appState.studyCode ? appState.studyCode : urlStudyCode;
                    getVersionUpdates(props.match.params.studyCode).then((versionResponse) => {

                    console.log("version update response",versionResponse)
                    if(versionResponse.data.status.toLowerCase() === "success") {
                        console.log('version update updates',versionResponse.data.updates);
                        appDispatch({type:'versionUpdates',payload:versionResponse.data.updates})
                    } else {
                        appDispatch({type:'versionUpdates',payload:[]})
                    }
                   
                    let UserRoleobj=res.data.result.user_roles.filter(role=>role.user_521===appState.unique_name && (role.user_role===Roles.RoleOptions[0].value || role.user_role===Roles.RoleOptions[0].key ))
                     console.log("user role obj",UserRoleobj[0]);
                     if(UserRoleobj && UserRoleobj.length===1){
                     updateUserRole(UserRoleobj[0])
                     appDispatch({type:'userLastLoggedOn',payload:UserRoleobj[0].updated_on});
                     let userLoggedOn = UserRoleobj[0].updated_on;
                        console.log("user logged on", userLoggedOn);
                    if(userLoggedOn === "" && versionResponse.data.updates.length > 0) {
                      appDispatch({type:'triggerVUModal',payload:true});    
                      let versionData = versionResponse.data.updates;
                      versionData.map(item => {
                             item.ishighLight = true;
                         })
                        console.log("version data",versionData);
                        appDispatch({type:'versionUpdates',payload:versionData})

                    } else {
                        let versionData = versionResponse.data.updates;
                        if(versionData && versionData.length > 0) {
                        let updatesTimes = versionData.map(vd => vd.ts);
                        console.log("times from api",updatesTimes);
                        let userLoggedTS = "";
                        let date1 = userLoggedOn.split(" ");
                        let dateformat = date1[0].split("-");
                        let finalDate = dateformat[2]+"-"+dateformat[1]+"-"+dateformat[0]+" "+date1[2];
                        userLoggedTS = new Date(finalDate);
                        let userLoggedTime = userLoggedTS.getTime();
                        console.log("user logged date in parsed",userLoggedTS);
                        versionData.map(item => {
                            let itemTime = new Date(item.ts).getTime();
                            if(itemTime - userLoggedTime > 0) {
                                item.ishighLight = true;
                            } else {
                                item.ishighLight = false;
                            }
                         })
                        console.log("version data",versionData);
                        appDispatch({type:'versionUpdates',payload:versionData})
                        updatesTimes = updatesTimes.map(ut => new Date(ut).getTime());
                        console.log("after time conversion",updatesTimes,userLoggedTime);
                        updatesTimes.map(UT => {
                            if(UT-userLoggedTime > 0) {
                               appDispatch({type:'triggerVUModal',payload:true}); 
                            } 
                        })
                    }
                        }
                     }
                      })
                    handleApiData(res.data.result);
                    const formatedData = formContextObject(res.data.result)
                    dispatch({type:'FORMATED',payload:formatedData})
                    dispatch({type:'FETCH_SUCCESS',payload:res.data.result})
                    dispatch({type:'FETCHING',payload:false})
                    appDispatch({type:'LOAD_CRF',payload:res.data.result})
                    appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details});
                    // getUsersData(formatedData.studyDetails.study_code).then((res) => {
                    //     dispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles})
                    // }).catch(err=>{console.log(err) });
                    dispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles})
                  
                    // dispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles});
                }).catch(err=>{console.log(err);
                    dispatch({type:'FETCHING',payload:false})
                })
                
                /* Getting group members */                
                // env.USER_GROUP_IDS.map((val,k) => {
                //      getMembers(val.group_id).then((res) => {
                //         const memberData = userDataFromat(res.data.value);
                //         if(memberData) {
                //             dispatch({type:'MEMBERS_DATA',payload:  memberData});
                //         }
                    
                //     }).catch(err=>{console.log(err)});
                // })
                 }
             
                
                  
                 
                return () => {
        }
        }
    }, [props.match.params.studyCode,userroleflag,appState.unique_name]);
    // const userDataFromat = (data) => {
    //     let finalInfo = [];
    //     if(data.length > 0 ) {
    //          finalInfo = data.map((user,index) => {
    //             let userName =user.userPrincipalName.split("@");
    //             if(appState.unique_name !== userName[0]) {
    //             return {
    //                 "study_code": props.studyCode,
    //                 "doc_types": "user_roles",
    //                 "user_521" :userName[0],
    //                 "user_name" : user.displayName,
    //                 "user_designation" : user.jobTitle,
    //                 "user_role" : "",
    //                 "title": user.displayName
    //             }
    //         }
    //         });
    //         finalInfo = finalInfo.filter(function( element ) {
    //             return element !== undefined;
    //          });
    //         return finalInfo;
    //     }
    // }
    const formContextObject = (data) => {
  
        if(Object.keys(data).length > 0) {
            return {
                visitsData:data.visit_details.sort((a,b)=>{ 
                    if(a["ordinal"] && b["ordinal"]) {
                       return a["ordinal"] - b["ordinal"]
                    }
                }).map((vd)=>{
                    
                    if(!vd.hasOwnProperty('epoch')){
                        vd["epoch"]=""
                    }
                    if(!vd.hasOwnProperty('visitName')){
                        vd["visitName"]=""
                    }
                    if(!vd.hasOwnProperty('visitNumber')){
                        vd["visitNumber"]=""
                    }
                    if(!vd.hasOwnProperty('day')){
                        vd["day"]=""
                    }
                    if(!vd.hasOwnProperty('folderName')){
                        vd["folderName"]=""
                    }
                    if(!vd.hasOwnProperty('folderOID')){
                        vd["folderOID"]=""
                    }
                    if(!vd.hasOwnProperty('folderLevelDynamic')){
                        vd["folderLevelDynamic"]=""
                    }
                    return {
                        ...vd
                    }
                }),
                assesments:{
                    crf:assessments(data.assessment_details,"CRF"),
                    non_crf:assessments(data.assessment_details,"NCRF"),
                    idontknow:assessments(data.assessment_details,"IDK")
                },
                accessData:data.assessment_description[0].mapProtocolData,
                assessmentSchedule:data.assessment_schedule,
                studyDetails:{ 
                    project_code:data.study_details[0].project_code,
                    study_indication:data.study_details[0].study_indication,
                    study_code:data.study_details[0].study_code,
                    study_phase:data.study_details[0].study_phase,
                    title:data.study_details[0].title,
                    protocol_version:data.study_details[0].protocol_version,
                    planned_fpfv:data.study_details[0].planned_fpfv,
                    pediatric_study:data.study_details[0].pediatric_study,
                    interventional_study:data.study_details[0].interventional_study,
                    healthy_volunteer:data.study_details[0].healthy_volunteer,
                    //protocolTitle:StudyDashBoardJSON.protocolTitle,
                    last_upload:data.study_details[0].last_upload,
                    created_on:data.study_details[0].created_on,
                    id:data.study_details[0].id,
                    _rid:data.study_details[0]._rid,
                    _self:data.study_details[0]._self,
                    _etag:data.study_details[0]._etag,
                    _attachments:data.study_details[0]._attachments,
                    _ts:data.study_details[0]._ts,
            },
                label_list:data.label_list,
                noncrf_label_list:data.noncrf_label_list,
                // users:StudyDashBoardJSON.results.users_listings,
                isStudyDetailsValid: getIsStudyDetailsValid(data.study_details[0]),
                isVisitSectionValid : getIsVisitsValid(data.visit_details),
                isAssessmentValid:getIsASValid(data.assessment_schedule,data.assessment_details,data.visit_details),
                isCRFSectionValid:getIsCRFSectionValid(data.assessment_details)
            }
        }
    }
    return (
        <StudyDashbaordContext.Provider value={{dashBoardState: state,dashBoardDispatch:dispatch}}>
            <ContentWrapper>
        {
            showSDL?<StudyDashbaord />:null
        }
        {
            ShowAccessLayout?<>
            <LeftSidebar role={role}/>
            <AccessDenied role={role}/></>:null
        }
              
              </ContentWrapper>
            
        </StudyDashbaordContext.Provider>
    )
}

export default StudyDashBoardContextWrapper;
