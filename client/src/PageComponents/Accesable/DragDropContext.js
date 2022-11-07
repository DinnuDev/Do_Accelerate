import React, { useReducer,useRef, useContext, useEffect, useState } from "react";
import { DragDropContext } from "react-beautiful-dnd";
import OpportunitiesGroup from "./OpportunitiesGroup";
import {Grid,Input,Accordion,Dropdown,Checkbox,Icon,Confirm} from "semantic-ui-react";
import styled from "styled-components";
import { addCrf, editCrf,deleteCRF,editCrfSort } from "../../Services/StudyDashBoardServices";
import { StudyDashbaordContext } from "../../Store/StudyDashboardContext";
import {
  Headers,
  RegularContent,
} from "../../Components/Typography/TypographyCore";
import {Headerr,SidebarHeaderr} from "../../Components/Typography/Typography"
import AppSideBar from "../../Components/SideBar/AppSideBar";
import { PrimaryButton } from "../../Components/Button/ButtonCore";
import useFullscreenStatus from "../../Utils/UseFullScreenStatus";
import { AppContext } from '../../Store/AppContext'
import Fullscreen from "react-full-screen";
import { groupBy } from 'lodash';
import messages from '../../Utils/messages.json';
import ReactHtmlParser from 'react-html-parser';
const MaximizableContainer=styled.div`
    display: flex;
    flex-direction:
    ${props=> props.isFullscreen?'column-reverse':'row'};
    ${props=>props.isFullscreen?'justify-content: flex-end;':''};
    ${props=>props.isFullscreen?'align-items: flex-end;':''};
    ${props=>props.isFullscreen?'background-color: #ffffff':'#ffffff'};
`;
export const TopMarginGrid = styled(Grid)`
  &&&& {
    margin-top: 20px;
  }
`;
const StyledText = styled.div`
font-size : 0.875rem;
font-family : "Segoe UI Semibold";
color : #F5A623;
`
const GridContainer = styled(Grid)`
  &&& {
    padding-left: 20px;
   // padding-top: 10px;
    padding-bottom: 30px;
  }
`;
const TypoTittle = styled.div`
  padding-bottom: 10px;
  justify-content: space-around;
`;

const ButtonContainer = styled.div`
  &&&{
  padding-right : 3rem;
  margin-inline-start : auto;
}
`;
const ErrorMsg = styled.div`
  font-size: 0.875rem;
  font-family: "Segoe UI Semibold";
  font-weight: normal;
  color: red;
`;
const AccContainer = styled.div`
  padding-bottom: 20px;
  border-bottom: 2px solid #eaeaea;
`;
const StyledInput = styled(Input)`
  border: ${(props) => (props.error ? "rounded solid red 0.5px" : "")};
`;
const AppSideBarPosition = styled.div`
  position: fixed;
  left: 0;
  padding: 1em;
  background: #fff;
  height: 100%;
 // cursor: pointer;
  top: 92px;
  display: flex;
  flex-direction: column;
  z-index: 2;
`;
const MultiSelectDropDown= styled(Dropdown)`{
  &&&& {
    a {
      background-color: #0460a9;
      color:#fff;
    }
  }
}`;
const initialState = {
  crf: [],
  non_crf: [],
  idontknow: []
};

