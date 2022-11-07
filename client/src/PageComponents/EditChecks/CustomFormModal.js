import React, { useState, useEffect, useContext } from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,
  Label,
  GridRow
} from "semantic-ui-react";
import Post from "../../Store/demographics.json";
import styled from "styled-components";
import PDCheckForm from "./PDCheckForm";
import { defaultEditCheckData } from './constants';
import { addECSRecommendations,getQueryFieldsData } from "../../Services/ECSServices";
import { AppContext } from "../../Store/AppContext";
import messages from '../../Utils/messages.json';
import ECSData from '../../Utils/EcsConfig.json';
const StyledButtonAdd = styled(Button)`
&&&&{
    background-color: #0460A9;
    margin-left: 30px;
}
`;

const StyledButton = styled(Button)`
  color: white;
`;

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    margin-left: 400px;
    padding-top: 10px;
    padding-right: 450px;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
  cursor: pointer;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;

const ModalHeading = styled.h4`
  font-weight: 900;
  padding-left: 15px;
  padding-top: 10px;
  text-align: left;
`;

const StyledForm = styled(Form)`
  text-align:left;
  padding: 0px 15px 0px 15px;
  &.ui.form .field>label {
      padding: 3% 0%;
  }
`;

const StyledGrid = styled(Grid)`
  justify-content:center;
`;

const StyledLabel = styled(Label)`
  &&&&{
    background: none;
    color: #0460A9;
    cursor: pointer;
    display: flex;
    justify-content: end;
    padding: 2%;
    word-spacing: 1px;
  }
`;

