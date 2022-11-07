import React, { useState, useEffect, useRef,useContext } from "react";
import { Grid, Icon, Table, Input, Ref,TableRow,Button ,Image} from "semantic-ui-react";
import { TopBorderedGrid } from "../../Components/Grids/Grids";
import { StudyDetailsHeading,ComponentSpan } from "../../Components/Typography/Typography";
import styled from "styled-components";
import { VisitsData,NewVisitsData } from "../../Store/data";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm'
import visitsJson from '../../Store/visitsfolders.json';
import { Headers } from "../../Components/Typography/TypographyCore";
import {PrimaryButton} from '../../Components/Button/ButtonCore'
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext';
import visitdd from '../../Assets/img/visitdd.svg';
import check from '../../Assets/img/Iconticks.svg';
import cross from '../../Assets/img/iconcancel.svg';
import { updateVisit,addVisit,deleteVisit} from '../../Services/StudyDashBoardServices'
import { isUndefined } from 'lodash';
import Roles from '../../Utils/Roles.json'
import _ from 'lodash'
import DeleteFailureModal from './DeleteFailureModal';
import plus_outline from '../../Assets/img/plus_outline.svg';
import { AppContext } from '../../Store/AppContext';
import messages from '../../Utils/messages.json';
import { getIsstudydetailsVisitsValid } from '../../Utils/validationservice';
// import {  toast } from 'react-semantic-toasts';
const Iconpro = styled(Icon)`
  &&&& {
    box-shadow: 0 0 0 0.1em #0460a9 inset;
    float: right;
    color: #0460a9;
  }
`;
const VisitInput = styled(Input)`
&&&& {
    &.ui.input>input {
        width:100%;
        //height: 28px;
        padding: 3px 4px 3px 4px;
        font-size:14px;
        border-radius:2px;
        border-color:${props=>props.iserror === 'true'?'red':'#0460a9'};
    }
    & i {
      font-size:xx-small;
    }
}
`;
const VisitsTable = styled(Table)`
  &.ui.table {
    border : none;
  }
  &.ui.table:last-child {
    //border-bottom: ${props=>props.isaddopen === "false" ? '1px solid rgba(34,36,38,.1);':'none'} 
    border-bottom: 1px solid rgba(34,36,38,.1);
  }
  &.ui.table >tbody > tr:first-child td  {
    border-top:1px solid rgba(34,36,38,.1);
  }
  // tbody tr:nth-child(odd){
  //   background-color: #4C8BF5;
  //   color: #fff;
  // }
`;
 