// Handles items reorder.
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "MOVE_OPPORTUNITY":
      const newSource = [...state[action.source.droppableId]];
      const [opportunityData] = newSource.splice(action.source.index, 1);
      let assesmentTypeDrag = "";
      switch (action.destination.droppableId) {
        case "crf":
          assesmentTypeDrag = "CRF";
          break;
        case "non_crf":
          assesmentTypeDrag = "NCRF";
          break;
        case "idontknow":
          assesmentTypeDrag = "IDK";
          break;
        default:
          break;
      }
      opportunityData["assessment_type"] = assesmentTypeDrag;
      // If the item has been dragged inside the same group.
      if (action.source.droppableId === action.destination.droppableId) {
        newSource.splice(action.destination.index, 0, opportunityData);
        let data = newSource.map((assessment,i) => {assessment["ordinal"] = i +1; return assessment});
        //action.dashBoardDispatch({ type: "FETCHING", payload: true });
        editCrfSort(data)
        .then((res) => {

          //Below condition updates the _etag value from Response to the Data object
          let datalength = res.data.etag.length;
          for (let i = 0; i <= datalength; i++) {
            let resId = res.data.etag[i].id;
            let resEtag = res.data.etag[i]._etag;
            let datId = data[i].id;
            let datEtag = data[i]._etag;
            console.log(`Data Etag: ${datEtag}. Response Etag: ${resEtag}`);
            if (resId == datId) {
              data[i]._etag = res.data.etag[i]._etag;
            }
          }

          action.dashBoardDispatch({
            type: "ASSESMENTFUNCTION",
            payload:  {
              ...state,
              [action.source.droppableId]: [
                ...data,
              ],
            }
          });
          action.dashBoardDispatch({type:'ISCRFSECTIONVALID',payload:action.getIsCRFSectionValid()})
          action.dashBoardDispatch({type:'ISASSESSMENTVALID',payload:action.getIsASValid()})
          if(assesmentTypeDrag === "CRF"
          ) action.appDispatch({type:'CRF_EDIT',payload:[...data]})
          let sourcedata=data
          let { noncrf } = action.appState
          sourcedata.map((sd)=>{ 
          let assessmentdetailsindex=noncrf && noncrf.length >0 && noncrf.findIndex(ncrf=>ncrf.id==sd.id)
          let editedassessmentdata=noncrf && noncrf.length >0 && noncrf.find( ncrf => ncrf.id === sd.id)
          if(assessmentdetailsindex !== -1) {
          noncrf[assessmentdetailsindex] = sd
          }
          })
          action.appDispatch({type:'NONCRF_EDIT',payload:noncrf})
        //  if(assesmentTypeDrag === "NCRF") action.appDispatch({type:'NONCRF_EDIT',payload:[...data]})
        //   action.dashBoardDispatch({ type: "FETCHING", payload: false });

          
          
        })
        .catch((err) => console.log(err));
        return {
          ...state,
          [action.source.droppableId]: [
            // ...state[action.source.droppableId],
            ...data,
          ],
        };
      }

      // If the item has been dragged to a new group.
      const newDestination = [...state[action.destination.droppableId]];
      // opportunityData.category = newDestination.length > 0 && newDestination[0].category;
      // if (newDestination.length > 0) {
      //   opportunityData.category = newDestination[0].category;
      // } else {
      //   if (state[action.destination.droppableId].head === "CRF Assesments") {
      //     opportunityData.category = "crf"
      //   } else if (state[action.destination.droppableId].head === "Non CRF Assesments") {
      //     opportunityData.category = "non"
      //   } else {
      //     opportunityData.category = "idk"
      //   }
      // }
      newDestination.splice(action.destination.index, 0, opportunityData);
      let newSourceData = newSource.map((sourceAssessment,i) => {sourceAssessment["ordinal"] = i +1; return sourceAssessment});
      let newDestinationData = newDestination.map((destAssessment,i) => {destAssessment["ordinal"] = i +1; return destAssessment});

      //action.dashBoardDispatch({ type: "FETCHING", payload: true });
      editCrfSort([...newSourceData,...newDestinationData])
        .then((data) => {
          let reslnt = data.data.etag.length;
          for(let i=0; i<=reslnt; i++){
            let respId = data.data.etag[i].id;
            let respEtag = data.data.etag[i]._etag;

            let datId = [...newSourceData,...newDestinationData][i].id;
            let datEtag = [...newSourceData,...newDestinationData][i]._etag;

            console.log(`Response ID:${respId}. Data ID: ${datId}`);
            console.log(`Response Etag:${respEtag}. DataId: ${datEtag}`);
            if(respId == datId){
              [...newSourceData,...newDestinationData][i]._etag = data.data.etag[i]._etag;
            }
          }
          action.dashBoardDispatch({
            type: "ASSESMENTFUNCTION",
            payload:  {
              ...state,
              [action.source.droppableId]: [
                // ...state[action.source.droppableId],
                ...newSourceData,
              ],
              [action.destination.droppableId]: [
                // ...state[action.destination.droppableId],
                ...newDestinationData,
              ],
            }
          });
          action.dashBoardDispatch({type:'ISCRFSECTIONVALID',payload:action.getIsCRFSectionValid()})
          action.dashBoardDispatch({type:'ISASSESSMENTVALID',payload:action.getIsASValid()})
          let sourceAndDestinationdata=[...newSourceData,...newDestinationData]
          let { noncrf } = action.appState
          sourceAndDestinationdata.map((sd)=>{ 
          let assessmentdetailsindex=noncrf && noncrf.length >0 && noncrf.findIndex(ncrf=>ncrf.id==sd.id)
          let editedassessmentdata=noncrf && noncrf.length >0 && noncrf.find( ncrf => ncrf.id === sd.id)
          if(assessmentdetailsindex !== -1) {
          noncrf[assessmentdetailsindex] = sd
          }
          })
          action.appDispatch({type:'NONCRF_EDIT',payload:noncrf})
          if(action.source.droppableId === "crf") {
            action.appDispatch({type:'CRF_EDIT',payload:[...newSourceData]})
          }else if(action.source.droppableId === "non_crf"){
            //action.appDispatch({type:'NONCRF_EDIT',payload:[...newSourceData]})
          }
          if(action.destination.droppableId === "crf") {
            action.appDispatch({type:'CRF_EDIT',payload:[...newDestinationData]})
          }else if(action.destination.droppableId === "non_crf"){
           // action.appDispatch({type:'NONCRF_EDIT',payload:[...newDestinationData]})
          }
          //action.dashBoardDispatch({ type: "FETCHING", payload: false });
        })
        .catch((err) => console.log(err));
      return {
        ...state,
        [action.source.droppableId]: [
          // ...state[action.source.droppableId],
          ...newSourceData,
        ],
        [action.destination.droppableId]: [
          // ...state[action.destination.droppableId],
          ...newDestinationData,
        ],
      };
    case "DELETE":
      const assessments = state[action.category];
      let deleteAssessment = assessments.find(assessment => assessment.id === action.id);
      let newAssessments =assessments
      //action.dashBoardDispatch({ type: "FETCHING", payload: true });
      deleteCRF(deleteAssessment)
      .then(res => {
        if(res.data.status=== "FAILURE"){
          newAssessments=[...assessments]
          action.dashBoardDispatch({type:"SHOWMODAL",payload:{status:true,message:res.data.message}})
          if(action.category === "crf") {
            //action.dashBoardDispatch({type:'EDIT_ASSESSMENT',payload:action.getIsASValid()})
         action.appDispatch({type:'CRF_EDIT',payload:[...newAssessments]})
         action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationDelete.replace('component', 'CRF assessment'), type : "error", time: new Date()}})
       } else if(action.category === 'non_crf') {
         //action.appDispatch({type:'NONCRF_EDIT',payload:[...newAssessments]})
         action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationDelete.replace('component', 'Non CRF assessment'), type : "error", time: new Date()}})
       } else if(action.category === 'idontknow') {
         action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationDelete.replace('component', 'Assessment'), type : "error", time: new Date()}})
 
       } 
          return {
        ...state,
        [action.category]: [...newAssessments],
      };
        }else{
          newAssessments = assessments.filter(assessment => assessment.id !== action.id)
           action.dashBoardDispatch({
          type: "ASSESMENTFUNCTION",
          payload: { ...state, [action.category]: [...newAssessments] },
        });
        action.dashBoardDispatch({type:'ISCRFSECTIONVALID',payload:action.getIsCRFSectionValid()});
        action.dashBoardDispatch({type:'ISASSESSMENTVALID',payload:action.getIsASValid()})
        action.dashBoardDispatch({type:'ISASSESSMENTVALID',payload:action.getIsASValid()})
        let {noncrf} = action.appState
        let updatedassessmentdetails=noncrf && noncrf.length>0 && noncrf.filter(assessment => assessment.id !== action.id)
        action.appDispatch({type:'NONCRF_EDIT',payload:updatedassessmentdetails})
        if(action.category === "crf") {
           //action.dashBoardDispatch({type:'EDIT_ASSESSMENT',payload:action.getIsASValid()})
        action.appDispatch({type:'CRF_EDIT',payload:[...newAssessments]})
        action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.crfAssessmentDelete, type : "success", time: new Date()}})
      } else if(action.category === 'non_crf') {
        //action.appDispatch({type:'NONCRF_EDIT',payload:[...newAssessments]})
        action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.noncrfAssessmentDelete, type : "success", time: new Date()}})
      } else if(action.category === 'idontknow') {
        action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.IdontknwcrfAssessmentDelete, type : "success", time: new Date()}})

      }
        
         return {
        ...state,
        [action.category]: [...newAssessments],
      };
        }
       
        //action.dashBoardDispatch({ type: "FETCHING", payload: false })
      })
      .catch(err =>  action.dashBoardDispatch({ type: "FETCHING", payload: false }))
      return {
        ...state,
       // [action.category]: [...newAssessments],
      };
    case "EDIT":
      let assesmentTypeEdit = "";
      switch (action.category) {
        case "crf":
          assesmentTypeEdit = "CRF";
          break;
        case "non_crf":
          assesmentTypeEdit = "NCRF";
          break;
        default:
          break;
      }
      //action.mapProtocol.filter(ele => {delete ele.description; delete ele.title; return true})
      const newEdit = state[action.category];
      let res = newEdit.find((d) => d.id === action.id);
      let indexno = newEdit.indexOf(res);
      res.domain = action.domain;
      res.name = action.asset;
      //action.mapProtocol.filter(ele => {delete ele.desc; delete ele.title; return true})
      res.map_protocol_sections = action.mapProtocol.filter(protocol => protocol.ischecked === true);
      res["labels"] = [...action.labels];
      res["domains"] = [...action.domains];
      res["study_code"] = action.study_code;
      res["assessment_type"] = assesmentTypeEdit;
      newEdit[indexno] = res;
      //action.dashBoardDispatch({ type: "FETCHING", payload: true });
      editCrf(res)
        .then((data) => {
          let datlen = data.data.etag.length;
          for(let i=0; i<=datlen; i++){
            let respId = data.data.etag[i].id;
            let respEtag = data.data.etag[i]._etag;
            let datId = res.id;
            let datEtag = res._etag;
            console.log(`Response ID is: ${respId}. Data ID is:${datId}`);
            console.log(`Response Etag is: ${respEtag}. Data Etag is:${datEtag}`);
            if(respId == datId){
              res._etag = data.data.etag[i]._etag;
            }
          }
          if(data.data.status === 'SUCCESS') {
          action.dashBoardDispatch({
            type: "ASSESMENTFUNCTION",
            payload: { ...state, [action.category]: [...newEdit] },
          });
          action.dashBoardDispatch({type:'ISCRFSECTIONVALID',payload:action.getIsCRFSectionValid()})
          let { noncrf } = action.appState;
          let assessmentdetailsindex=noncrf && noncrf.length >0 && noncrf.findIndex(ncrf=>ncrf.id==res.id)
          let editedassessmentdata=noncrf && noncrf.length >0 && noncrf.find( ncrf => ncrf.id === res.id)
          if(assessmentdetailsindex !== -1) {
          noncrf[assessmentdetailsindex] = res
          }
          action.appDispatch({type:'NONCRF_EDIT',payload:noncrf})
          if(assesmentTypeEdit === "CRF") {
            action.appDispatch({type:'CRF_EDIT',payload:[...newEdit]})
            //action.dashBoardDispatch({ type: "FETCHING", payload: false });
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.crfAssessmentEdit, type : "success",  time: new Date()}})  
          }else if(assesmentTypeEdit === "NCRF"){
           // action.appDispatch({type:'NONCRF_EDIT',payload:[...newEdit]})
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.noncrfAssessmentEdit, type : "success",  time: new Date()}})  
          } else {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.noncrfAssessmentEdit, type : "success",  time: new Date()}})  
          }
        } else {
          if(assesmentTypeEdit === "CRF") { 
            if (data.data.status.toLowerCase() === "failure" && data.data.message === messages.etagFailMsg) {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
            }  else {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component', 'CRF assessment'), type : "error", time: new Date()}})
            }
          } else {
            if (data.data.status.toLowerCase() === "failure" && data.data.message === messages.etagFailMsg) {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
            }  else {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component', 'Non CRF assessment'), type : "error", time: new Date()}})
            }
          }
        }
        })
        .catch((err) => console.log(err));
      return {
        ...state,
        [action.category]: [...newEdit],
      };
    case "ADD":
      action.mapProtocol.filter((ele) => {
        delete ele.desc;
        delete ele.title;
        return true;
      });
      let assesmentType = "";
      switch (action.category) {
        case "crf":
          assesmentType = "CRF";
          break;
        case "non_crf":
          assesmentType = "NCRF";
          break;
        default:
          break;
      }
      
      let newdata = {
        //id : uuid(),
        assessment_type: assesmentType,
        name: action.asset,
        domain: action.domain,
        map_protocol_sections:action.mapProtocol.filter(protocol => protocol.ischecked === true),
        study_code: action.study_code,
        doc_types:"assessment_details",
        labels:[...action.labels],
        domains:(action.domains !== undefined && action.domains.length >0)?[...action.domains]:[],       
        ordinal: state[action.category].length + 1,
      };
      //action.dashBoardDispatch({ type: "FETCHING", payload: true });
      addCrf(newdata)
        .then((res) => {
          if(res.data.status === 'SUCCESS') {
            newdata.id = res.data.id;
            newdata.created_by = res.data.created_by;
            newdata.created_on = res.data.created_on;
            newdata._etag = res.data.etag[0]['_etag'];
            action.dashBoardDispatch({
              type: "ASSESMENTFUNCTION",
              payload: {
                ...state,
                [action.category]: [newdata,...state[action.category]],
              },
          });
          action.dashBoardDispatch({type:'ISASSESSMENTVALID',payload:action.getIsASValid()})
          action.dashBoardDispatch({type:'ISCRFSECTIONVALID',payload:action.getIsCRFSectionValid()})
          action.appDispatch({type:'NONCRF_EDIT',payload:[newdata,...action.appState.noncrf]});
          if( assesmentType === "CRF") {
            action.appDispatch({type:'CRF_EDIT',payload:[newdata,...state[action.category]]});
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.crfAssessmentAdd, type : "success", time: new Date()}})
          }else if(assesmentType === "NCRF"){
           //action.appDispatch({type:'NONCRF_EDIT',payload:[newdata,...state[action.category]]});
           action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.noncrfAssessmentAdd, type : "success", time: new Date()}})
          } else {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.noncrfAssessmentAdd, type : "success", time: new Date()}})
          }
        } else {
          if( assesmentType === "CRF") {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component', 'CRF assessment'), type : "error", time: new Date()}})

          } else {
            action.appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component', 'Non CRF assessment'), type : "error", time: new Date()}})

          }

        }
          //action.dashBoardDispatch({ type: "FETCHING", payload: false });
        })
        .catch((err) => console.log("Error while adding assesment", err));

      return {
        ...state,
        [action.category]: [newdata,...state[action.category] ],
      };
    case "LOAD":
      return {
        ...state,
        crf: [...action.payload.crf].sort((a, b) => {
          if (a["ordinal"] && b["ordinal"]) {
            return a["ordinal"] - b["ordinal"];
          }
        }),
        non_crf: [...action.payload.non_crf].sort((a, b) => {
          if (a["ordinal"] && b["ordinal"]) {
            return a["ordinal"] - b["ordinal"];
          }
        }),
        idontknow: [...action.payload.idontknow].sort((a, b) => {
          if (a["ordinal"] && b["ordinal"]) {
            return a["ordinal"] - b["ordinal"];
          }
        })
      };
    
    default:
      throw new Error();
  }
};
const renderHtml = (html) => {
  if (html === undefined || html === "") return;
  return html.replace(/<[^>]*>/g, "");
};

