
import React, { useState, useEffect, useLayoutEffect, useContext } from "react";
import {
  Icon,
  Grid,
  Accordion,
  Input,
  Button,
  GridRow, Dropdown,
  GridColumn
} from "semantic-ui-react";
import styled from "styled-components";
import { AppContext } from "../../Store/AppContext";
import ECSMetaDataEditcheckComponent from './ECSMetadataEditcheck';
import PDMetaDataCheckComponent from './pdMetaDataCheck';
import CustomFunctions from "./CustomFunctions";
import Roles from "../../Utils/Roles.json"
import {addData} from '../../Services/ECSServices';

const StyledButtonAdd = styled(Button)`
  &&&&{
      background-color: #0460A9;
      margin-left: 50%;
      margin-top: 10%;
      position: relative;
  }
  `;

  const PencilIcon = styled(Icon)`
      color: #0460a9;
      cursor: pointer;
  `;

export default function MetaData(props) {
  const { appState, appDispatch } = useContext(AppContext);
  const [editECSfields, setEditECSFields] = useState(false);
  const [editPDfields, setEditPDFields] = useState(false);
  const [alsCheckName,setALSCheckName] = useState();
  const [ecsmetadata, setECSMetadata] = useState(props.ecsmetadata.ecs_metadata || {});
  const [activeIndex, setactiveIndex] = useState(0);
  const [ecsshowPencil, setecsshowPencil] = useState(false)
  const [pdshowPencil, setpdshowPencil] = useState(false)
  //const appdata = JSON.parse(localStorage.getItem('ecsdata'));
  const [disableAddButton, setdisableAddButton] = useState(false)
 useEffect(() => {
   if(props.ecsmetadata && props.ecsmetadata.als_metadata && 
     props.ecsmetadata.als_metadata.Check_info &&  
     props.ecsmetadata.als_metadata.Check_info.CheckName) {
        setALSCheckName(props.ecsmetadata.als_metadata.Check_info.CheckName);
   } else {
     setALSCheckName("");
   }
  //handle user parameter value
  if(ecsmetadata.Edit_checks.user_parameter_modified == "" || ecsmetadata.Edit_checks.user_parameter_modified == "N/A"
    || ecsmetadata.Edit_checks.user_parameter_modified == "NA") {
      ecsmetadata.Edit_checks.user_parameter_modified = "NA";
    }
  setECSMetadata(ecsmetadata);
  console.log("after refactoring",ecsmetadata);
 });
  const handleEdit = (event, key) => {
    event.stopPropagation();
    //document.getElementById('pencil').style.backgroundColor = 'blue';
    if (key.from === "ecs") {
       setEditECSFields(!editECSfields);
       setecsshowPencil(false)
       }
    if (key.from === "pdcheck") { 
      setEditPDFields(!editPDfields);
      setpdshowPencil(false)
     }

  }

  const objectToMerge = (value) => {
    console.log("inside metadata",value);
    //if (value.validation_name !== "") {
      props.ecsmetadata.ecs_metadata = value;
      setECSMetadata(props.ecsmetadata.ecs_metadata)
   // } else {
      //setdisableAddButton(true)
//}

  }
  const cfobjectToMerge = (value, index) => {
    props.ecsmetadata.ecs_metadata.Custom_function[index] = value;
    setECSMetadata(props.ecsmetadata.ecs_metadata)
  }
  const pdObjectToMerge = (value) => {
    props.ecsmetadata.ecs_metadata['PD_Specs'] = value;
    setECSMetadata(props.ecsmetadata.ecs_metadata)
  }

  const handleAdd = (trackingdata,keyValue) => {
   // console.log(props);
  //  console.log(props.data, 'kdata');
    let commentArray=[];
    for( var i=0; i<trackingdata.length; i++){
      let currEle = trackingdata[i];
      let emptyValue= currEle.value == "" ?'""'  :currEle.value
      let key = currEle.key;
      const KeysMap = {
        "validation_name": "Validation Name",
        "form_oid": "FormOID",
        "form_name": "FormName",
        "user_requirement": "User Requirement",
        "check_type": "Check Type",
        "query_field": "Query Field",
        "edit_check_category": "Edit Check Category",
        "user_parameter_modified": "User Parameter Modified",
        "check_action": "Check Action",
        "special_instructions": "Special Instructions",
        "edit_check_message": "Edit Check Message",
        "requires_response": "Requires Response",
        "requires_manual_close":"Requires Manual Close",
        "marking_group" : "Marking Group",
        "Validation Name for Custom function":"Validation Name",
        "PDIdentificationMethod":"PD Identification method",
        "PDShortDescription" : "PD Short Description",
        "ProtocolDeviationTermforreporting":"Protocol Deviation Term for Reporting",
        "PDIdentifier":"PD Identifier",
        "ProtocolDeviationCodedTerm":"Protocol Deviation Coded Term",
        "ProtocolVisitNumberDescription":"Protocol Visit Number Description",
        "RequirementofMedicalReview":"Requirement of Medical Review",
        "Blinded":"Blinded",
        "PDObsolete":"PD Obsolete"
      }
    let updatedKey =  KeysMap[key];
    let currentComment = "";
    if(currEle.type === undefined && currEle.validationName === undefined) {
       currentComment = `In  ${currEle.from}, ${updatedKey} updated from '${currEle.oldval}' to '${emptyValue}'`
    }
    else if(currEle.oldval !== "") {
       currentComment = `In  ${currEle.type}: ${currEle.validationName}, ${updatedKey} updated from '${currEle.oldval}' to '${emptyValue}'`
    } else {
      currentComment = `In ${currEle.type}: ${currEle.validationName}, ${updatedKey}  updated from '' to '${emptyValue}'`
    }
    
    //  let currentComment  = `${currEle.key} in ${currEle.from} updated from ${currEle.oldval} to ${emptyValue}`
      commentArray.push({
        "study_code": appState.studyCode != undefined ?  appState.studyCode : appState.ecs_data.study_code,
        doc_types: "comments",
        cart_item_id: props.data.id,
        comment_type: "ECS" , 
        comment_description: currentComment,
        is_task: true,
        user_id: appState.userdetails.displayName,
        user_role:appState.user_role,
        label_name: typeof appState.label_name != 'undefined' ? appState.label_name : "",
        cart_label_id: typeof appState.cart_label_id != 'undefined' ? appState.cart_label_id :"",
        date: Date.now()
        
      })
    }
    // console.log(commentArray.length,commentArray, 'kcomment');
    if(commentArray.length > 0) {
    addData(commentArray).then((res) => {
      //comment["id"] = res.data.id
     // let commentFinal = individualComment;
     // console.log("here at iterable", commentFinal, individualComment)
     // let ic = individualComment;
     // handleTextArea("");
     // handleTask(false);
     for( var i=0, len=commentArray.length; i<len; i++){
        commentArray[i].created_by = res.data.created_by;
        commentArray[i].created_on = res.data.created_on;
        commentArray[i].etag = res.data.etag[0]['_etag'];
     }
      props.updateComments(commentArray.length);
     // ic.unshift(comment)
      ///handleIndivialComments([...ic]);
      appDispatch({type:'ECSPageCountAdd' , payload:{'page_cmt_count':commentArray.length, 'page_cart_count':0}})
      appDispatch({type:'ECSCheckCommentAdd' , payload:{'check_cmt_count':commentArray.length}})
    });
    
    setEditECSFields(!editECSfields);
  }
  props.saveEditECSData(props.ecsmetadata, keyValue);
}

  const handlecustomfunctionAdd = (value, index) => {
    props.saveEditECSData(props.ecsmetadata, 'Customfunction')
  }
  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
    if (newIndex == -1) {
      setpdshowPencil(false)
    }else{
      if(!editPDfields){
        setpdshowPencil(true)
      }
      
    }
  })