function Visits() {
  //Context
  const { appState, appDispatch } = useContext(AppContext)
  const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
  const [visitsVisible, togleVisits] = useState(false);
  const [addNewRow, toggleAddNewRow] = useState(false);
  const [state, setState] = useState({ visits: dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.visitsData?JSON.parse(JSON.stringify(dashBoardState.formatedData.visitsData,(k, v) => v === undefined ? null : v)):[]});
  const [newVisit,handleNewVisit] = useState({
    id:'',
    epoch:'',
    visitName:'',
    visitNumber:'',
    month:'',
    week:'',
    day:'',
    folderOID:'',
    folderName:'',
    folderLevelDynamic:''
  });
  const [newRow,handleNewRowAddition] = useState({
    epoch:false,
    visitName:false,
    visitNumber:false,
    month:false,
    week:false,
    day:false,
    folderOID:false,
    folderName:false,
    folderLevelDynamic:false
  });
  const [validNewData,handleValidNewdata] = useState(false);
  const [toggleAddSaveTitle,handletoggleAddSaveTitle] = useState(false);
  /*
    Function name: handleConfirm
    Author:  Harsha Peddula
    Last Updated: 04/05/2020
    Description: Sets the deleteModal to false
    Parameters: id to be deleted
  */
  const handleConfirm = (id) => {
    const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
    let originalVisits= state.visits;
    let status = '';
    let deletedVisit = originalVisits.find(vis => vis.id === id);
    
    deletedVisit['study_code'] = study_code;
    deletedVisit["doc_types"]= "visit_details";
    //dashBoardDispatch({type:'FETCHING',payload:true})
    deleteVisit(deletedVisit)
    .then(res => {
      if(res.data.status === "FAILURE"){
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationDelete.replace('component', 'Visits/Folder'), type : "error", time: new Date()}})
        dashBoardDispatch({type:"SHOWVISITMODAL",payload:{status:true,message:res.data.message}})
      } else {
        for(let key in deletedVisit) {
      if (key === 'editRow' || key === 'validFolderName' || key === 'validFolderOID') {
        delete deletedVisit[key]
      }
    }
      let deletedVisits =originalVisits.filter(visit=>visit.id !== id);
      setState({visits:[...deletedVisits]});
      let reducerData = JSON.parse(JSON.stringify(deletedVisits))
      removeUIFlags(reducerData);
      dashBoardDispatch({type:'DELETEVISITS',payload:deletedVisits})
      let emptyFolderName =deletedVisits.find(el=>el.folderName === '');
      let emptyFolderOID = deletedVisits.find(el=>el.folderOID === '');
      let foldernamesarray= deletedVisits.map(vd=>vd.folderName);
      let folderoidarray=deletedVisits.filter(vd=>{
    if(vd.folderOID.toString().length){
         return vd.folderOID.toString();
    }
    }).map(vd=>vd.folderOID)
      let isfoldernameduplicate=_.uniq(foldernamesarray).length !== foldernamesarray.length
      let isfolderoidduplicate=_.uniq(folderoidarray).length !== folderoidarray.length
      if(emptyFolderName || isfoldernameduplicate || isfolderoidduplicate) {
        status ="red";
      } else if(emptyFolderOID){
        status = "amber";
      } else {
        status = "green";
      }
      dashBoardDispatch({type:'ISVISITSVALID',payload:status});
      dashBoardDispatch({type:'ISASSESSMENTVALID',payload:getIsASValid()})
      //dashBoardDispatch({type:'FETCHING',payload:false})
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.visitDelete, type : "success", class: 'successType', time: new Date()}})
      appDispatch({type : 'ISSTUDYDETAILSVISITVALID',payload:getIsstudydetailsVisitsValid(deletedVisits,dashBoardState.formatedData.studyDetails)})
    }
      })
      .catch(err=> {
        //dashBoardDispatch({type:'FETCHING',payload:false})
      })
      console.log("dashg",dashBoardState)
  }
   /*
    Function name: Reorder
    Author:  Harsha Peddula
    Last Updated: 29/04/2020
    Description: Handles the reordering of the table rows upon drag and drop
    Parameters: list, startIndex, endIndex
  */
  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    dashBoardDispatch({type:'EDITVISITS',payload:result});
    return result;
  };
  /*
    Function name: loadInitalData
    Author:  Harsha Peddula
    Last Updated: 30/04/2020
    Description: Adds a new property isEdit to the object to handel editing of each row clicked.
    Parameters: None
  */
  const loadInitalData = (visits)=> {
    console.log('method called')
    let newVisits = visits.map((visit)=>
      {
        visit["editRow"]=false; 
        // visit["validEpoch"]=false;
        // visit["validVisitName"] = false;
        // visit["validVisitNumber"] = false;
        // visit["validWeek"] = false;
        // visit["validDay"] = false;
        visit["validFolderOID"] = false;
        visit["validFolderName"] = false;
        // visit["validFolderLevelDynamic"] = false;
        if( visit["folderName"] !== "" && visit["visitName"] !== "" && (visit["folderName"] === visit["visitName"]))
        {
          visit["folderName"] = visit["visitName"];
        }if(visit["folderOID"] !== "" && visit["visitNumber"] !== "" && (visit["folderOID"] ===  visit["visitNumber"])) {
            visit["folderOID"] = visit["visitNumber"];
        }
        return visit;
      });
    setState({visits:newVisits});
    //dashBoardDispatch({type:'EDITVISITS',payload:newVisits});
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
  useEffect(()=> {
    if(dashBoardState.formatedData.visitsData) {
      if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData !== state.visits) {
        let visits = JSON.parse(JSON.stringify(dashBoardState.formatedData.visitsData))
        loadInitalData(visits);
      }
    }
    return()=>{}
  },[dashBoardState.formatedData.visitsData])
   /*
    Function name: onDragEnd
    Author:  Harsha Peddula
    Last Updated: 29/04/2020
    Description: Handles the dragend functionality of drag and drop and updating the state
                 with the call to the reorder function
    Parameters: result => the row object
  */
  function onDragEnd(result) {
    let slicedIndex = 0;
    if (!result.destination) {
      return;
    }

    if (result.destination.index === result.source.index) {
      return;
    }
    if(result.destination.index < result.source.index ) {
      slicedIndex = result.source.index;
    } else {
      slicedIndex = result.destination.index;
    }
    const visits = reorder(
      state.visits,
      result.source.index,
      result.destination.index
    );
    const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
    // let slicedData = removeUIFlags(visits.slice(0, slicedIndex +1));
    let slicedData = removeUIFlags(visits);
    let changedVisits = slicedData.map((visit,i) => {
      visit["ordinal"] = i +1; 
      visit["study_code"] =study_code;
      visit["doc_types"]="visit_details";
      return visit});
    //dashBoardDispatch({type:'FETCHING',payload:true})
    updateVisit(changedVisits)
    .then(res => {
      console.log("in visits.js", res.data.etag);
      dashBoardDispatch({type:'EDITVISITS',payload:changedVisits});
    let reslnt = res.data.etag.length;
    for(let i=0; i<=reslnt; i++){
      let respId = res.data.etag[i].id;
      let resEtag = res.data.etag[i]._etag;
      let datId = changedVisits[i].id;
      let datEtag = changedVisits[i]._etag;
      console.log(`Response Etag is: ${resEtag}. Data Etag is: ${datEtag}`);
      if(respId == datId){
        changedVisits[i]._etag = res.data.etag[i]._etag;
      }
    }
      setState({ visits:changedVisits });
      //dashBoardDispatch({type:'FETCHING',payload:false})
    }).catch(err=> dashBoardDispatch({type:'FETCHING',payload:false}))
   
  }
   /*
    Function name: getItemStyle
    Author:  Harsha Peddula
    Last Updated: 29/04/2020
    Description: Helps the row to maintain the styling while dragging
    Parameters: isDragging, draggableStyle
  */
  const getItemStyle = (isDragging, draggableStyle) => ({
    background:isDragging?'lightblue':'',
    display:isDragging?'table':'',
    ...draggableStyle
  })
   /*
    Function name: setEdit
    Author:  Harsha Peddula
    Last Updated: 29/04/2020
    Description: Makes the selected row inline editable
    Parameters: editID
  */
  function setEdit(editId,editStatus){
   const editVisits = state.visits;
   const visitData = dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData && dashBoardState.formatedData.visitsData.find(row => row.id === editId);
   let objIndex = dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData && dashBoardState.formatedData.visitsData.indexOf(visitData);
   let newEditss = editVisits.map(visit => 
      {
        if(visit.id === editId) {
          if(!visit.editRow) {
            visit.editRow = true;
          } else {
          visit.editRow = false; }
        }
        return visit;
      }
      );
      setState({ visits:newEditss });
      if(!isUndefined(editStatus) && editStatus === 'cancel') {
        const rowData = state.visits;
        if(objIndex !== -1) {
          rowData[objIndex] = visitData
        }
        setState({visits:rowData});
        let reducerData = JSON.parse(JSON.stringify(rowData));
        let newData = reducerData.map((data,i) =>{
          if(data.editRow) {
            return data;
          } else {
            return reducerData[i]
          }
        });
        //removeUIFlags(newData);
        dashBoardDispatch({type:'EDITVISITS',payload:newData});
      }
  }
   /*
    Function name: handleChange
    Author:  Harsha Peddula
    Last Updated: 29/04/2020
    Description: Handles the edit of each cell of mulitple rows forming the object
                 and inserting back into the original array, and also the validation of each row
    Parameters: event,data, id
  */
  const handleChange = (e,data,id) => {
    let objKey = '';
    const rowData = state.visits;
    const screeningData = dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData && dashBoardState.formatedData.visitsData;
    const visitData = rowData.find(row => row.id === id);
    visitData[data.name]=data.value;
    if(data.name === "folderName") {
      objKey = "valid"+data.name.replace(data.name.charAt(0),data.name.charAt(0).toUpperCase());
      let isUniqueFolderName = screeningData.find(el => el.folderName.replace(/ +/g,"").toLowerCase() === data.value.replace(/ +/g,"").toLowerCase());
      if(visitData[data.name] === '' || (!isUndefined(isUniqueFolderName)&& isUniqueFolderName.id !== id )) {
          visitData[objKey] = true;
      } else {
        visitData[objKey] = false;
      }
    }
    if(data.name === "folderOID") {
      objKey = "valid"+data.name.replace(data.name.charAt(0),data.name.charAt(0).toUpperCase());
      if(data.value !== '')
      {
      let isUniqueFolderOID = screeningData.find(el => el.folderOID.toString().replace(/ +/g,"").toLowerCase() ===  data.value.replace(/ +/g,"").toLowerCase());
      if((!isUndefined(isUniqueFolderOID)&& isUniqueFolderOID.id !== id )) {
          visitData[objKey] = true;
      } else {
        visitData[objKey] = false;
      }
    }
    }
    let objIndex = rowData.indexOf(visitData);
    if(objIndex !== -1) {
      rowData[objIndex] = visitData
    }
    setState({visits:rowData});
  }
  /*
    Function name: handleChangeSave
    Author:  Harsha Peddula
    Last Updated: 05/05/2020
    Description: Handles the addition of new row
    Parameters: event,data
  */
  const handleChangeSave = (e,{name,value}) => {
    newVisit[name]=value;
    handletoggleAddSaveTitle(true);
    handleNewVisit({...newVisit});
    const screeningData = dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData && dashBoardState.formatedData.visitsData;
    if(name === 'folderName') {
      let isUniqueFolderName = screeningData.find(el => el.folderName.replace(/ +/g,"").toLowerCase() === value.replace(/ +/g,"").toLowerCase());
      console.log(isUniqueFolderName);
      if(newVisit[name] === '' || !(isUndefined(isUniqueFolderName))) {
        newRow[name] = true;
        handletoggleAddSaveTitle(true)
      } else {
        newRow[name] = false;
        handletoggleAddSaveTitle(true)
      }
    }
    if(name === "folderOID") {
      if(value !== '') {
      let isUniqueFolderOID = screeningData.find(el => el.folderOID.toString().replace(/ +/g,"").toLowerCase() === value.replace(/ +/g,"").toLowerCase());
      if((!isUndefined(isUniqueFolderOID))) {
        newRow[name] = true;
        handletoggleAddSaveTitle(true)
      } else {
        newRow[name] = false;
        handletoggleAddSaveTitle(true)
      }
    }
    }
    handleNewRowAddition({...newRow});
    // originalVisits.push(newVisit);
    // setState({visits:originalVisits})
    for(let key in newRow) {
      if(key === 'folderName' || key === 'folderOID') {
      if(newRow[key] === true) {
        handleValidNewdata(false);
        break;
      } else {
        handleValidNewdata(true);
      }
    }
    }
    
  }
   /*
    Function name: handleSave
    Author:  Harsha Peddula
    Last Updated: 5/05/2020
    Description: Handles the addition of new row
    Parameters: event,data
  */
  const handleSave = () => {
    if(validateFields()) {
      //dashBoardDispatch({type:'FETCHING',payload:true})
      let newVisitAdd ={};
      Object.assign(newVisitAdd,newVisit);
      let originalVisits = state.visits;
      newVisitAdd["ordinal"] = originalVisits.length +1;
      const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
      addVisit(newVisitAdd,study_code)
      .then((res)=> {
        if(res.data.status === 'SUCCESS') {
        newVisitAdd.id = res.data.id;
        newVisitAdd.created_on = res.data.created_on;
        newVisitAdd.created_by = res.data.created_by;
        newVisitAdd._etag = res.data.etag[0]['_etag'];
        originalVisits.unshift(newVisitAdd);
        setState({visits:[...originalVisits]});
        dashBoardDispatch({type:'ADDVISIT',payload:originalVisits});
        let emptyFolderOID = originalVisits.find(el=>el.folderOID === '');
        let foldernamesarray= originalVisits.map(vd=>vd.folderName)
        let isfoldernameduplicate=_.uniq(foldernamesarray).length !== foldernamesarray.length
        if(isfoldernameduplicate){
          dashBoardDispatch({type:'ISVISITSVALID',payload:'red'});
        }
        else if(emptyFolderOID) {
          dashBoardDispatch({type:'ISVISITSVALID',payload:'amber'});
        } else {
          dashBoardDispatch({type:'ISVISITSVALID',payload:'green'});
        }
        dashBoardDispatch({type:'ISASSESSMENTVALID',payload:getIsASValid()})
        // toast({
        //   type: 'success',
        //   icon: 'envelope',
        //   title: 'Success Toast',
        //   description:
        //       'Successfully added Assessment',
        //   time: 5000
        // })
        //dashBoardDispatch({type:'FETCHING',payload:false})
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.visitAdd, type : "success", class: 'successType', time: new Date()}})
        appDispatch({type : 'ISSTUDYDETAILSVISITVALID',payload:getIsstudydetailsVisitsValid(originalVisits,dashBoardState.formatedData.studyDetails)})
      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component', 'Visits/Folder'), type : "error", time: new Date()}})

      }
      })
      .catch(err => {
        console.log(err);
       // dashBoardDispatch({type:'FETCHING',payload:false})
      })
      handletoggleAddSaveTitle(false)
      handleValidNewdata(false)
      handleAddReset();
    }
  }
  /*
    Function name: reset
    Author:  Harsha Peddula
    Last Updated: 5/05/2020
    Description: Handles the addition of new row
    Parameters: event,data
  */
  const reset = () => {
    let vis = newVisit;
    for (const key in vis) {
      if(key !== 'editRow' && key !== 'id' &&
      key !== 'validEpoch'  && key !== 'validVisitName' && key !=='validVisitNumber' &&
      key !== 'validWeek' && key !== 'validDay' && key !== 'validFolderOID' && 
      key !== 'validFolderName' && key !== 'validFolderLevelDynamic'
    ) {
        vis[key] = '';
      }
    }
    handleNewVisit({...vis});
  }
  /*
    Function name: validateNewFields
    Author:  Harsha Peddula
    Last Updated: 5/05/2020
    Description: Handles the validation of new fields
    Parameters: event,data
  */
  const validateFields = () => {
    let validity = true;
    for(let key in newRow) {
      if(key === 'folderName') {
      if(newVisit[key] === '') {
        newRow[key] = true;
        validity = false;
      } else {
        newRow[key] = false;
      }
    }
    }
    handleNewRowAddition({...newRow});
    // for(let key in newRow) {
    //   if(newRow[key] === true) {
    //     validity = false;
    //     break;
    //   } else {
    //     validity = true;
    //   }
    // }
    // handleValidNewdata(validity);
    return validity;
  }
  /*
    Function name: handleAddReset
    Author:  Harsha Peddula
    Last Updated: 06/05/2020
    Description: Resets the new row data
    Parameters: None
  */
 const handleAddReset = (e,data) => {
  toggleAddNewRow(!addNewRow);
  if(!visitsVisible && !addNewRow) {
  togleVisits(!visitsVisible)
  }
  for(let key in newRow) {
    newRow[key] = false;
  }
  handletoggleAddSaveTitle(false)
  handleValidNewdata(false)
  reset();
}
const removeUIFlags = (finalData) => {
  finalData.filter(visit => {
     delete  visit.editRow;
    //  delete visit["validEpoch"],
    //  delete visit["validVisitName"],
    //  delete  visit["validVisitNumber"],
    //  delete  visit["validWeek"],
    //  delete visit["validDay"],
    delete  visit["validFolderOID"];
    //  delete visit["validFolderLevelDynamic"]
    delete visit.validFolderName;
    return true;
  });
  return finalData;
}
 /*
    Function name: handleRowEdit
    Author:  Harsha Peddula
    Last Updated: 20/05/2020
    Description: Dispatches edited row to store
    Parameters: visitId
  */
 function handleRowEdit(visitId){
  const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
  //dashBoardDispatch({type:'FETCHING',payload:true})
  const visitsEdited = state.visits;
  const visitEdited = visitsEdited.find(el=>el.id === visitId);
  visitEdited['study_code'] = study_code;
  visitEdited["doc_types"]= "visit_details";
  let originalData = dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData && dashBoardState.formatedData.visitsData;
  let originalIndex = originalData.indexOf(originalData.find(data => data.id === visitId));
  if(originalIndex !== -1) {
    originalData[originalIndex] = visitEdited;
  }
  let status ='';
  for(let key in visitEdited) {
    if (key === 'editRow' || key === 'validFolderName' || key === 'validFolderOID') {
      delete visitEdited[key]
    }
  }
  updateVisit(visitEdited)
  .then(res => {
    if(res.data.status === 'SUCCESS') {
      visitEdited['_etag'] = res.data.etag[0]['_etag'];
      console.log("in visits.js 2 etag",res.data.etag)
    dashBoardDispatch({type:'EDITVISITS',payload:originalData});
    //dashBoardDispatch({type:'FETCHING',payload:false})
    //setEdit(visitId);
    let emptyFolderName =originalData.find(el=>el.folderName === '');
    let emptyFolderOID = originalData.find(el=>el.folderOID === '');
    let foldernamesarray= originalData.map(vd=>vd.folderName)
    let folderoidarray=originalData.filter(vd=>{
    if(vd.folderOID.toString().length){
         return vd.folderOID.toString();
    }
    }).map(vd=>vd.folderOID)
    let isfoldernameduplicate=_.uniq(foldernamesarray).length !== foldernamesarray.length
    let isfolderoidduplicate=_.uniq(folderoidarray).length !== folderoidarray.length
    if(emptyFolderName || isfoldernameduplicate || isfolderoidduplicate) {
      status ="red";
    } else if(emptyFolderOID){
      status = "amber";
    } else {
      status = "green";
     }
     dashBoardDispatch({type:'ISVISITSVALID',payload:status})
     appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.visitEdit, type : "success", class: 'successType', time: new Date()}})
     appDispatch({type : 'ISSTUDYDETAILSVISITVALID',payload:getIsstudydetailsVisitsValid(originalData,dashBoardState.formatedData.studyDetails)})
    } else  if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      } else {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component', 'Visits/Folder'), type : "error", time: new Date()}})

    }
  })
  .catch(err=> {
    console.log(err)
    //dashBoardDispatch({type:'FETCHING',payload:false})
  })
  
 }
 
  return (
    <TopBorderedGrid columns={16}>
      <Grid.Row>
        <Grid.Column width={15}>
        <span  onClick={() => {togleVisits(!visitsVisible);toggleAddNewRow(false); }}>
          <Icon
           // onClick={() => {togleVisits(!visitsVisible);toggleAddNewRow(false); }}
            name={visitsVisible ? "angle up" : "angle down"}
            size="large"
            style={{ color: "#0460a9", cursor: "pointer" }}
            data-cy="visits-angle-down"
          />
          <ComponentSpan 
          //onClick={() => {togleVisits(!visitsVisible);toggleAddNewRow(false); }}
          >Visits / Folders</ComponentSpan>
          </span>
        </Grid.Column>
        {
          dashBoardState.role==Roles.RoleOptions[0].value &&    
          <Grid.Column width={1}>
          <img src = {plus_outline}
            onClick={handleAddReset}
            style={{ width:'25px', cursor: "pointer",marginLeft:'35%' }}
            data-cy="visits-plusicon"
          />
        </Grid.Column>
        }
     
      </Grid.Row>
      {visitsVisible && (
        <Grid.Row>
          <Grid.Column width={16}>
            <DragDropContext onDragEnd={onDragEnd}>
              <div style={{overflowX:'auto'}}>
              <VisitsTable isaddopen={addNewRow.toString()} style={{fontFamily:"Segoe UI Semibold"}}>
                <Table.Header>
                  <Table.Row>
                    <Table.Cell  textAlign="center">
                      <Icon style={{color:'#ffde80'}} name="folder" size="small" />
                    </Table.Cell>
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('epoch')  ?
                      <Table.Cell width={2} textAlign="center" >
                        <StudyDetailsHeading>EPOCH</StudyDetailsHeading>
                      </Table.Cell>:null
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitName')  ?
                      <Table.Cell width={2}  textAlign="center" >
                        <StudyDetailsHeading> Visit name </StudyDetailsHeading>
                      </Table.Cell>:null
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitNumber')  ?
                      <Table.Cell width={2} singleLine  textAlign="center" >
                        <StudyDetailsHeading>Visit number</StudyDetailsHeading>  
                      </Table.Cell>:null
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('month') &&state.visits.filter(visit => visit['month']  !== '').length >0 ?
                      <Table.Cell width={1} textAlign="center" >
                        <StudyDetailsHeading>Month</StudyDetailsHeading> 
                      </Table.Cell>:null
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('week') && state.visits.filter(visit => visit['week']  !== '').length >0 ?
                      <Table.Cell width={1} textAlign="center" >
                        <StudyDetailsHeading>Week</StudyDetailsHeading> 
                      </Table.Cell> :null
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('day')  ?
                      <Table.Cell width={1}  textAlign="center" >
                        <StudyDetailsHeading>Day</StudyDetailsHeading> 
                      </Table.Cell>:null
                    }
                    {state.visits && state.visits.length >0  &&  state.visits[0].hasOwnProperty('folderOID') &&
                      <Table.Cell singleLine width={2} textAlign="center" >
                        <StudyDetailsHeading> Folder OID</StudyDetailsHeading>
                      </Table.Cell>
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('folderName') &&
                      <Table.Cell singleLine width={2} textAlign="center" >
                      <StudyDetailsHeading> Folder name *</StudyDetailsHeading>
                      </Table.Cell>
                    }
                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('folderLevelDynamic') &&
                      <Table.Cell width={4} singleLine textAlign="center" >
                      <StudyDetailsHeading> Folder level Dynamic</StudyDetailsHeading>
                      </Table.Cell>
                    }
                    <Table.Cell />
                    <Table.Cell />
                  </Table.Row>
                </Table.Header>
                <Droppable droppableId="visits">
                  {(provided, snapshot) => (
                    <Ref innerRef={provided.innerRef}>
                      <Table.Body {...provided.droppableProps}>
                        { addNewRow && 
                          <Table.Row >
                            <Table.Cell textAlign="center" >
                              {/* <Icon  style={{color:'#0460a9',cursor:'pointer'}} name="ellipsis vertical" size="small"/> */}
                              <img src={visitdd} alt="dd" style={{color: "#0460a9",cursor: "pointer"}}/>
                            </Table.Cell>
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('epoch')   ? 
                              <Table.Cell width={2} textAlign="center" >
                                <VisitInput  autoComplete="off" iserror={newRow.epoch.toString()} maxLength="255" value={newVisit.epoch} name="epoch" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.epoch && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            }
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitName')   ?
                              <Table.Cell width={2} textAlign="center"> 
                                <VisitInput  autoComplete="off" iserror={newRow.visitName.toString()} maxLength="25"  value={newVisit.visitName} name="visitName" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.visitName && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            } 
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitNumber') ? 
                              <Table.Cell   width={2} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.visitNumber.toString()} maxLength="255"  value={newVisit.visitNumber} name="visitNumber" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.visitNumber && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            }
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('month') &&state.visits.filter(visit => visit['month'] !== '').length >0 ? 
                              <Table.Cell  width={1} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.month.toString()} maxLength="255"  value={newVisit.month} name="week" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.week && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            }
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('week') &&state.visits.filter(visit => visit['week'] !== '').length >0 ? 
                              <Table.Cell  width={1} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.week.toString()} maxLength="255"  value={newVisit.week} name="week" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.week && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            }
                            {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('day')   ? 
                              <Table.Cell width={1} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.day.toString()} maxLength="255"  value={newVisit.day} name="day" focus={addNewRow} onChange={handleChangeSave}/>
                                {/* {newRow.day && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>:null
                            }
                            {state.visits && state.visits.length >0  &&state.visits[0].hasOwnProperty('folderOID') &&
                              <Table.Cell width={2} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.folderOID.toString()} maxLength="255"  value={newVisit.folderOID} focus={addNewRow} name="folderOID" onChange={handleChangeSave} />
                                {/* {newRow.folderOID && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>
                            }
                            {state.visits && state.visits.length >0  &&state.visits[0].hasOwnProperty('folderName') &&
                              <Table.Cell width={2} textAlign="center">
                                <VisitInput autoComplete="off" iserror={newRow.folderName.toString()} maxLength="25"  size="small" value={newVisit.folderName} focus={addNewRow} name="folderName" onChange={handleChangeSave}/>
                                {/* {newRow.folderName && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>
                            }
                            {state.visits && state.visits.length >0  &&state.visits[0].hasOwnProperty('folderLevelDynamic') &&
                              <Table.Cell width={4} textAlign="center" >
                                <VisitInput autoComplete="off" iserror={newRow.folderLevelDynamic.toString()} maxLength="2000" value={newVisit.folderLevelDynamic} focus={addNewRow} onChange={handleChangeSave} name="folderLevelDynamic"/>
                                {/* {newRow.folderLevelDynamic && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                              </Table.Cell>
                            }
                            {/* <Table.Cell textAlign="right">
                              <Icon name="trash alternate" onClick={handleAddReset} style={{color: "#0460a9",cursor: "pointer"}}/>
                            </Table.Cell> */}
                            {/* <Table.Cell singleLine  width={2} textAlign="right">
                              <PrimaryButton disabled={!validNewData} onClick={handleSave}> {toggleAddSaveTitle?'Save':'Add'} </PrimaryButton>
                            </Table.Cell> */}
                            <Table.Cell >
                              {/* <Image src={check} style={{cursor:'pointer'}}  disabled={!validNewData} onClick={handleSave}/> */}
                             <Icon name="check circle outline" size="big" style={{cursor:'pointer',color:'#0460a9'}} onClick={handleSave} disabled={!validNewData} />
                            </Table.Cell>
                            <Table.Cell >
                              <Image src={cross} style={{cursor:'pointer'}} onClick={handleAddReset} />
                            </Table.Cell>
                          </Table.Row>
                        }
                        {state.visits.map((visit, index) => {
                          return (
                            <Draggable
                              draggableId={visit.id.toString()}
                              index={index}
                              key={visit.id}
                              isDragDisabled={dashBoardState.role==Roles.RoleOptions[0].value?false:true}
                            >
                              {(provided, snapshot) => (
                                <Ref innerRef={provided.innerRef}>
                                  <Table.Row
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    key={visit.id}
                                    //isDragging={snapshot.isDragging}
                                    style={getItemStyle(
                                      snapshot.isDragging,
                                      provided.draggableProps.style
                                    )}
                                  >
                                    <Table.Cell style={{background:visit.editRow?'#F7F8F9':''}} textAlign="center">
                                      {/* <Icon style={{color: "#0460a9",cursor: "pointer"}} name="ellipsis vertical" size="small" /> */}
                                      <img src={visitdd} alt="dd" style={{color: "#0460a9",cursor: "pointer"}}/>
                                    </Table.Cell>
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('epoch')   ?  
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}  width={2} textAlign="center">
                                        {!visit.editRow ? visit.epoch : 
                                        <>
                                          <VisitInput 
                                          maxLength="255"
                                          type="text" 
                                          value={visit.epoch} 
                                          name="epoch" 
                                          autoComplete="off"
                                          //iserror ={visit.validEpoch.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)} />
                                          {/* {visit.validEpoch && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell> : null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitName')    ?
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}  width={2} textAlign="center">
                                        {!visit.editRow ? visit.visitName : 
                                        <>
                                        <VisitInput 
                                        maxLength="255"
                                        value={visit.visitName} 
                                        name="visitName" 
                                        autoComplete="off"
                                        //iserror={visit.validVisitName.toString()}
                                        onChange={(e,data)=>handleChange(e,data,visit.id)} 
                                        type="text"  />
                                        {/* {visit.validVisitName && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell>:null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('visitNumber')  ?
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}  width={2}  textAlign="center">
                                        {!visit.editRow  ?visit.visitNumber : 
                                        <>
                                        <VisitInput 
                                        maxLength="255"
                                        value={visit.visitNumber} 
                                        name="visitNumber" 
                                        autoComplete="off"
                                        //iserror={visit.validVisitNumber.toString()}
                                        onChange={(e,data)=>handleChange(e,data,visit.id)} 
                                        type="text"  />
                                        {/* {visit.validVisitNumber && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell>:null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('month')  &&state.visits.filter(visit => visit['month'] !== '').length >0 ?
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}   width={1} textAlign="center">
                                        {!visit.editRow  ?visit.month : 
                                          <>
                                          <VisitInput 
                                          maxLength="255"
                                          value={visit.month}
                                          type="text"
                                          name="month"
                                          autoComplete="off"
                                          //iserror={visit.validWeek.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)} /> 
                                          {/* {visit.validWeek && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                          </>
                                        }
                                      </Table.Cell>:null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('week') &&state.visits.filter(visit => visit['week'] !== '').length >0 ?
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}   width={1} textAlign="center">
                                        {!visit.editRow  ?visit.week : 
                                          <>
                                          <VisitInput 
                                          maxLength="255"
                                          value={visit.week}
                                          type="text"
                                          name="week"
                                          autoComplete="off"
                                          //iserror={visit.validWeek.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)} /> 
                                          {/* {visit.validWeek && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                          </>
                                        }
                                      </Table.Cell>:null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('day')  ?
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}   width={1} textAlign="center">
                                        {!visit.editRow  ? visit.day :  
                                        <>
                                        <VisitInput 
                                          maxLength="255"
                                          value={visit.day}
                                          type="text"
                                          name="day"
                                          autoComplete="off"
                                          //iserror={visit.validDay.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)} /> 
                                          {/* {visit.validDay && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell>:null
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('folderOID') && 
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}  width={2} textAlign="center">
                                        {!visit.editRow  ? visit.folderOID : 
                                        <>
                                        <VisitInput 
                                          maxLength="255"
                                          value={visit.folderOID}
                                          name="folderOID"
                                          autoComplete="off"
                                          iserror={visit.validFolderOID && visit.validFolderOID.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)} />  
                                          {/* {visit.validFolderOID && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell>
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('folderName') &&
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}  width={2} textAlign="center">
                                        { !visit.editRow  ? visit.folderName : 
                                        <>
                                        <VisitInput 
                                          maxLength="255"
                                          value={visit.folderName}
                                          type="text"
                                          name="folderName"
                                          autoComplete="off"
                                          iserror={visit.validFolderName && visit.validFolderName.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)}/>
                                        </>
                                        }
                                      </Table.Cell>
                                    }
                                    {state.visits && state.visits.length >0  && state.visits[0].hasOwnProperty('folderLevelDynamic')&&
                                      <Table.Cell style={{background:visit.editRow?'#F7F8F9':'',wordBreak:'break-word'}}   width={4} textAlign="center">
                                        { !visit.editRow  ? visit.folderLevelDynamic : 
                                        <>
                                        <VisitInput 
                                          maxLength="2000"
                                          value={visit.folderLevelDynamic}
                                          name="folderLevelDynamic"
                                          autoComplete="off"
                                          //iserror={visit.validFolderLevelDynamic.toString()}
                                          onChange={(e,data)=>handleChange(e,data,visit.id)}/>
                                          {/* {visit.validFolderLevelDynamic && <p style={{color:'red',fontSize:'11px'}}>The input is not valid</p>} */}
                                        </>
                                        }
                                      </Table.Cell>
                                    }
                                     {!visit.editRow && dashBoardState.role==Roles.RoleOptions[0].value &&
                                    <Table.Cell>
                                      {/* <Icon name="trash alternate" size="small" onClick={(e,data)=>handleConfirm(e,data,visit.id)} style={{color: "#0460a9",cursor: "pointer"}}/> */}
                                      <Icondelete 
                                        content="Confirm Delete?"
                                        name="trash alternate"
                                        handleDeleteCB={()=>handleConfirm(visit.id)}
                                      />
                                    </Table.Cell> }
                                    {!visit.editRow && dashBoardState.role==Roles.RoleOptions[0].value &&
                                      <Table.Cell >
                                        {/* { !visit.editRow ? */}
                                          <Icon onClick={()=>setEdit(visit.id)} name="pencil" style={{color: "#0460a9",cursor: "pointer"}}/>
                                          {/* : <> */}
                                              {/* <Icon onClick={()=>handleRowEdit(visit.id)} disabled={visit.validFolderName && visit.validFolderName} name="check" style={{color: "#0460a9",cursor: "pointer",paddingTop:'6px',fontSize:'1em'}}/>
                                              <Icon onClick={()=>setEdit(visit.id,'cancel')}  name="times" style={{color: "red",cursor: "pointer",paddingTop:'6px',paddingLeft:'9px',fontSize:'1em'}} /> */}
                                            {/* </> */}
                                        {/* } */}
                                      </Table.Cell>
                                    }
                                    { visit.editRow &&
                                      <Table.Cell style={{background:'#F7F8F9'}}   >
                                        {/* <Image src={check} style={{cursor:'pointer'}} onClick={()=>handleRowEdit(visit.id)} disabled={visit.validFolderName && visit.validFolderName} /> */}
                                        <Icon name="check circle outline" size="big" style={{cursor:'pointer',color:'#0460a9'}} onClick={()=>handleRowEdit(visit.id)} disabled={(visit.validFolderName && visit.validFolderName || visit.validFolderOID && visit.validFolderOID)}/>
                                      </Table.Cell>
                                    }
                                    { visit.editRow &&
                                      <Table.Cell style={{background:'#F7F8F9'}}>
                                        <Image src={cross} style={{cursor:'pointer'}} onClick={()=>setEdit(visit.id,'cancel')} />
                                      </Table.Cell>
                                    }
                                  </Table.Row>
                                </Ref>
                              )}
                            </Draggable>
                          );
                        })}
                        {provided.placeholder}
                      </Table.Body>
                    </Ref>
                  )}
                </Droppable>
              </VisitsTable>
            </div>
            </DragDropContext>
          </Grid.Column>
        </Grid.Row>
      )}
      <DeleteFailureModal status={dashBoardState.showvisitmodal.status} message={dashBoardState.showvisitmodal.message}/>
    </TopBorderedGrid>
  );
}

export default Visits;