const Root = () => {
  const { dashBoardState, dashBoardDispatch } = useContext(
    StudyDashbaordContext
  );
  const {appState, appDispatch} = useContext(AppContext);
  const [state, dispatch] = useReducer(reducer, initialState);
  let isFullscreen, setIsFullscreen;
   let errorMessage;
    const maximizableElement = useRef(null);
  try {
    [isFullscreen, setIsFullscreen] = useFullscreenStatus(maximizableElement);
} catch (e) {
    errorMessage = "Fullscreen not supported";
    isFullscreen = false;
    setIsFullscreen = undefined;
}
 const handleSetFullScreen = () => {
    setIsFullscreen(); 
  }
  const handleExitFullscreen = () => 
    {
        document.exitFullscreen();
    }
  const [visibleInformation, toggleSideBarvisibleInformation] = useState(false);
  const [acessdata, setacessdata] = useState(dashBoardState && dashBoardState.formatedData.accessData? dashBoardState.formatedData.accessData: []);
  const [newData, setnewData] = useState({
    initialvalue : "",
    asset: "",
    domain: "",
    errmsgasst: "",
    errmsgdom: "",
    id:"",
    category:"",
    mapProtocol: [],
    labels:[],
    domains:[]
  });
  const [fs,handleFS] = useState(false);
  const [boolean,setboolean] = useState({
    asstvalue: false,
    domainvalue: false,
    isenable : false,
    enable : false
  });
  const [accboolean,setacc] = useState({ activeIndexs : []});
  const [options,handleDropDownOptions] = useState([]);
  const [noncrfoptions,handleDropDownNonCrfOptions] = useState([])
  const [confirmncrfdrop,setconfirmncrfdrop] = useState(false)
  const [noncrfsource,setnoncrfsource] = useState({})
  const [noncrfdestination,setnoncrfdestination] = useState({})
  const handleClick = (e, titleProps) => {
    const { index } = titleProps
    const { activeIndexs } = accboolean
    const newIndex = activeIndexs;
    const currentIndexPosition = activeIndexs.indexOf(index);
  if (currentIndexPosition > -1) {
    newIndex.splice(currentIndexPosition, 1);
  } else {
    newIndex.push(index);
  }
    setacc({ activeIndexs: newIndex })
  }
  const getIsCRFSectionValid = () => {
    let IDKN = []
    let CRFN = []
    let NCRFN = []
    IDKN = dashBoardState &&dashBoardState.formatedData &&dashBoardState.formatedData.assesments.idontknow.map(ss=>{
      return ss.name
    })
    CRFN = dashBoardState &&dashBoardState.formatedData &&dashBoardState.formatedData.assesments.crf.map(ss => {
      return ss.name
    })
    NCRFN = dashBoardState &&dashBoardState.formatedData &&dashBoardState.formatedData.assesments.non_crf.map(ss => {
      return ss.name
    })
    // let  namesarray = [...CRFN,...NCRFN,...IDKN]
    // if(!namesarray.every((e,i,a) => a.indexOf(e)=== i)){
    //   return "red";
    // }
    if(dashBoardState &&
      dashBoardState.formatedData &&
      dashBoardState.formatedData.assesments.idontknow.length > 0) {
        return "amber";
    } else {
        return "green";
    }
}
  const getIsASValid = () => {
    let doesAssessmentMappingExist = true;
    let doesVisitMappingExisit = true;
    let visitIds = dashBoardState &&
    dashBoardState.formatedData &&
    dashBoardState.formatedData.visitsData.map(visit => (visit.id));
    let results = dashBoardState &&
    dashBoardState.formatedData &&
    dashBoardState.formatedData.assesments.crf.map(crf => {
        let visits = dashBoardState &&
        dashBoardState.formatedData &&
        dashBoardState.formatedData.assessmentSchedule.filter(ele=>ele.assessment_id ===crf.id );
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
      let assesments = dashBoardState &&
      dashBoardState.formatedData &&
      dashBoardState.formatedData.assessmentSchedule.filter(ele=>ele.visit_id ===visitID );
      return{
              res1:dashBoardState &&
              dashBoardState.formatedData &&
              dashBoardState.formatedData.assesments.crf.map(crf=>{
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
  const handleDelete = (name, domain, category, id) => {
    dispatch({
      type: "DELETE",
      name,
      domain,
      id,
      category,
      dashBoardDispatch,
      getIsASValid,
      getIsCRFSectionValid,
      appDispatch,
      appState
    });
  };
  const handleEdit = (asset, domain, mapProtocol, id, category,labels, domains) => {
    const { study_code } =
      dashBoardState &&
      dashBoardState.formatedData &&
      dashBoardState.formatedData.studyDetails &&
      dashBoardState.formatedData.studyDetails;
    dispatch({
      type: "EDIT",
      asset,
      domain,
      mapProtocol,
      id,
      category,
      study_code,
      dashBoardDispatch,
      labels,
      domains,
      appDispatch,
      getIsCRFSectionValid,
      appState
    });
  };

  const handleAdd = (asset, domain, mapProtocol, category,labels,domains) => {
    const { study_code } =
      dashBoardState &&
      dashBoardState.formatedData &&
      dashBoardState.formatedData.studyDetails &&
      dashBoardState.formatedData.studyDetails;
    dispatch({
      type: "ADD",
      asset,
      domain,
      category,
      mapProtocol,
      study_code,
      dashBoardDispatch,
      labels,
      domains,
      getIsASValid,
      appDispatch,
      getIsCRFSectionValid,
      appState
    });
  };

  const handleEscExitFullscreen = (e) => {
    if (!document.fullscreenElement) {
        handleFS(false);
        toggleSideBarvisibleInformation(false);
    }
  }
  const onDragEnd = ({ source, destination }) => {
    // Ignore if the drop is outside a valid destination.
    if (!destination) return;

    // Ignore if the drop is in the original position.
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
     if(source.droppableId==="crf"&&destination.droppableId!=="crf"){
      const newSource = [...state[source.droppableId]];
      const [opportunityData] = newSource.splice(source.index, 1);
      const check_Assessment_Schedule=appState.assessmentSchedule.filter(assessment => assessment.assessment_id === opportunityData["id"] && assessment.is_checked === true)
      if(opportunityData['crf_cart_count']>0&&check_Assessment_Schedule.length>0){
      dashBoardDispatch({type:"SHOWMODAL",payload:{status:true,message:[messages.assessment_cartItems,messages.assessment_visits]}})
      return;
      }else if(opportunityData['crf_cart_count']>0&&check_Assessment_Schedule.length===0){
      dashBoardDispatch({type:"SHOWMODAL",payload:{status:true,message:[messages.assessment_cartItems]}})
      return;
      }else if(opportunityData['crf_cart_count']===0&&check_Assessment_Schedule.length>0){
      dashBoardDispatch({type:"SHOWMODAL",payload:{status:true,message:[messages.assessment_visits]}})
      return;
      }   
    }

    // Move item.
    dispatch({
      type: "MOVE_OPPORTUNITY",
      source,
      destination,
      dashBoardDispatch,
      getIsCRFSectionValid,
      getIsASValid,
      appDispatch,
      appState
    });
  };
  useEffect(() => {
    
    if (dashBoardState.formatedData.assesments) {
      if (dashBoardState.formatedData.assesments !== state) {
        dispatch({
          type: "LOAD",
          payload: dashBoardState.formatedData.assesments
        });
      }
      if(dashBoardState.formatedData.noncrf_label_list !== noncrfoptions){
       let noncrfgroupData = groupBy(dashBoardState.formatedData &&dashBoardState.formatedData.noncrf_label_list &&dashBoardState.formatedData.noncrf_label_list.length>0&&dashBoardState.formatedData.noncrf_label_list,(o=>o.split(",")[0]))
        let options =[]   
          for(let key in noncrfgroupData){
            if(noncrfgroupData[key].length === 1) {
             options.push({
             key:noncrfgroupData[key][0],
             text:noncrfgroupData[key][0],
             value:noncrfgroupData[key][0],
             })
           } else {
            // options.push({
            //   key:key,
            //     text:key,
            //     value:key,
            //   })
             for(let i=0;i<noncrfgroupData[key].length;i++) {
               options.push({
             key:noncrfgroupData[key][i],
             text:noncrfgroupData[key][i],
             value:noncrfgroupData[key][i],
             })
             }
           }
          }
            handleDropDownNonCrfOptions([...options])
      }
      if(dashBoardState.formatedData.label_list !== options) {
        // let dd = dashBoardState.formatedData &&dashBoardState.formatedData.label_list &&dashBoardState.formatedData.label_list.length > 0
        //   &&dashBoardState.formatedData.label_list.map(option => ({
        //     key:option,
        //     text:option,
        //     value:option
        //   }))
          //handleDropDownOptions([...dd])
          let groupedData = groupBy(dashBoardState.formatedData &&dashBoardState.formatedData.label_list &&dashBoardState.formatedData.label_list.length > 0
            &&dashBoardState.formatedData.label_list,(o=>o.split(",")[0]))
          // let dd = dashBoardState.formatedData &&dashBoardState.formatedData.label_list &&dashBoardState.formatedData.label_list.length > 0
          //   &&dashBoardState.formatedData.label_list.map(option => ({
          //     key:option,
          //     text:option,
          //     value:option
          //   }))
          let options =[]   
          for(let key in groupedData){
            if(groupedData[key].length === 1) {
             options.push({
             key:groupedData[key][0],
             text:groupedData[key][0],
             value:groupedData[key][0],
             })
           } else {
            options.push({
              key:key,
                text:key,
                value:key,
              })
             for(let i=0;i<groupedData[key].length;i++) {
               options.push({
             key:groupedData[key][i],
             text:groupedData[key][i],
             value:groupedData[key][i],
             })
             }
           }
          }
            handleDropDownOptions([...options])
      }
    }
    document.addEventListener("fullscreenchange",handleEscExitFullscreen)
    return () => {
      document.removeEventListener("fullscreenchange",handleEscExitFullscreen)
    };
  }, [dashBoardState.formatedData.assesments]);
  const toggleSideBar = (category, id, name, domain,labels,domains) => {
    let mapProtocolSections = state[category].find(assessment=> assessment.id === id).map_protocol_sections;
    setnewData({
      initialvalue : name,
      id:id,
      category:category,
      asset: name,
      domain: domain,
      errmsgasst: "",
      errmsgdom: "",
      mapProtocol : dashBoardState.formatedData.accessData.map(data => {
        let obj = mapProtocolSections.find(el => el.id === data.id);
        return (
        {
          id : data.id,
          ischecked : obj !== undefined ? obj.ischecked:false,
        })
      }),
      labels:(labels !== undefined && labels.length >0)?[...labels]:[],
      domains:(domains !== undefined && domains.length >0)?[...domains]:[]
    })
    toggleSideBarvisibleInformation(true);
  };
  const handleCheckChange = (e, { checked }, id) => {
    let mapProtocols = newData.mapProtocol;
    let obj = mapProtocols.find((proto) => proto.id === id);
    let index = mapProtocols.indexOf(obj);
    if (index != -1) {
      obj["ischecked"] = checked;
      mapProtocols[index] = obj;
    }
    setnewData({ ...newData, mapProtocol: [...mapProtocols] });
  };
  let assesmentsname = appState.noncrf.map(ss => {
  return ss.name.toLowerCase()
})
  const handleChange = (e, { name, value }) => {
    newData[name] = value;
    let filteredname = assesmentsname.filter( e => e !== newData.initialvalue.toLowerCase())
    if (name === "asset") {
      if (!value) {
        newData.errmsgasst = <ErrorMsg>{messages.assessmentnameempty}</ErrorMsg>;
        boolean.isenable = true;
      } else if(filteredname.includes(value.trim().toLowerCase())){
        newData.errmsgasst = <ErrorMsg>Assessment Name should be Unique</ErrorMsg>
       boolean.isenable = true
       boolean.isinputenable = true
      }else {
        newData.errmsgasst = "";
        boolean.isenable = false;
      }
    }
    if (name === "domain") {
      if (!value) {
        newData.errmsgdom = <ErrorMsg>{messages.assessmentnameempty}</ErrorMsg>;
        boolean.enable = true;
      } else {
        newData.errmsgdom = "";
        boolean.enable = false;
      }
    }
    // const {value, name} = e.target;
    // let errasset = "";
    // if(name === "asset") {
    //   console.log(value)
    //   if (!value){
    //     setboolean({asstvalue : true})
    //     setboolean({isenable : true})
    //     errasset = <ErrorMsg>Input field should not be empty</ErrorMsg>
    //   }
    //   else {
    //     setboolean({asstvalue : false})
    //     setboolean({isenable : false})
    //   }
    // }

    // setnewData({asset : value})

    // setnewData({errmsgasset : errasset});
    setnewData({ ...newData.errmsgasst });
    setnewData({ ...newData.errmsgdom });
    setnewData({ ...newData });
  };
  const handleDDChange = (e,{value}) => {
    setnewData({...newData,labels:[...value]})
    setambertext(true);
}
const handleDDNonCrfChange = (e,{value})=>{
   setnewData({...newData,domains:[...value]})
   setambertext(true);
}
const [ambertext,setambertext] = useState(false);
const handleAmberText =(e,data) => {
  setambertext(true);
}
const handleConfirmncrfdrop = () =>{
  setconfirmncrfdrop(false)
  let source=noncrfsource
  let destination=noncrfdestination
  onDragEnd({source,destination})
}
// const msg = messages.map((msg) => {
//   return msg.assesmmentslabelmessage;
// })
console.log("dfgh",boolean.isenable)
  return (
    <div>
      <AppSideBarPosition>
      <AppSideBar
        title={<>{ !fs &&<Icon name="expand" style={{cursor:'pointer'}} onClick={()=>handleFS(true)}></Icon>}</>}
        direction="right"
        animation="overlay"
        width="very wide"
        /* onHide={() => {toggleSideBarvisibleInformation(false);
          setboolean({
            asstvalue: false,
            domainvalue: false,
            isenable : false,
            enable : false
          })  
        }} */
        visible={visibleInformation}
        onClick={() => {toggleSideBarvisibleInformation(false);
        setboolean({
          asstvalue: false,
          domainvalue: false,
          isenable : false,
          enable : false
        });
        setambertext(false) 
        }}>
        <Fullscreen enabled={fs}>
        <div >
   {/* {fs && <div style={{display:'flex',justifyContent:'flex-end',paddingRight:'21px',paddingTop:'21px'}}>
<Icon name="times" style={{cursor:'pointer'}} onClick={()=>handleFS(false)} /></div>}*/}
         <GridContainer style={fs ? {paddingTop:'30px'} : {paddingTop:'10px'}}>
                <Grid.Column width={ fs ? 8 :10} padded style={{paddingLeft:'1%'}}> 
                    <TypoTittle>
                    <SidebarHeaderr>Edit Assessment
                        </SidebarHeaderr>
                    </TypoTittle>
                    </Grid.Column>
                    <Grid.Column width={fs ? 8 : 6} style={fs ? {paddingLeft:'32%',display:'flex',justifyContent:'flex-end'} : {paddingLeft:'32%'}}>
                    <ButtonContainer>
          <PrimaryButton
          style={{width:'min-content',padding:'10px 30px',cursor:'pointer'}}
            small
            floated = 'right'
            disabled={boolean.isenable || boolean.enable}
            onClick={() => {
              handleEdit(
                newData.asset,
                newData.domain,
                newData.mapProtocol,
                newData.id,
                newData.category,
                newData.labels,
                newData.domains
              );
              setambertext(false)
              handleFS(false);
              toggleSideBarvisibleInformation(false);
            }}
          >
            Save
          </PrimaryButton>
          </ButtonContainer>
          {fs && 
          <div style={{padding:'10px'}}>
          <Icon name="times" style={{cursor:'pointer'}} onClick={()=>handleFS(false)}/></div>}
                    </Grid.Column>
                     </GridContainer>
                    <div style={{ backgroundColor: '#F4F5F8', height : '100%'}}>
                        
                        <Grid columns="equal" padded>
                            <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Assessment name *</RegularContent>
                                </TypoTittle>
                                <StyledInput 
                                name="asset"
                                value = {newData.asset}
                                onChange={handleChange}
                                error = {boolean.isenable}
                                 ></StyledInput>{" "}  
                                 {newData.errmsgasst}
                                </Grid.Column>
                            </Grid.Row>
                           {newData.category === "crf" &&   <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Labels</RegularContent></TypoTittle>
                                {/* <StyledInput 
                                name="domain"
                                value = {newData.domain}
                                onChange={handleChange}
                                error = {boolean.enable}
                                ></StyledInput>{" "}
                                {newData.errmsgdom} */}
                                <MultiSelectDropDown
                                  placeholder='Labels'
                                  name="domain"
                                  fluid
                                  multiple
                                  search
                                  selection
                                  options={options}
                                  onChange={handleDDChange}
                                  onClick={handleAmberText}
                                  value={newData.labels && newData.labels.length >0 ?newData.labels:[]}
                                />
                                {ambertext === true ? <StyledText>{messages.assesmmentslabelmessage}</StyledText>:''}
                                
                                </Grid.Column>
                            </Grid.Row> }
                             {  newData.category !== "crf" &&   <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Domains</RegularContent></TypoTittle>
                                <MultiSelectDropDown
                                  placeholder='Domains'
                                  name="domain"
                                  fluid
                                  multiple
                                  search
                                  selection
                                  options={noncrfoptions}
                                  onChange={handleDDNonCrfChange}
                                  onClick={handleAmberText}
                                  value={newData.domains && newData.domains.length >0 ?newData.domains:[]}
                                />
                                {ambertext === true ? <StyledText>{messages.assesmmentslabelmessage}</StyledText>:''}
                                
                                </Grid.Column>
                            </Grid.Row> }
                            <Grid.Row stretched>
                                <Grid.Column>
                                <TypoTittle>
                                <Headerr>Map Protocol Sections</Headerr>
                                </TypoTittle> 
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <Grid.Column>
                                 { fs && dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.accessData && dashBoardState.formatedData.accessData.length > 0 && dashBoardState.formatedData.accessData
                                 .map((info,i) => (
                                  <AccContainer key={i} style={{cursor:'default'}}>
                                    
                                  <Accordion style={{cursor:'default'}} >
                                  
                                      <Accordion.Title
                                      //active={accboolean.activeIndexs.includes(info.id)}
                                      //index={info.id}
                                      //onClick={handleClick}
                                      style={{cursor:'default'}}
                                      >
                                  <Grid padded>
                                      <Grid.Column width={1} style={{cursor:'default'}}>
                                  <Checkbox name="checked" style={{cursor:'pointer'}}
                                 checked={newData && newData.mapProtocol && newData.mapProtocol.length>0 ? newData.mapProtocol[i].ischecked: false}
                                  onChange={(e,data)=>
                                    handleCheckChange(e,data,info.id)}
                                   />
                                  </Grid.Column>
                                 <Grid.Column width={14} style={{cursor:'default'}}><Icon active={accboolean.activeIndexs.includes(info.id)}
                                      index={info.id} 
                                  onClick={handleClick}
                                  style={{cursor:'pointer',display:'inline',fontFamily:'Segoe UI Regular',fontWeight:'normal',fontSize:'1rem'}}>
                                 {info.id + "   " + renderHtml(info.title)}
                                 </Icon></Grid.Column>
                                  <Grid.Column width={1} style={{cursor:'default'}}><Icon name="angle down" 
                                  active={accboolean.activeIndexs.includes(info.id)}
                                      index={info.id}
                                  onClick={handleClick}
                                  style={{cursor:'pointer'}}
                                  ></Icon></Grid.Column>
                                  </Grid></Accordion.Title>
                                  <Accordion.Content 
                                  active={accboolean.activeIndexs.includes(info.id)}
                                  >
                                    <Grid padded="horizontally">
                                        <Grid.Row >
                                        <Grid.Column width={16}>
                                        <RegularContent>
                                       {ReactHtmlParser(info.description)}
                                        </RegularContent>
                                        </Grid.Column></Grid.Row>
                                    </Grid>
                                  </Accordion.Content>
                                  </Accordion></AccContainer>
                                  
                                 ))}
                                 { !fs && dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.accessData && dashBoardState.formatedData.accessData.length > 0 && dashBoardState.formatedData.accessData
                                 .map((info,i) => (
                                  <AccContainer>
                                    
                                  
                                  
                                     
                                  <Grid padded>
                                      <Grid.Column width={2}>
                                  <Checkbox name="checked" 
                                 checked={newData && newData.mapProtocol && newData.mapProtocol.length>0 ? newData.mapProtocol[i].ischecked: false}
                                  onChange={(e,data)=>
                                    handleCheckChange(e,data,info.id)}
                                   />
                                  </Grid.Column>
                                 <Grid.Column width={12}><RegularContent>
                                 {info.id + "   " + renderHtml(info.title)}
                                 </RegularContent></Grid.Column>
                                  <Grid.Column width={2}><Icon name="expand" style={{cursor:'pointer'}} onClick={()=>handleFS(true)}></Icon></Grid.Column>
                                  </Grid>
                                 
                                  </AccContainer>
                                  
                                 ))} 
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <ButtonContainer>
          <PrimaryButton
          style={{cursor:'pointer'}}
            small
            floated = 'right'
            disabled={boolean.isenable || boolean.enable}
            onClick={() => {
              handleEdit(
                newData.asset,
                newData.domain,
                newData.mapProtocol,
                newData.id,
                newData.category,
                newData.labels,
                newData.domains
              );
              setambertext(false);
              handleFS(false);
              toggleSideBarvisibleInformation(false);
            }}
          >
            Save
          </PrimaryButton>
          </ButtonContainer>
                            </Grid.Row> 
                        </Grid></div>
                        {/* </GridContainertwo> */}
                    {/* </AddssContainer> */}
                   
         </div></Fullscreen>
      </AppSideBar>
      </AppSideBarPosition>
      <TopMarginGrid columns={3}>
        <Grid.Row>
         <Confirm
          open={confirmncrfdrop}
          content={messages.movingnoncrf}
          onCancel={()=>setconfirmncrfdrop(false)}
          onConfirm={handleConfirmncrfdrop}
        />
          <DragDropContext onDragEnd={({ source, destination })=>{
            if(source.droppableId==="non_crf"&&destination.droppableId!=="non_crf"){
               setconfirmncrfdrop(true)
               setnoncrfsource(source)
               setnoncrfdestination(destination)
            }else{
             onDragEnd({ source, destination})
            }
            }}>
          
            {Object.keys(state).map((opportunityKey, i) => (
              <Grid.Column>
                <OpportunitiesGroup
                  key={opportunityKey}
                  id={opportunityKey}
                  opportunities={state[opportunityKey]}
                  category={opportunityKey}
                  handleDelete={handleDelete}
                  handleAdd={handleAdd}
                  handleEdit={handleEdit}
                  toggleSideBar={toggleSideBar}
                />
              </Grid.Column>
            ))}
          </DragDropContext>
        </Grid.Row>
      </TopMarginGrid>
    </div>
  );
};

export default Root;