const handleECSTitleClick = ( (e, titleProps) =>{
  const index = titleProps.index;
  const newIndex = activeIndex === index ? -1 : index;
  setactiveIndex(newIndex);
  if (newIndex == -1) {
    setecsshowPencil(false)
  }else{
    if(!editECSfields){
      setecsshowPencil(true)
    }
   
  }
}) 

  const options = [
    { 'key': 'yes', 'text': 'Yes', 'value': 'yes' },
    { 'key': 'no', 'text': 'No', 'value': 'no' }
  ]
  const EcsMeta = (ecsmetadata && typeof ecsmetadata.Edit_checks != 'undefined') ?
  <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
    <Accordion.Title active={activeIndex === 1} index={1} style={{ 'color': '#0460A9', minHeight:'30px',wordBreak: 'break-all' }} from="ecs" onClick={handleECSTitleClick} >
    <b>{ecsmetadata.Edit_checks.validation_name === '' && props.data.cart_source === 'custom'? 'Custom Edit Check': ecsmetadata.Edit_checks.validation_name}</b>
      <div style={{ float: "right" }}>
        {ecsshowPencil === true && props && props.role && (props.role===Roles.RoleOptions[0].value) ?
          <PencilIcon id="pencil" name="pencil" from="ecs" onClick={handleEdit} />
          : ""
        }
        <Icon name='dropdown' />
      </div>

    </Accordion.Title>
    <Accordion.Content active={activeIndex === 1} index={1}>
      <div style={{ marginTop: "20px" }}>
        <ECSMetaDataEditcheckComponent alsName={alsCheckName} editfields={editECSfields} datamerge={objectToMerge} data={ecsmetadata.Edit_checks} addEcsdata={handleAdd} totalData = {ecsmetadata} type = {props.data.cart_source} checkType = {Object.keys(ecsmetadata.PD_Specs).length > 0? 'PDcheck': 'other'} />
        
      </div>
    </Accordion.Content>
  </Accordion>
  : '';
  const PdData = (ecsmetadata && typeof ecsmetadata.PD_Specs != 'undefined' && Object.keys(ecsmetadata.PD_Specs).length > 0) ?
  <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
    <Accordion.Title active={activeIndex === 2} index={2} style={{ 'color': '#0460A9', minHeight:'30px' }} from="pdcheck" onClick={handleTitleClick} >
      <b>PD Check MetaData</b>
      <div style={{ float: "right" }}>
        {pdshowPencil === true && props && props.role && (props.role===Roles.RoleOptions[0].value) ?
          <PencilIcon id="pencil" name="pencil" from="pdcheck" onClick={handleEdit} />
          : ""
        }
        <Icon name='dropdown' style={{ 'float': 'right' }} />
      </div>

    </Accordion.Title>
    <Accordion.Content active={activeIndex === 2} index={2}>

      <div style={{ marginTop: "20px" }}>
        <PDMetaDataCheckComponent editfields={editPDfields} datamerge={pdObjectToMerge} data={ecsmetadata.PD_Specs} addEcsdata={handleAdd}/>

        
      </div>
    </Accordion.Content>
  </Accordion>
  : '';
        /* Container Toggling */ 
  let PreviewData = Object.keys(ecsmetadata.PD_Specs).length > 0 ?  [PdData, EcsMeta] : [EcsMeta, PdData]; 
        
  return (
    <React.Fragment>
    {PreviewData}
     {/* {typeof ecsmetadata.Custom_function !== 'undefined' && ecsmetadata.Custom_function.length > 0 ?
        ecsmetadata.Custom_function.map((item, index) => {
          return (
            <CustomFunctions data={item} index={index} datamerge={cfobjectToMerge} ecsmetadata={ecsmetadata} handlecustomfunctionAdd={handlecustomfunctionAdd}  role = {props.role} addEcsdata={handleAdd}/>
          )
        })
        : ""}*/}



    </React.Fragment>

  );
}