export default function CustomFormModal(props) {
  const intialstate = defaultEditCheckData;
  const { appState, appDispatch } = useContext(AppContext);
  //const appdata = JSON.parse(localStorage.getItem('ecsdata'))
  const [showForm, setShowForm] = useState(false);
  const [checkdata, setcheckdata] = useState(intialstate)
  const [errorState, seterrorState] = useState(false);
  const [uniqueNameError, setuniqueNameError] = useState(false)
  const [showRequirementMessage, setshowRequirementMessage] = useState(false);
  const [deviationValue, setDeviationValue] = useState('');
  const NAOptions = [
    {'key':'NA','text':'NA','value':'NA'}
  ];
  const [upmOptions, setUpmOptions] = useState(NAOptions);
    const checkTypes = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Global standard', 'text': 'Global Standard', 'value': 'Global standard' },
    { 'key': 'Global flexible', 'text': 'Global Flexible', 'value': 'Global flexible' },
    { 'key': 'Study specific', 'text': 'Study Specific', 'value': 'Study specific' },
    { 'key': 'Therapeutic area standard', 'text': 'Therapeutic Area Standard', 'value': 'Therapeutic area standard' },
    { 'key': 'Therapeutic area flexible', 'text': 'Therapeutic Area Flexible', 'value': 'Therapeutic area flexible' }
  ]
   const [checkTypeOptions,setCheckTypeOptions] = useState(checkTypes); 
    const checkActions = [
    { 'key': 'Open Query', 'text': 'Open Query', 'value': 'Open Query' },
    { 'key': 'Merge Matrix', 'text': 'Merge Matrix', 'value': 'Merge Matrix' },
    { 'key': 'Add Matrix', 'text': 'Add Matrix', 'value': 'Add Matrix' },
    { 'key': 'Add Form', 'text': 'Add Form', 'value': 'Add Form' },
    { 'key': 'Set Dynamic Search List', 'text': 'Set Dynamic Search List', 'value': 'Set Dynamic Search List' },
    { 'key': 'Set DataPoint', 'text': 'Set DataPoint', 'value': 'Set DataPoint' },
    { 'key': 'Set Datapoint Visible', 'text': 'Set Datapoint Visible', 'value': 'Set Datapoint Visible' },
    { 'key': 'Set Non Conformant', 'text': 'Set Non Conformant', 'value': 'Set Non Conformant' },
    { 'key': 'Set Subject Status', 'text': 'Set Subject Status', 'value': 'Set Subject Status' },
    { 'key': 'Set Subject Name', 'text': 'Set Subject Name', 'value': 'Set Subject Name' },
    { 'key': 'Send Message', 'text': 'Send Message', 'value': 'Send Message' },
    { 'key': 'Update Form Name', 'text': 'Update Form Name', 'value': 'Update Form Name' },
    { 'key': 'Update Folder Name', 'text': 'Update Folder Name', 'value': 'Update Folder Name' },
    { 'key': 'Set Time Zero', 'text': 'Set Time Zero', 'value': 'Set Time Zero' },
    { 'key': 'Set Time Forward', 'text': 'Set Time Forward', 'value': 'Set Time Forward' },
    { 'key': 'Add Comment', 'text': 'Add Comment', 'value': 'Add Comment' },
    { 'key': 'Add Deviation', 'text': 'Add Deviation', 'value': 'Add Deviation' },
    { 'key': 'Place Sticky', 'text': 'Place Sticky', 'value': 'Place Sticky' },
    { 'key': 'Requires Review', 'text': 'Requires Review', 'value': 'Requires Review' }
    , { 'key': 'Requires Verification', 'text': 'Requires Verification', 'value': 'Requires Verification' }
    , { 'key': 'Set Secondary Subject Name', 'text': 'Set Secondary Subject Name', 'value': 'Set Secondary Subject Name' }
    , { 'key': 'Set Form Requires Signature', 'text': 'Set Form Requires Signature', 'value': 'Set Form Requires Signature' }
    , { 'key': 'Set Folder Requires Signature', 'text': 'Set Folder Requires Signature', 'value': 'Set Folder Requires Signature' }
    , { 'key': 'Set Subject Requires Signature', 'text': 'Set Subject Requires Signature', 'value': 'Set Subject Requires Signature' },
    { 'key': 'Set Site Information', 'text': 'Set Site Information', 'value': 'Set Site Information' },
    { 'key': 'Unique Subject Name', 'text': 'Unique Subject Name', 'value': 'Unique Subject Name' },
    { 'key': 'Mark Activity Complete', 'text': 'Mark Activity Complete', 'value': 'Mark Activity Complete' }
  ]
 
 const [checkActionOptions,setCheckActionOptions] = useState(checkActions);
 const markingGroup = [
    {'key':'','text':'','value':''},
     {'key':'Site from System','text':'Site from System','value':'Site from System'},
     {'key':'DM from System','text':'DM from System','value':'DM from System'},
     {'key':'FM from System','text':'FM from System','value':'FM from System'},
     {'key':'SDP from System','text':'SDP from System','value':'SDP from System'},
     {'key':'Site from Field Monitor','text':'Site from Field Monitor','value':'Site from Field Monitor'},
     {'key':'Site from Data Manager','text':'Site from Data Manager','value':'Site from Data Manager'},
     {'key':'Site from Medical Review','text':'Site from Medical Review','value':'Site from Medical Review'},
     {'key':'Site from Clinical Review','text':'Site from Clinical Review','value':'Site from Clinical Review'}
 ];
 const [markingGroupOptions, setMarkingGroupOptions] = useState(markingGroup);
  const requiresResponse = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
    { 'key': 'N', 'text': 'N', 'value': 'N' }
  ];
  const [requiresResponseOptions,setRequiresResponseOptions] = useState(requiresResponse);
  const editCheckCategory = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Edit check', 'text': 'Edit Check', 'value': 'Edit check' },
    { 'key': 'Derivation', 'text': 'Derivation', 'value': 'Derivation' },
    { 'key': 'Dynamic', 'text': 'Dynamic', 'value': 'Dynamic' },
    { 'key': 'Custom Function', 'text': 'Custom Function', 'value': 'Custom Function' },
    { 'key': 'eSAE', 'text': 'eSAE', 'value': 'eSAE' }
  ]
  const [editCheckCategoryOptions, setEditCheckCategoryOptions] = useState(editCheckCategory);
  const manualClose = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
    { 'key': 'N', 'text': 'N', 'value': 'N' }
  ];
  const [manualCloseOptions,setManualCloseOptions] = useState(manualClose);
 const emptyOptions = [
   {'key':'','text':'','value':''}
 ]
 const [queryFieldOptions,setQueryFieldOptions] = useState([]);
 useEffect(() => {
   if(!showForm) {
      checkdata.preview_data.ecs_metadata.PD_Specs = {};
   }
 })
  const handlePDForm = () => {
    const data ={
      "PDIdentificationMethod": "",
      "PDShortDescription": "",
      "ProtocolDeviationTermforreporting": "",
      "PDIdentifier": "",
      "ProtocolDeviationCodedTerm": "",
      "ProtocolVisitNumberDescription": "",
      "RequirementofMedicalReview": "",
      "Blinded": "",
      "PDObsolete": ""
    }
    checkdata.preview_data.ecs_metadata.PD_Specs = data
      if(!showForm) {
        // let data = {
        //   "check_action":"Open Query"
        // };
        //setcheckdata({...checkdata,...data});
      setCheckTypeOptions([
        { 'key': 'Study specific', 'text': 'Study Specific', 'value': 'Study specific' }
      ]);
      // setCheckActionOptions([
      //   {  'key': 'Open Query', 'text': 'Open Query', 'value': 'Open Query' }
      // ]);
      setEditCheckCategoryOptions([
              { 'key': '', 'text': '', 'value': '' },
              { 'key': 'Edit check', 'text': 'Edit Check', 'value': 'Edit check' },
              { 'key': 'Derivation', 'text': 'Derivation', 'value': 'Derivation' },
              { 'key': 'Dynamic', 'text': 'Dynamic', 'value': 'Dynamic' },
              { 'key': 'Custom Function', 'text': 'Custom Function', 'value': 'Custom Function' }
      ]);
    } else {
      let data = {
          "check_action":""
        };
        setcheckdata({...checkdata,...data});
      checkdata.preview_data.ecs_metadata.PD_Specs = {};
      setCheckTypeOptions([
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Global standard', 'text': 'Global Standard', 'value': 'Global standard' },
    { 'key': 'Global flexible', 'text': 'Global Flexible', 'value': 'Global flexible' },
    { 'key': 'Study specific', 'text': 'Study Specific', 'value': 'Study specific' },
    { 'key': 'Therapeutic area standard', 'text': 'Therapeutic Area Standard', 'value': 'Therapeutic area standard' },
    { 'key': 'Therapeutic area flexible', 'text': 'Therapeutic Area Flexible', 'value': 'Therapeutic area flexible' }
      ]);
    setEditCheckCategoryOptions([
            { 'key': '', 'text': '', 'value': '' },
            { 'key': 'Edit check', 'text': 'Edit Check', 'value': 'Edit check' },
            { 'key': 'Derivation', 'text': 'Derivation', 'value': 'Derivation' },
            { 'key': 'Dynamic', 'text': 'Dynamic', 'value': 'Dynamic' },
            { 'key': 'Custom Function', 'text': 'Custom Function', 'value': 'Custom Function' },
            { 'key': 'eSAE', 'text': 'eSAE', 'value': 'eSAE' }
    ]);
 
      setCheckActionOptions([
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Open Query', 'text': 'Open Query', 'value': 'Open Query' },
    { 'key': 'Merge Matrix', 'text': 'Merge Matrix', 'value': 'Merge Matrix' },
    { 'key': 'Add Matrix', 'text': 'Add Matrix', 'value': 'Add Matrix' },
    { 'key': 'Add Form', 'text': 'Add Form', 'value': 'Add Form' },
    { 'key': 'Set Dynamic Search List', 'text': 'Set Dynamic Search List', 'value': 'Set Dynamic Search List' },
    { 'key': 'Set DataPoint', 'text': 'Set DataPoint', 'value': 'Set DataPoint' },
    { 'key': 'Set Datapoint Visible', 'text': 'Set Datapoint Visible', 'value': 'Set Datapoint Visible' },
    { 'key': 'Set Non Conformant', 'text': 'Set Non Conformant', 'value': 'Set Non Conformant' },
    { 'key': 'Set Subject Status', 'text': 'Set Subject Status', 'value': 'Set Subject Status' },
    { 'key': 'Set Subject Name', 'text': 'Set Subject Name', 'value': 'Set Subject Name' },
    { 'key': 'Send Message', 'text': 'Send Message', 'value': 'Send Message' },
    { 'key': 'Update Form Name', 'text': 'Update Form Name', 'value': 'Update Form Name' },
    { 'key': 'Update Folder Name', 'text': 'Update Folder Name', 'value': 'Update Folder Name' },
    { 'key': 'Set Time Zero', 'text': 'Set Time Zero', 'value': 'Set Time Zero' },
    { 'key': 'Set Time Forward', 'text': 'Set Time Forward', 'value': 'Set Time Forward' },
    { 'key': 'Add Comment', 'text': 'Add Comment', 'value': 'Add Comment' },
    { 'key': 'Add Deviation', 'text': 'Add Deviation', 'value': 'Add Deviation' },
    { 'key': 'Place Sticky', 'text': 'Place Sticky', 'value': 'Place Sticky' },
    { 'key': 'Requires Review', 'text': 'Requires Review', 'value': 'Requires Review' }
    , { 'key': 'Requires Verification', 'text': 'Requires Verification', 'value': 'Requires Verification' }
    , { 'key': 'Set Secondary Subject Name', 'text': 'Set Secondary Subject Name', 'value': 'Set Secondary Subject Name' }
    , { 'key': 'Set Form Requires Signature', 'text': 'Set Form Requires Signature', 'value': 'Set Form Requires Signature' }
    , { 'key': 'Set Folder Requires Signature', 'text': 'Set Folder Requires Signature', 'value': 'Set Folder Requires Signature' }
    , { 'key': 'Set Subject Requires Signature', 'text': 'Set Subject Requires Signature', 'value': 'Set Subject Requires Signature' },
    { 'key': 'Set Site Information', 'text': 'Set Site Information', 'value': 'Set Site Information' },
    { 'key': 'Unique Subject Name', 'text': 'Unique Subject Name', 'value': 'Unique Subject Name' },
    { 'key': 'Mark Activity Complete', 'text': 'Mark Activity Complete', 'value': 'Mark Activity Complete' }
  ])
    }
    setShowForm(!showForm);
    setDeviationValue(''); 
  }
  const setupmClick = (e, fieldval) => {
    setUpmOptions([
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
    { 'key': 'N', 'text': 'N', 'value': 'N' }
  ]);
  }
  const setfeildValue = (e, feildval) => {
    if(feildval.name === "FormName") {
      checkdata.FieldOID = [];
      let formOIDData = {
        ["FormOID"]:formMap[feildval.value]
      }
      setcheckdata({ ...checkdata, ...formOIDData })
     checkdata.FormOID = formMap[feildval.value];
      if(appState.queryfields)
      {
        setQueryFieldValue(checkdata.FormOID);
      } else {
        getQueryFields();
      }
     checkdata.preview_data.ecs_metadata['Edit_checks'].form_cart_item_id = CartItemMap[feildval.value];
    }
    
   if (feildval.name === "CheckName") {
      let isSameValue = false;
      let validName = feildval.value.toLowerCase().trim();
      if(props.selecteddata.length > 0){
      props.selecteddata.map(item => {
        let name = item.item_type === "check" ?  item.CheckName.toLowerCase() : item.DerivationName.toLowerCase; 
       name = name === undefined ? '':name.toLowerCase().trim(); 
      let alsname = (item.item_type === "check" && item.preview_data.als_metadata.Check_info !== undefined) ?  item.preview_data.als_metadata.Check_info.CheckName : item.DerivationName; 
      alsname = alsname === undefined?'':alsname.toLowerCase().trim(); 
      let ecsmetadataname = (item.item_type === "check" && item.preview_data.ecs_metadata.Edit_checks !== undefined) ?  item.preview_data.ecs_metadata.Edit_checks.validation_name : item.DerivationName; 
      ecsmetadataname = ecsmetadataname === undefined?'':ecsmetadataname.toLowerCase().trim(); 

      if ( ((name === validName) || alsname === validName || ecsmetadataname === validName) && validName !== '') {
          isSameValue = true
        }
      })
      { isSameValue ? setuniqueNameError(true) : setuniqueNameError(false) }
      } else {
        setuniqueNameError(false)
      }
    }
    if(feildval.name === "query_field") {
      console.log(feildval,"query field");
      const fields = feildval.options;
      
      for(let i=0;i<fields.length;i++) {
          if(fields[i].value === feildval.value[feildval.value.length-1]) {
            checkdata.FieldOID.push(fields[i].key);
          }
      }
    }

    if(feildval.name === "check_type" && feildval.value != "Global flexible"){
      setUpmOptions([
    { 'key': 'NA', 'text': 'NA', 'value': 'NA' }
  ]);
    }
    if(feildval.name === "edit_check_category") {
        if(feildval.value.toLowerCase() === "edit check") {
          setCheckActionOptions(ECSData.CheckActionsWithECEditCheck);
        } else if(feildval.value.toLowerCase() === "dynamic") {
          setCheckActionOptions(ECSData.CheckActionsWithECDynamic);
        }else if(feildval.value.toLowerCase() === "derivation") {
          setCheckActionOptions(ECSData.CheckActionsWithECDerivation);
        } else {
          setCheckActionOptions(ECSData.checkActions);
        }
    }
    if(feildval.name === "check_action") {
      if(!feildval.value.includes("Open Query")) {
          checkdata.requires_response = "";
          checkdata.requires_manual_close = "";
          checkdata.edit_check_message = "";
          checkdata.marking_group = "";
          setcheckdata(checkdata);
      }
    }
   // let trimmedValue = feildval.value.replace(/[^\w\s]/gi, "")
    const data = {
      [feildval.name]: feildval.value
    }
    setcheckdata({ ...checkdata, ...data })
    console.log("check data", JSON.stringify(checkdata));
}
const getQueryFields = () => {
  
  if(appState.queryfields){
     setQueryFieldValue((checkdata.FormOID === "")? formMap[props.formName]:checkdata.FormOID);
  }
//    else {
//     const formOIDData = {
//           "study_code": appState.studyCode
//     }
//     getQueryFieldsData(formOIDData).then(res => {
//   if(res && res.data && res.data.status.toLowerCase() === 'success') {

//     appDispatch({type: "QueryFields", payload:res.data.result})
//     setQueryFieldValue((checkdata.FormOID === "")? formMap[props.formName]:checkdata.FormOID);
//   }
  
    
// });
//   }
  
}
// getQueryFields();
const setQueryFieldValue = (feildval) => {
  
  if(appState.queryfields) {
    try {
    const formOIDsmappingList = Object.values(appState.queryfields[0]["formoid"]);
       const QFoptions =  formOIDsmappingList.filter(x=> x[feildval]);
       if(QFoptions.length > 0){
       const QFoptionsArray = QFoptions[0][feildval];
       const QFSelectoptions = [];
       QFSelectoptions.push({'key':'','text':'','value':''});
       QFoptionsArray.map( option =>{
          QFSelectoptions.push({'key':option.FieldOID,'text':option.PreText,'value':option.PreText});
       });
       console.log(QFSelectoptions);
       setQueryFieldOptions(QFSelectoptions);
       } else {
         const QFSelectoptions = [];
       QFSelectoptions.push({'key':'','text':'','value':''});
       setQueryFieldOptions(QFSelectoptions);
       }
    } catch(err) {
      const QFSelectoptions = [];
       QFSelectoptions.push({'key':'','text':'','value':''});
       setQueryFieldOptions(QFSelectoptions);
    }
  }
 
}

  const clearallData = () => {
    setShowForm(false)
   // setcheckdata(intialstate);
    let emptyData = {
      "FormOID":''
    };
    checkdata.preview_data.ecs_metadata['Edit_checks'].form_cart_item_id = "";
    setcheckdata({...intialstate,...emptyData});

    setDeviationValue('');
    setuniqueNameError(false)
  }
  const addCustomCheck = () => {
    checkdata['study_code'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.study_code : '';
    checkdata["FormOID"] = (checkdata.FormOID === "") ? formMap[props.formName]:checkdata.FormOID;
    if(checkdata.FormOID === 'custom') {
      checkdata.FormOID = '';
    }
    if(checkdata.FormName === "") {
      checkdata["FormName"] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.DraftFormName : ''
    }
    // TODO need to change this to drive from object
    checkdata.preview_data.ecs_metadata['Edit_checks'].validation_name = checkdata.CheckName.trim()
    checkdata.preview_data.ecs_metadata['Edit_checks'].user_requirement = checkdata.User_requirement.trim()
    checkdata.preview_data.ecs_metadata['Edit_checks'].check_action = [];
    checkdata.preview_data.ecs_metadata['Edit_checks'].check_action.push(checkdata.check_action);
    checkdata.preview_data.ecs_metadata['Edit_checks'].special_instructions = checkdata.special_instructions
    checkdata.preview_data.ecs_metadata['Edit_checks'].query_field = checkdata.query_field === undefined ? "" : checkdata.query_field;
    // if(checkdata.FieldOID.length > 0) {
    //   checkdata.FieldOID[0]= checkdata.query_field
    // } else{
    //  checkdata.FieldOID = checkdata.query_field;
    //}
    checkdata.preview_data.ecs_metadata['Edit_checks'].edit_check_category = checkdata.edit_check_category
    checkdata.preview_data.ecs_metadata['Edit_checks'].user_parameter_modified =checkdata.user_parameter_modified
    checkdata.preview_data.ecs_metadata['Edit_checks'].requires_response = checkdata.requires_response
    checkdata.preview_data.ecs_metadata['Edit_checks'].requires_manual_close = checkdata.requires_manual_close
    checkdata.preview_data.ecs_metadata['Edit_checks'].marking_group = checkdata.marking_group
    checkdata.preview_data.ecs_metadata['Edit_checks'].edit_check_message = checkdata.edit_check_message.trim();
    checkdata.preview_data.ecs_metadata['Edit_checks'].check_type = "Study specific"
    checkdata.preview_data.ecs_metadata['Edit_checks'].form_oid = checkdata.FormOID;
    checkdata.preview_data.ecs_metadata['Edit_checks'].form_name = (checkdata.FormName === "") ? props.formName:checkdata.FormName;
    
    checkdata['cart_label_name'] = appState.label_name;
    checkdata['cart_label_id'] = appState.cart_label_id;
    checkdata['form_parent_study'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : ''
    checkdata['cart_item_id'] = props.parentCartId;
    checkdata['assessment_id'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
    checkdata['study_version'] = appState.protocolversion;
    if(checkdata.preview_data.ecs_metadata['Edit_checks'].form_cart_item_id === "") {
      checkdata.preview_data.ecs_metadata['Edit_checks'].form_cart_item_id = CartItemMap[checkdata.FormName];
    }
     console.log("form cart item id",checkdata.preview_data.ecs_metadata['Edit_checks'].form_cart_item_id);
    console.log("whole custom check data", checkdata);
    addECSRecommendations(checkdata).then(res => {
      if(res.data.status === 'SUCCESS') {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.CustomCheckadd, type : "success",  time: new Date()}})
      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component', 'Custom Check'), type : "error", time: new Date()}})
      }
      if (res && res.data) {
        checkdata['created_by'] = res.data.created_by;
        checkdata['created_on'] = res.data.created_on;
        appDispatch({ type: 'ECSCreatedInfo', payload: {'created_by':res.data.created_by, 'created_on':res.data.created_on} })
       }
    }).then(() => {
      props.addcustomtoCart(checkdata);
      clearallData()

    })

  }
  const pdObjectToMerge = (value) => {
    checkdata.preview_data.ecs_metadata['PD_Specs'] = value;
    setDeviationValue(value.ProtocolDeviationTermforreporting);
    setcheckdata(checkdata);
  }
  const disableAddButton = () => {
    let _toreturn = false;
    if (!showForm && checkdata.User_requirement.trim() == '') {
      _toreturn = true;
    }
    if (showForm && checkdata.preview_data.ecs_metadata.PD_Spec.ProtocolDeviationTermforreporting == '') {
      _toreturn = true;
    }
    return _toreturn;

  }
  
  const formNamesList = [];
  let formOIDsList = [];
  const tempFormOIDList = [];
  const tempFormNamesList = [];
  const formNames = appState.ecscountdata;
  //formNamesList.push({'key':'','text':'','value':''});
 // formOIDsList.push({'key':'','text':'','value':''});
  const formMap = {};
  const CartItemMap = {};
  const CartSourceMap = {};
  for(let i=0;i<formNames.length;i++) {
    tempFormNamesList.push(formNames[i].DraftFormName);
   
   
  // formMap[formNames[i].FormOID] = formNames[i].DraftFormName;
    if(formNames[i].FormOID === "" || formNames[i].FormOID === undefined ){
      formMap[formNames[i].DraftFormName] = "custom";
      tempFormOIDList.push("custom");
    } else {
    formMap[formNames[i].DraftFormName] = formNames[i].FormOID;
    tempFormOIDList.push(formNames[i].FormOID);
    }
    CartItemMap[formNames[i].DraftFormName] = formNames[i]['cart_item_id'];
   CartSourceMap[formNames[i].DraftFormName] = formNames[i]['cart_source'];
 }
console.log("cart item map",CartItemMap);
console.log("cart source map" , CartSourceMap);

const uniqueForms = [... new Set(tempFormNamesList)];
uniqueForms.map(formName => {
        formNamesList.push({'key': formName, 'text':  formName, 'value':  formName });
    
}); 
console.log("form names list", formNamesList);
 const unique = [...new Set(tempFormOIDList)];
  unique.map(formOID => {
        formOIDsList.push({'key': formOID, 'text':  formOID, 'value':  formOID });
    
}); 

const closeModal = () => {
  props.onClose();
  clearallData();
  appDispatch({type: 'PDIDENTMETHOD', payload: ''})
}
 /* Disable Add button*/
const setDisable = () => {
  if(uniqueNameError) return true;
  if(showForm) {
    if(deviationValue === '' || 
    checkdata.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationTermforreporting === "" ||
    (appState.pdMethod === "P" && checkdata.User_requirement.trim() == "") ||
     (checkdata.check_type == "Global flexible" && checkdata.user_parameter_modified == "") || 
    (checkdata.check_action.includes("Open Query") && checkdata.requires_response === "") ||
    (checkdata.check_action.includes("Open Query") && checkdata.requires_manual_close === "") || 
    (checkdata.marking_group === "") || 
    (checkdata.check_action.includes("Open Query") && checkdata.edit_check_message === "") ) {
      return true;
    } else {
      return false;
    }
  } else {
    if(checkdata.User_requirement.trim() === '' || 
     (checkdata.check_type == "Global flexible" && checkdata.user_parameter_modified === "") ||
     (checkdata.check_action.includes("Open Query") && checkdata.edit_check_message === "") ||
       (checkdata.check_action.includes("Open Query") && checkdata.requires_response === "") ||
       (checkdata.check_action.includes("Open Query") && checkdata.requires_manual_close === "") || 
       (checkdata.check_action.includes("Open Query") && checkdata.marking_group === "")) {
      return true;
    } else {
      return false;
    }
  }
}

  return Post.map((details, index) => (
    <Modal size="small" open={props.open} closeOnDimmerClick>
      <Modal.Actions>
        <Header>
          <RowOne>
            <ModalHeading>Custom Check</ModalHeading>
            <CloseButton
              name="close"
              size="small"
              circular
              onClick={closeModal}
            />
          </RowOne>
          {/*errorState ? <div style={{ 'color': '#ff0000', 'textAlign': 'left', 'fontSize': '13px', 'paddingLeft': '15px' }}>Validation Name can't be empty</div> : null*/}
          {/* {uniqueNameError ? <div style={{ 'color': '#ff0000', 'textAlign': 'left', 'fontSize': '13px', 'paddingLeft': '15px' }}>Validation Name is recommended to be unique</div> : null} */}

        </Header>
        <Grid.Row>
          <StyledLabel  ><span onClick={handlePDForm}>{showForm? "Remove": 'Add'}  PD Check Metadata</span></StyledLabel>
          {showForm ? <PDCheckForm datamerge={pdObjectToMerge} data={checkdata.preview_data.ecs_metadata.PD_Specs} /> : null}

        </Grid.Row>
        <Grid>
          <Grid.Row >
            <Grid.Column width={16}>
              <StyledForm>
                <StyledForm.Group widths="equal">
                <div style={{ width: "100%" }}>
                  <StyledForm.Input fluid label="Validation Name" name="CheckName"  error={(uniqueNameError) ? true : false} onChange={setfeildValue} value={checkdata.CheckName} />
                  {uniqueNameError ?  <div style = {{ color: '#ff0000', fontSize: '13px', marginTop: "5px", width: "100%" }}>Validation Name is recommended to be unique.</div>:'' }
                  </div>

                   <StyledForm.Select options={formOIDsList} name="FormOID" disabled  onChange={setfeildValue} fluid selection label="FormOID" value={(checkdata.FormOID === "" && props.formOID === "" && CartSourceMap[props.formName] === "custom")? "custom":((checkdata.FormOID !== "") ? checkdata.FormOID :props.formOID)} />


                </StyledForm.Group>
                <StyledForm.Group widths="equal">
                  <StyledForm.Select options={formNamesList} name="FormName"   onChange={setfeildValue} fluid  selection label="Form Name" value={(checkdata.FormName === "")? props.formName:checkdata.FormName} />
                  
                  <div style={{ width: "100%" }}>
                    <StyledForm.Input fluid label="User Requirement" required={(!showForm || (showForm &&(appState.pdMethod === "P")))?true:false}  name="User_requirement" onChange={setfeildValue} value={checkdata.User_requirement} />
                  {/* <div style={ (((showForm &&  (appState.pdMethod === "P"))) && checkdata.User_requirement === "") ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>User Requirement is required.</div>
                  <div style={ (!showForm  && checkdata.User_requirement === "") ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>User Requirement is required.</div> */}
                    { (checkdata.User_requirement.trim() === '' && !showForm) ||
            (checkdata.User_requirement.trim() === '' && appState.pdMethod === 'P' && showForm) ? <div style = {{ color: '#ff0000', fontSize: '13px', marginTop: "5px", width: "100%" }}>User Requirement is required.</div>:'' }
                  </div>
                </StyledForm.Group>

                <StyledForm.Group widths="equal">
                <div style={{ width: "100%" }}>
                  <StyledForm.Select options={checkTypeOptions}  disabled  name="check_type" 
                onChange={setfeildValue} fluid label="Check Type" value="Study specific" />
                  </div>
                 <StyledForm.Select options={queryFieldOptions} name="query_field" onChange={setfeildValue} onClick={getQueryFields}  selectOnBlur = {false} fluid  label="Query Field" value={checkdata.query_field} />
                  
                </StyledForm.Group>

                <StyledForm.Group widths="equal">
                  <StyledForm.Select options={editCheckCategoryOptions} name="edit_check_category" onChange={setfeildValue} fluid label="Edit Check Category" value={checkdata.edit_check_category} />
                  <div style={{ width: "100%" }}>
                  <StyledForm.Select options={upmOptions} disabled={checkdata.check_type == "Global flexible" ? false : true} name="user_parameter_modified" onClick={setupmClick} onChange={setfeildValue} fluid label="User Parameter Modified(Y/N)" value={checkdata.check_type == "Global flexible" ?checkdata.user_parameter_modified:"NA"} />
                  {checkdata.user_parameter_modified == "" ?
                      <div style={ checkdata.check_type == "Global flexible" ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>User Parameter Modified is required.</div>
                      : null}
                  </div>
                </StyledForm.Group>

                <StyledForm.Group widths="equal">
                  <StyledForm.Select options={checkActionOptions}  name="check_action" onChange={setfeildValue}  selection fluid  label="Check Action" value={checkdata.check_action} />
                  
                  <StyledForm.Input name="special_instructions" onChange={setfeildValue} fluid label="Special Instructions" value={checkdata.special_instructions} />
                </StyledForm.Group>

                <StyledForm.Group widths="equal">
                <div style={{ width: "100%",'padding-left':'0.5em','padding-right':'0.5em' }}>
                  <StyledForm.Input name="edit_check_message" disabled={checkdata.check_action.includes("Open Query") ? false : true} onChange={setfeildValue} fluid label="Edit Check Message" value={checkdata.edit_check_message} />
                  <div style={ (checkdata.check_action.includes("Open Query") && checkdata.edit_check_message.trim() === "") ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>Edit Check Message is required.</div>
                      
                  </div>
                  <div style={{ width: "100%",'padding-left':'0.5em','padding-right':'0.5em' }}>
                  <StyledForm.Select options={requiresResponseOptions} disabled={checkdata.check_action.includes("Open Query") ? false : true} name="requires_response" onChange={setfeildValue} fluid label="Requires Response?" value={checkdata.requires_response} />
                  <div style={ (checkdata.check_action.includes("Open Query") && checkdata.requires_response == "") ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>Requires Response is required.</div>
                      
                  </div>
                </StyledForm.Group>

                <StyledForm.Group widths="equal">
                <div style={{ width: "100%",'padding-left':'0.5em','padding-right':'0.5em' }}>
                  <StyledForm.Select options={manualCloseOptions} disabled={checkdata.check_action.includes("Open Query") ? false : true} name="requires_manual_close" onChange={setfeildValue} fluid label="Requires Manual Close?" value={checkdata.requires_manual_close} />
                  <div style={ (checkdata.check_action.includes("Open Query") && checkdata.requires_manual_close == "") ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>Requires Manual Close is required.</div>
                      
                  </div>
                  <div style={{ width: "100%",'padding-left':'0.5em','padding-right':'0.5em' }}>
  <StyledForm.Select options = {markingGroupOptions} onChange={setfeildValue} disabled={(checkdata.check_action.includes("Open Query") || showForm) ? false : true} name="marking_group" fluid label="Marking Group" value={(checkdata.check_action.includes("Open Query") || showForm)?checkdata.marking_group:''} />
  <div style={ ((checkdata.check_action.includes("Open Query")|| showForm) && checkdata.marking_group == '') ? 
                      { 'color': '#ff0000', 'fontSize': '13px', display:"flex", marginTop: "5px", width: "100%" }:
                      { 'color': '#ff0000', 'fontSize': '13px', display:"none", marginTop: "5px", width: "100%" }}>Marking Group is required.</div>
                      
                  </div>
                </StyledForm.Group>



              </StyledForm>
            </Grid.Column>
          </Grid.Row>
        </Grid>
        <StyledGrid>
          <StyledGrid.Row style={{ marginTop: "10%" }} >
            <Form.Group widths="equal">
              <StyledButton size="large" basic onClick = {closeModal} >Cancel</StyledButton>

              {/* <StyledButtonAdd disabled={(checkdata.User_requirement == '' &&  deviationValue === '' && !showForm )? true : false} primary size='large' onClick={addCustomCheck}>Add</StyledButtonAdd> */}
              <StyledButtonAdd disabled={setDisable()} primary size='large' onClick={addCustomCheck}>Add</StyledButtonAdd>

              {/* {(checkdata.User_requirement != '' && (showForm == true && checkdata.preview_data.ecs_metadata.PD_Spec.ProtocolDeviationTermforreporting != '')) 
              || (checkdata.User_requirement != '' && (showForm == false)) ? 
              <StyledButtonAdd primary size='large' onClick={addCustomCheck}>Add</StyledButtonAdd>
              : <StyledButtonAdd disabled primary size='large' onClick={addCustomCheck}>Add</StyledButtonAdd> */}

            </Form.Group>
          </StyledGrid.Row>
        </StyledGrid>
      </Modal.Actions>
    </Modal>
  ));
}

