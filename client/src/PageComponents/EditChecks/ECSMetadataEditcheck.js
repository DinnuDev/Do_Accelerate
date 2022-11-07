import React, { useState, useEffect, useLayoutEffect, useContext } from 'react'
import {
  Icon,
  Grid,
  Accordion,
  Input,
  Button,
  GridRow,
  Dropdown,
  GridColumn
} from 'semantic-ui-react'
import styled from 'styled-components'
import { AppContext } from '../../Store/AppContext'
import DropDownData from '../../Utils/EcsConfig.json'
import { truncate } from 'fs';
import { getQueryFieldsData } from "../../Services/ECSServices";
import messages from "../../Utils/messages.json";

const StyledInput = styled(Input)`
  height: 40px;
  width: 250px;
  & > input {
    border-radius: 0px !important;
  }
`

const StyledRow = styled(GridRow)`
  &&&& {
    padding: 0 0 0 10px;
  }
`

const StyledColumn = styled(GridColumn)`
  &&&& {
    display: flex;
    padding-left: 0px;
  }
`
const StyledButtonAdd = styled(Button)`
  &&&& {
    background-color: #0460a9;
    margin-left: 44%;
    margin-top: 7%;
    margin-bottom: 3%;
    position: relative;
  }
`
export default function ECSMetaDataEditcheckComponent (props) {

  const { appState, appDispatch } = useContext(AppContext);
  const [ecsmetadata, setECSMetadata] = useState(props.data);
  const originalECSMetadata = props.data;
  const [originalCFData,setOriginalCFData] = useState(props.totalData.Custom_function);
  const [originalEditCFData,setOriginalEditCFData] = useState([])
  const [wholeData,setWholeData]= useState(props.totalData);
  const [customFunctionData,setCustomFunctionData]= useState(props.totalData.Custom_function);
  const [ecsCheckAction] = useState([]);
  const [saveBtnState,setSaveBtnState] = useState(false);
  //console.log("ecsCheckAction", ecsCheckAction)
  const [checkUniqueValidationName, setcheckUniqueValidationName] = useState(
    false
  )
  const [trackingData, settrackingData] = useState([])
  const [Checktype, setChecktype] = useState('')
  const [checkActions, setCheckActions] = useState(DropDownData.checkActions)
  const [currentValidationName, setCurrentValidationName] = useState('')
  const [onFormOID, setOnformOID] = useState(props.data.form_oid)
  const [formNameListArray, setFormNameListArray] = useState([
    { key: '', text: '', value: '' }
  ])
  const [formOIDsListArray, setFormOIDsListArray] = useState([
    { key: '', text: '', value: '' }
  ])
  const [formMapList, setFormmapList] = useState([])
  const NAOptions = [{ key: 'NA', text: 'NA', value: 'NA' }]
  const [upmOptions, setUpmOptions] = useState(NAOptions)
  const [queryFieldOptions,setQueryFieldOptions] = useState({});
  const [chekActionOld,setCheckActiOld] = useState([...ecsmetadata.check_action]);
  const [CartItemFormNameMap, setCartItemFormNameMap] = useState({});
  const [editCFData,setEditCFData] = useState([]);
  const [CFValidationName,setCFValidationName] = useState('');
  const [CFCheckAction,setCFCheckAction] = useState('');
  const [CFEditCheckMessage,setCFEditCheckMessage] = useState('');
  const [CFRequiresResponse,setCFRequiresResponse] = useState('');
  const [CFRequiresManualClose,setCFRequiresManualClose] = useState('');
  const [CFMarkingGroup,setCFMarkingGroup] = useState('');
  const [lowPriorCFData,setLowPriorCFData] = useState([]);
  const formMap = {};
  const checkActionPriorityOrder = ['','CustomFunction','Update Form Name','Set Subject Status','Set Non Conformant',
  'Set Datapoint Visible','Send Message','Email Notification','Add Form','Add Matrix','Merge Matrix','Open Query'];
  const YNList = ['Y','N'];
  const markingGroupList = DropDownData.markingGroup.map(mg => mg.value);
  markingGroupList.splice(0,1);
  console.log("mg list", markingGroupList);

 // const CartItemFormNameMap = {};
  useEffect(() => {
    if(!saveBtnState) {
      setECSMetadata(originalECSMetadata);
      setCustomFunctionData(originalCFData);
      setSaveBtnState(false);
    }
    console.log("ecs metadata",ecsmetadata);
    setChecktype(props.data.check_type)
    console.log("custom function data",customFunctionData);
    let checkActions = [];
    let checkActionMap = {};
    let customFunctionMap = {};
    // customFunctionData.push({
      
    //         "validation_name": "RSG_SAE_TEST.TST_NAME.01.GL_1_injected",
    //         "user_requirement": "Forms and Fields:\nDMG001: E2B_COUNTRY\nOn Demographics_DMG001 form, derive the 2 digit Country code on field E2B Country (Derived Hidden) when the form is saved.",
    //         "check_type": "Study specific",
    //         "check_type_modified": true,
    //         "form_oid": "DMG001",
    //         "form_name": "Demographics_DMG001",
    //         "query_field": "",
    //         "edit_check_category": null,
    //         "user_parameter_modified": "N/A",
    //         "check_action": "Open Query",
    //         "special_instructions": "",
    //         "edit_check_message": "test edit check message",
    //         "requires_response": "Y",
    //         "requires_manual_close": "N",
    //         "marking_group": "SDP From System"
          
    // })
   if(customFunctionData.length === 0 && ecsmetadata.check_action.includes("Email Notification")) {
     ecsmetadata.check_action[0] = "Send Message";
     setECSMetadata(ecsmetadata);
   }
    for(let k=0;k<customFunctionData.length;k++) {
      if(customFunctionData[k].check_action || customFunctionData[k].check_action == "") {
        checkActionMap[checkActionPriorityOrder.indexOf(customFunctionData[k].check_action)] = customFunctionData[k].check_action ;
        customFunctionMap[checkActionPriorityOrder.indexOf(customFunctionData[k].check_action)] = customFunctionData[k];  
    }
    if(customFunctionData[k].check_action.toLowerCase() === "email notification") {
      customFunctionData[k].check_action = "Send Message";
      setCustomFunctionData(customFunctionData);
    }
    }
    console.log("custom function check actions map",checkActionMap);
    if(customFunctionData.length > 0) {
    let priorityOrder = Object.keys(checkActionMap);
    priorityOrder = priorityOrder.map(x=> parseInt(x));
    console.log("cusotm function priority order1",priorityOrder);
    priorityOrder.sort(function(a,b){return a-b});
    console.log("cusotm function priority order",priorityOrder);
    let topPrior = priorityOrder[priorityOrder.length-1];
    let topPriorCheckAction = checkActionMap[topPrior];
    if(topPriorCheckAction.toLowerCase() === "email notification") {
      topPriorCheckAction = "Send Message"
    }
    let data = customFunctionData.filter(cf => cf.check_action === topPriorCheckAction)
    let unusedCFData = customFunctionData.filter(cf => cf.check_action !== topPriorCheckAction);
    setLowPriorCFData(unusedCFData);
    setEditCFData(data);
    console.log("custom function data",data,editCFData);
    let origCFData = originalCFData.filter(cf => cf.check_action === topPriorCheckAction);
    setOriginalEditCFData(origCFData);
    let cf_check_action = data.map(cf => cf.check_action);
    let cf_check_action_txt = "";
    cf_check_action.map(msg => {
         if(msg !== "") {
           cf_check_action_txt += msg+", ";
         }
    })
    let cf_ca_length = cf_check_action_txt.length;
    if(cf_check_action_txt.lastIndexOf(",") === cf_ca_length-2) {
      cf_check_action_txt =cf_check_action_txt.substring(0,cf_ca_length-2);
    }
    setCFCheckAction(cf_check_action_txt);
    console.log("custom function check action",CFCheckAction,cf_check_action);
    let cf_edit_check_message = data.map(cf => cf.edit_check_message);
    let cf_edit_check_message_txt = "";
    cf_edit_check_message.map(msg => {
         if(msg !== "") {
           cf_edit_check_message_txt += msg+", ";
         }
    })
    let cf_ecm_length = cf_edit_check_message_txt.length;
    if(cf_edit_check_message_txt.lastIndexOf(",") === cf_ecm_length-2) {
      cf_edit_check_message_txt =cf_edit_check_message_txt.substring(0,cf_ecm_length-2);
    }
    if(cf_edit_check_message_txt.trim() === "") {
      cf_edit_check_message_txt = "NA"
    }
   console.log("cf edit check msg",cf_edit_check_message_txt);
    setCFEditCheckMessage(cf_edit_check_message_txt);
    console.log("custom function edit check message",CFEditCheckMessage,cf_edit_check_message_txt);
    let cf_requires_response = data.map(cf => cf.requires_response);
    let cf_requires_response_txt = "";
    cf_requires_response.map(msg => {
         if(msg !== "") {
           cf_requires_response_txt += msg+", ";
         }
    })
    let cf_rr_length = cf_requires_response_txt.length;
    if(cf_requires_response_txt.lastIndexOf(",") === cf_rr_length-2) {
      cf_requires_response_txt =cf_requires_response_txt.substring(0,cf_rr_length-2);
    }
    if(cf_requires_response_txt.trim() === ""){
      cf_requires_response_txt = "NA"
    }
    setCFRequiresResponse(cf_requires_response_txt);
     console.log("custom function requires response",CFRequiresResponse,cf_requires_response_txt);
     let cf_requires_manual_close = data.map(cf => cf.requires_manual_close);
     let cf_requires_manual_close_txt = "";
     cf_requires_manual_close.map(msg => {
         if(msg !== "") {
           cf_requires_manual_close_txt += msg+", ";
         }
    })
    let cf_rmc_length = cf_requires_manual_close_txt.length;
    if(cf_requires_manual_close_txt.lastIndexOf(",") === cf_rmc_length-2) {
      cf_requires_manual_close_txt =cf_requires_manual_close_txt.substring(0,cf_rmc_length-2);
    }
    if(cf_requires_manual_close_txt.trim() === ""){
      cf_requires_manual_close_txt = "NA";
    }
     setCFRequiresManualClose(cf_requires_manual_close_txt);
     console.log("custom function requires manual close",CFRequiresManualClose,cf_requires_manual_close_txt);
     let cf_marking_group = data.map(cf => cf.marking_group);
     let cf_marking_group_txt = "";
     cf_marking_group.map(msg => {
         if(msg !== "") {
           cf_marking_group_txt += msg+", ";
         }
    })
    let cf_mg_length = cf_marking_group_txt.length;
    if(cf_marking_group_txt.lastIndexOf(",") === cf_mg_length-2) {
      cf_marking_group_txt =cf_marking_group_txt.substring(0,cf_mg_length-2);
    }
    if(cf_marking_group_txt.trim() === "") {
      cf_marking_group_txt = "NA"
    }
    setCFMarkingGroup(cf_marking_group_txt);
    console.log("custom function marking group",CFMarkingGroup,cf_marking_group_txt);
    }
    let cf_vl_name = customFunctionData.map(cf => cf.validation_name);
    let cf_vl_name_txt = cf_vl_name.join(", ");
    let cf_vl_length = cf_vl_name_txt.length;
    if(cf_vl_name_txt.indexOf(",") === cf_vl_length-1) {
      cf_vl_name_txt =cf_vl_name_txt.substring(0,cf_vl_length-1);
    } else if(cf_vl_name_txt.indexOf(",") === 0){
      cf_vl_name_txt =cf_vl_name_txt.substring(1,cf_vl_length);
    } else {
      cf_vl_name_txt = cf_vl_name_txt;
    }
    setCFValidationName(cf_vl_name_txt);
    console.log("custom function validation name",CFValidationName,cf_vl_name_txt);
    
    if (props.data.validation_name) {
      setCurrentValidationName(props.data.validation_name)
    }
    let tempCheckActionsList = DropDownData.checkActions;
    ecsmetadata.edit_check_category = ecsmetadata.edit_check_category === null || undefined? '':ecsmetadata.edit_check_category;
    /* Check action values loading */
    if(ecsmetadata.edit_check_category.toLowerCase() === "edit check") {
      setCheckActions(DropDownData.CheckActionsWithECEditCheck);
    } else if(ecsmetadata.edit_check_category.toLowerCase() === "dynamic") {
      setCheckActions(DropDownData.CheckActionsWithECDynamic);
    }else if(ecsmetadata.edit_check_category.toLowerCase() === "derivation") {
      setCheckActions(DropDownData.CheckActionsWithECDerivation);
    } else {
      setCheckActions(DropDownData.checkActions);
    }

    /* Form OID and Form name options list */
    const formNamesList = []
    let formOIDsList = []
    const tempFormOIDList = []
    const formNames = appState.ecscountdata

    
    const tempFormNamesList = []
    const CartItemMap = {};
    const CartFormOIDMap = {};
    let tempCartItemFormNameMap = {};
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
      CartItemMap[formNames[i]['cart_item_id']] = formNames[i].DraftFormName;
      CartFormOIDMap[formNames[i]['cart_item_id']] = formNames[i].FormOID ? formNames[i].FormOID : "custom";
      tempCartItemFormNameMap[formNames[i].DraftFormName] = formNames[i]['cart_item_id'];
     CartSourceMap[formNames[i].DraftFormName] = formNames[i]['cart_source'];
   }
   setCartItemFormNameMap(tempCartItemFormNameMap);
    const unique = [...new Set(tempFormOIDList)]
    unique.map(formOID => {
      formOIDsList.push({ key: formOID, text: formOID, value: formOID })
    })
    const uniqueFormNames = [...new Set(tempFormNamesList)]
    uniqueFormNames.map(formName => {
      formNamesList.push({ key: formName, text: formName, value: formName })
    })

    ecsmetadata.form_name = CartItemMap[ecsmetadata.form_cart_item_id]
    ecsmetadata.form_oid = CartFormOIDMap[ecsmetadata.form_cart_item_id];
    setFormmapList(formMap)
    setFormNameListArray([...formNameListArray, ...formNamesList])
    setFormOIDsListArray([...formOIDsListArray, ...formOIDsList])
    /* Form OID and Form name options list */

console.log("check actions", checkActions);
        for(let i=0;i<ecsmetadata.check_action.length;i++) {
      for(let j=0;j<tempCheckActionsList.length;j++) {
        let ecsAction = ecsmetadata.check_action[i].toLowerCase().split(" ").join("");
        let singleCheckAction = tempCheckActionsList[j].value.toLowerCase().split(" ").join("");
        if(ecsAction === singleCheckAction) {
          ecsCheckAction.push(tempCheckActionsList[j].value);
        }
      }
    }
   let   CAs = [...new Set(ecsCheckAction)]
  ecsmetadata.check_action = CAs;
  

    /* values setting*/
    ecsmetadata.check_type = props.type === 'custom'? checkTypeCase('Study specific'): checkTypeCase(ecsmetadata.check_type)
              
    //ecsmetadata.form_oid = onFormOID;
    // ecsmetadata.check_action =
    //   props.checkType === 'PDcheck' ? ['Open Query'] : ecsmetadata.check_action
      ecsmetadata.user_parameter_modified = ecsmetadata.check_type === 'Global flexible'? ecsmetadata.user_parameter_modified: ''
      getQueryFields();
      if(ecsmetadata.form_oid === '') {
        ecsmetadata.form_oid = 'custom';
      }
      //console.log("after change",editCFData);
    }, [])



  const getQueryFields = () => {
 
      const formOIDData = {
            "study_code": appState.studyCode
      }
      getQueryFieldsData(formOIDData).then(res => {
    if(res && res.data && res.data.status.toLowerCase() === 'success') {
      appDispatch({type: "QueryFields", payload:res.data.result})
      setQueryFieldValue((ecsmetadata.form_oid === "")? formMap[ecsmetadata.form_name]:ecsmetadata.form_oid);
    } else if(res.data.status.toLowerCase() === 'failure') {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.globalError, type : "error", time: new Date()}})

    }
      
  });
    
    
  }
  const setQueryFieldValue = (feildval) => {
  
    if(appState.queryfields) {
      const formOIDsmappingList = Object.values(appState.queryfields[0]["formoid"]);
         const QFoptions =  formOIDsmappingList.filter(x=> x[feildval]);
         if(QFoptions.length > 0){
         const QFoptionsArray = QFoptions[0][feildval];
         const QFSelectoptions = [];
         QFSelectoptions.push({'key':'','text':'','value':''});
         QFoptionsArray.map( option =>{
            QFSelectoptions.push({'key':option.FieldOID,'text':option.PreText,'value':option.PreText});
         });
        //  console.log(QFSelectoptions);
         setQueryFieldOptions(QFSelectoptions);
         } else {
           const QFSelectoptions = [];
       QFSelectoptions.push({'key':'','text':'','value':''});
       setQueryFieldOptions(QFSelectoptions);
         }
    }
   
  }
  const handleonECSCFChange = (e,value) => {
    console.log('Custom function value',value);
    let fieldname = value.name.split(':')[0];
    let fieldposition = parseInt(value.name.split(':')[1]);
    console.log('Custom function field',fieldname,fieldposition);
    if(fieldname !== 'validation_name') {
    let data = {};
      data[fieldname] = value.value;
    let tempCFData = editCFData[fieldposition];
     fntrackingData(fieldname, value.value, editCFData[fieldposition][fieldname],editCFData[fieldposition]['validation_name'],'Custom Function'+(fieldposition+1),fieldposition);
    if(fieldname === "check_action" && value.value !== "Open Query") {
      data.edit_check_message = '';
      data.requires_response = '';
      data.requires_manual_close = '';
      if(Object.keys(props.totalData.PD_Specs).length > 0 && editCFData[fieldposition]['marking_group'] !== "") {
            data.marking_group = editCFData[fieldposition]['marking_group'];
      } else {
      data.marking_group = '';
      }
 
  }
    let tempChangedData = {...tempCFData,...data};
   
    
    console.log("temp data",tempChangedData)
    let tempCfObj = [];
    for(let i=0;i<editCFData.length;i++) {
       if(i !== fieldposition) {
         tempCfObj[i] = editCFData[i];
       } else {
         tempCfObj[i] = tempChangedData;
       }
    }
    setEditCFData(tempCfObj);
    console.log(editCFData)
    } else {

      let val_data = {};
      val_data[fieldname] = value.value;
    let tempCFData = customFunctionData[fieldposition];
     fntrackingData('Validation Name for Custom function', value.value, customFunctionData[fieldposition][fieldname],customFunctionData[fieldposition]['validation_name'],'Custom Function'+(fieldposition+1),fieldposition);
    let tempLowPriorCFdata = [];
    for(let k=0;k<lowPriorCFData.length;k++) {
      if(lowPriorCFData[k]['validation_name'] === customFunctionData[fieldposition]['validation_name']) {
        let tempLPCFData =  lowPriorCFData[k];
        const tempLPCFChangedData = {...tempLPCFData,...val_data}
        tempLowPriorCFdata.push(tempLPCFChangedData);
      } else {
        tempLowPriorCFdata.push(lowPriorCFData[k]);
      }
    }
    setLowPriorCFData(tempLowPriorCFdata);
    console.log("low prior CF data",lowPriorCFData);
    let tempEditCFData = [];
    for(let k=0;k<editCFData.length;k++) {
      if(editCFData[k]['validation_name'] === customFunctionData[fieldposition]['validation_name']) {
        let tempEditCFDataObj =  editCFData[k];
        const tempEditCFChangedData = {...tempEditCFDataObj,...val_data}
        tempEditCFData.push(tempEditCFChangedData);
      } else {
        tempEditCFData.push(editCFData[k]);
      }
    }
    setEditCFData(tempEditCFData);
    console.log("edit Cf data",editCFData);
    let tempChangedData = {...tempCFData,...val_data};
    let tempCfObj = [];
    for(let i=0;i<customFunctionData.length;i++) {
       if(i !== fieldposition) {
         tempCfObj[i] = customFunctionData[i];
       } else {
         tempCfObj[i] = tempChangedData;
       }
    }
    setCustomFunctionData(tempCfObj);
   }
  
  }

  const handleonECSChange = (e, value) => {
   let data = {
      [value.name]: value.value
    }
    if (value.name === 'validation_name') {
      fncheckUniqueValidationName(value.value)
    }
    fntrackingData(value.name, value.value, ecsmetadata[value.name],ecsmetadata.validation_name,'Check','-1');
    if (value.name === 'check_type' && value.value !== 'Global flexible') {
      ecsmetadata[value.name] = 'Study specific'
    }
    if(value.name === 'check_action') {
      let checkActionStatus  = checkActionEvaluation();
      setCheckActiOld([...chekActionOld, value.value])
      if(!value.value.includes('Open Query')) {
        let tempValue = [];
        tempValue.push(value.value);
        data['requires_manual_close'] = '';
        data['requires_response'] = '';
        data['edit_check_message'] = '';
        data['check_action'] = tempValue;
        // ecsmetadata.edit_check_message = '';
        // ecsmetadata.requires_manual_close = ''
        // ecsmetadata.requires_response = '';
        if(Object.keys(props.totalData.PD_Specs).length > 0 &&  ecsmetadata.marking_group !== "") {
           // data.marking_group = editCFData[fieldposition]['marking_group'];
      } else {
           data.marking_group = '';
      }
      } else {
        let tempValue = [];
        tempValue.push(value.value);
        data['check_action'] = tempValue;
      }
      // if(value.value.toLowerCase() === "send message") {
      //   data['check_action'] = "Email Notification"
      // }
    }
    let chnagedValues = { ...ecsmetadata, ...data }
    setECSMetadata(chnagedValues)
    if(value.name === 'edit_check_category'){
      let checkActionState =  { ['check_action']: [] };
      if(value.value.toLowerCase() === "edit check") {
        
          setCheckActions(DropDownData.CheckActionsWithECEditCheck);
        } else if(value.value.toLowerCase() === "dynamic") {
          setCheckActions(DropDownData.CheckActionsWithECDynamic);
        }else if(value.value.toLowerCase() === "derivation") {
          setCheckActions(DropDownData.CheckActionsWithECDerivation);
        } else {
          setCheckActions(DropDownData.checkActions);
        }
         setECSMetadata((prevState) => ({ ...prevState, check_action: [] }));
         if(editCFData.length > 0) {
           editCFData.map(dt => {
                dt['requires_manual_close'] = '';
                dt['requires_response'] = '';
                dt['edit_check_message'] = '';
                dt['check_action'] = '';
               if(Object.keys(props.totalData.PD_Specs).length > 0 &&  dt.marking_group !== "") {
                 dt['marking_group'] = dt.marking_group;
               } else {
                  dt['marking_group'] = '';
              }
           })
           setEditCFData(editCFData);
         } else {
        // let data = {};
        data['requires_manual_close'] = '';
        data['requires_response'] = '';
        data['edit_check_message'] = '';
        data['check_action'] = '';
        if(Object.keys(props.totalData.PD_Specs).length > 0 &&  ecsmetadata.marking_group !== "") {
           // data.marking_group = editCFData[fieldposition]['marking_group'];
        } else {
            data.marking_group = '';
        }
        let chnagedValues = { ...ecsmetadata, ...data }
        setECSMetadata(chnagedValues);
         }
       
    }
    if (value.name === 'form_name') {
       ecsmetadata.query_field = [];
      if(appState.queryfields)
      {
        setQueryFieldValue(formMapList[value.value]);
      } else {
        getQueryFields();
      }
      setECSMetadata((prevState) => ({ ...prevState, form_oid:formMapList[value.value] , form_cart_item_id: CartItemFormNameMap[value.value] }));
       if(value.value === ''){
         setECSMetadata((prevState) => ({ ...prevState, form_oid:'' }));
      }
    }
  }
  const fntrackingData = (key, value, oldval, validationName, type,position) => {
    if (trackingData.length > 0) {
      let haselemPresent = trackingData.find(elem => {
        if (elem.type === type && elem.key === key) {
          elem.value = value
          return elem
        }
      })
      if (haselemPresent === undefined) {
        settrackingData([
          ...trackingData,
          { key: key, value: value, oldval: oldval, from: 'ECS Metadata',type:type,validationName: validationName,position:position }
        ])
      }
    } else {
      settrackingData([
        ...trackingData,
        { key: key, value: value, oldval: oldval, from: 'ECS Metadata',type:type,validationName: validationName,position:position }
      ])
    }
  }
  const handleAdd = () => {
    let popOutTD = [];

  if(trackingData.length > 0) {
    trackingData.map(TD => {
      if(TD.type.indexOf("Check") !== -1) {
           if(TD.value === originalECSMetadata[TD.key]) {
               popOutTD.push(TD);
             }
      } else {
        if(TD.key.indexOf("Validation") !== -1) {
          TD.key = "validation_name";
          if(TD.value === originalCFData[TD.position][TD.key]) {
             popOutTD.push(TD);
           }
        }
         else  if(TD.value === originalEditCFData[TD.position][TD.key]) {
             popOutTD.push(TD);
           }
        if(TD.key  === "check_action" && TD.value.toLowerCase() !== "open query") {
            if(originalEditCFData[TD.position]['edit_check_message'] !== '') {
              trackingData.push({
                key: 'edit_check_message', value: '', oldval: originalEditCFData[TD.position]['edit_check_message'], from: 'ECS Metadata',type:TD.type,validationName: TD.validationName,position:TD.position  
              })
            }
            if(originalEditCFData[TD.position]['requires_manual_close'] !== '') {
              trackingData.push({
                key: 'requires_manual_close', value: '', oldval: originalEditCFData[TD.position]['requires_manual_close'], from: 'ECS Metadata',type:TD.type,validationName: TD.validationName,position:TD.position  
              })
            }
            if(originalEditCFData[TD.position]['requires_response'] !== '') {
              trackingData.push({
                key: 'requires_response', value: '', oldval: originalEditCFData[TD.position]['requires_response'], from: 'ECS Metadata',type:TD.type,validationName: TD.validationName,position:TD.position  
              })
            }
            if(originalEditCFData[TD.position]['marking_group'] !== '' && Object.keys(props.totalData.PD_Specs).length === 0) {
              trackingData.push({
                key: 'marking_group', value: '', oldval: originalEditCFData[TD.position]['marking_group'], from: 'ECS Metadata',type:TD.type,validationName: TD.validationName,position:TD.position  
              })
            }
            
        }
      }
    })

  }
  console.log("pop out data",popOutTD);
  popOutTD.map(x => {
    let index = trackingData.indexOf(x);
    trackingData.splice(index, 1);
  })
  
  console.log("custom function changed data",editCFData);
  console.log("custom function ununsed data",lowPriorCFData); 
  console.log("custom function props total data",props.totalData);
  console.log("whole tracking data",trackingData);
  console.log("ecs metadata",ecsmetadata)
    if (props.type === 'custom') {
      ecsmetadata['check_type'] = 'Study specific'
      setECSMetadata(ecsmetadata)
    }
    if(ecsmetadata.form_oid === 'custom') {
      ecsmetadata.form_oid = '';
    }
    if(ecsmetadata.check_action.includes("Send Message") || ecsmetadata.check_action === "Send Message"){
      ecsmetadata.check_action = [];
      ecsmetadata.check_action.push("Email Notification");
      setECSMetadata(ecsmetadata);
    }
    ecsmetadata['edit_check_message'] = typeof ecsmetadata['edit_check_message'] === 'object'?ecsmetadata['edit_check_message']: ecsmetadata['edit_check_message'].trim();
   if(ecsmetadata.form_cart_item_id === "") {
    ecsmetadata.form_cart_item_id = CartItemFormNameMap[ecsmetadata.form_name];
   }
   let consolidatedData = {};
   consolidatedData.PD_Specs = wholeData.PD_Specs;
   consolidatedData.Edit_checks = ecsmetadata;
   let consolidatedCFData = [];
   lowPriorCFData.filter(cf => consolidatedCFData.push(cf));
   editCFData.filter(cf => {
     if(cf.check_action.toLowerCase() === "send message") {
       cf.check_action = "Email Notification";
       consolidatedCFData.push(cf);
     } else {
      consolidatedCFData.push(cf);
     }
   
  });
   consolidatedData.Custom_function = consolidatedCFData;
   console.log("overall consolidated data",consolidatedData);
    setWholeData(consolidatedData);
    setSaveBtnState(true);
    props.datamerge(consolidatedData);
    props.addEcsdata(trackingData,'EcsMeta')
  }
  const evaluateCheckAction = () => {
    let _toreturn = false
    const tempValue = [
      'open query',
      'openquery',
      'OpenQuery',
      'Openquery',
      'Open Query'
    ]
    if (Array.isArray(ecsmetadata.check_action)) {
      if (tempValue.indexOf(ecsmetadata.check_action[0]) > 0) {
        _toreturn = true
      }
      if (tempValue.indexOf(ecsmetadata.check_action[0]) > 0) {
        _toreturn = true
      }
    } else {
      if (tempValue.indexOf(ecsmetadata.check_action) > 0) {
        _toreturn = true
      }
    }

    return _toreturn
  }

  /* check action checking */
  const checkActionEvaluation = () => {
    // console.log(ecsmetadata.check_action, 'keva')
    let checkActionArray = [];
    if(ecsmetadata.check_action.length > 0 && Array.isArray(ecsmetadata.check_action)) {
      ecsmetadata.check_action.filter((Ca) => {
        checkActionArray.push(Ca.replace(/\s/g, '').toLowerCase());
      })
    }
    let returnValue = false;
    if (Array.isArray(ecsmetadata.check_action)) {
      if(checkActionArray.includes('openquery')) {
        returnValue = true;
      }
    } else {
        if(ecsmetadata.check_action.replace(/\s/g, '').toLowerCase() === 'openquery') {
          returnValue = true;
        }
    }
    return returnValue;
  }
  const fncheckUniqueValidationName = val => {
    let _toreturn = false
    const cartData = appState.ecsCart;
    let ecsValidName = val.toLowerCase().trim();
    if(cartData.length > 0){
     let cartCheckNames =[];
     let cartALSNames = [];
      cartData.map(cd => {
         if(cd.item_type === 'check'){
          if(cd.CheckName !== props.alsName) {
            cartCheckNames.push(cd.CheckName);
          }
          } else {
          cartCheckNames(cd.DerivationName);
        }
         if(cd.item_type === 'check'  && cd.preview_data && cd.preview_data.als_metadata && cd.preview_data.als_metadata.Check_info && 
         (cd.preview_data.als_metadata.Check_info.CheckName !== props.alsName)) {
           cartALSNames.push(cd.preview_data.als_metadata.Check_info.CheckName);
         }
        
     });
        console.log("total cart check names",cartCheckNames);
        console.log("total cart als names",cartALSNames);
        console.log("current check als name",props.alsName);
        if(cartCheckNames.indexOf(val) === -1 && cartALSNames.indexOf(val) === -1) {
          setcheckUniqueValidationName(false)
        } else {
          setcheckUniqueValidationName(true)
        }
  
 } else {
      setcheckUniqueValidationName(false)
    }
  }

  const options = [
    { key: '', text: '', value: '' },
    { key: 'Y', text: 'Y', value: 'Y' },
    { key: 'N', text: 'N', value: 'N' }
  ]

  const checkTypeOptions = [
    { key: '', text: '', value: '' },
    {
      key: 'Global standard',
      text: 'Global standard',
      value: 'Global standard'
    },
    {
      key: 'Global flexible',
      text: 'Global flexible',
      value: 'Global flexible'
    },
    { key: 'Study specific', text: 'Study specific', value: 'Study specific' },
    {
      key: 'Therapeutic area standard',
      text: 'Therapeutic area standard',
      value: 'Therapeutic area standard'
    },
    {
      key: 'Therapeutic area flexible',
      text: 'Therapeutic area flexible',
      value: 'Therapeutic area flexible'
    }
  ]

  const editCheckOptions = [
    { key: '', text: '', value: '' },
    { key: 'Edit check', text: 'Edit check', value: 'Edit check' },
    { key: 'Derivation', text: 'Derivation', value: 'Derivation' },
    { key: 'Dynamic', text: 'Dynamic', value: 'Dynamic' },
    {
      key: 'Custom function',
      text: 'Custom function',
      value: 'Custom function'
    },
    { key: 'SAeE', text: 'eSAE', value: 'eSAE' }
  ]
  const PDeditCheckOptions = [
    { key: '', text: '', value: '' },
    { key: 'Edit check', text: 'Edit check', value: 'Edit check' },
    { key: 'Derivation', text: 'Derivation', value: 'Derivation' },
    { key: 'Dynamic', text: 'Dynamic', value: 'Dynamic' },
    {
      key: 'Custom function',
      text: 'Custom function',
      value: 'Custom function'
    }
  ]
  const checkTypeCase = string => {
    if (string !== '' && string !== 'NA') {
      let checkValue = checkTypeOptions.find(val => {
        if (string.toLowerCase() === val.value.toLowerCase()) {
          return val.value
        }
      })
      return checkValue.value
    } else return '';
  }
  const checkEditCase = string => {
    if (string) {
      let checkValue = editCheckOptions.find(val => {
        if (string.toLowerCase() === val.value.toLowerCase()) {
          return val.value
        }
      })
      return checkValue.value
    } else return ''
  }
  const capitalize = s => {
    if (typeof s !== 'string') return ''
    return s.toUpperCase()
  }
 const saveEnable = () => {
 if (editCFData.length > 0) {
     let OQFlag = false;
       for(let i=0;i<editCFData.length;i++) {
         if(editCFData[i].check_action === 'Open Query' && (editCFData[i].edit_check_message.trim() === '' ||
         ((YNList.indexOf(editCFData[i].requires_response) === -1) || editCFData[i].requires_response === '') || ((YNList.indexOf(editCFData[i].requires_manual_close) === -1) || editCFData[i].requires_manual_close === '') ||
         ((markingGroupList.indexOf(editCFData[i].marking_group) === -1) ||  editCFData[i].marking_group === ''))) {
           OQFlag = true;
           return true;
         } else if ( Object.keys(props.totalData.PD_Specs).length > 0 && ((markingGroupList.indexOf(editCFData[i].marking_group) === -1) ||  editCFData[i].marking_group === '')) {
            OQFlag = true;
           return true;
         }
         if(OQFlag) {
           return false;
         }
       }
  
   } else if((ecsmetadata.check_type === 'Global flexible' && ecsmetadata.user_parameter_modified === '') ||
    ( ecsmetadata.requires_manual_close.length === 0 && checkActionEvaluation()) ||
    ( checkActionEvaluation() && (typeof ecsmetadata.edit_check_message === 'object'? ecsmetadata.edit_check_message.length === 0: ecsmetadata.edit_check_message.trim() === '')) ||
    ( ecsmetadata.requires_response.length === 0 && checkActionEvaluation()) ||
    ((ecsmetadata.marking_group.length === 0 || (Array.isArray(ecsmetadata.marking_group) ? markingGroupList.indexOf(ecsmetadata.marking_group[0]) === -1 : markingGroupList.indexOf(ecsmetadata.marking_group) === -1) ) && (checkActionEvaluation() || Object.keys(props.totalData.PD_Specs).length>0)) ||
    (ecsmetadata.user_requirement.trim() === '' && props.checkType !== 'PDcheck') ||
    checkUniqueValidationName  || (ecsmetadata.user_requirement.trim() === '' && props.totalData.PD_Specs.hasOwnProperty('PDIdentificationMethod') && 
    props.totalData.PD_Specs['PDIdentificationMethod'] === "P")) {
     return true
   } else  {
     return false;
   }
 }
  return (
    <Grid divided='vertically'>
      <StyledRow>
      {props.editfields === false ? (
        <React.Fragment>
        <Grid.Column width={6} style={{ marginTop: '2%' }}>
          Validation Name
        </Grid.Column>
          <StyledColumn width={10} style={{ wordBreak:'break-word',marginTop: '2%' }}>
            {(CFValidationName === "") ? 
            ecsmetadata.validation_name :
             (ecsmetadata.validation_name === ""? 
             CFValidationName : 
             ecsmetadata.validation_name+", "+CFValidationName)}
          </StyledColumn>
          </React.Fragment>
        ) : (
          <React.Fragment>
          <Grid.Column width={6} style={{ marginTop: '2%' }}>
          Validation Name
        </Grid.Column>
        <Grid.Column width={10}></Grid.Column>
        <Grid.Column width={6}>Check</Grid.Column>
          <StyledColumn
            width={10}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <StyledInput
              type='text'
              onChange={handleonECSChange}
              name='validation_name'
              value={ecsmetadata.validation_name}
            />
            {checkUniqueValidationName ? (
              <span style={{ fontSize: '12px', color: 'red' }}>
                Validation Name should be unique
              </span>
            ) : null}
          </StyledColumn>
          {customFunctionData.length > 0 ? (
          customFunctionData.map((CFInfo,index) => (
            <React.Fragment>
            <Grid.Column width={6}>Custom Function {index+1}</Grid.Column>
            <StyledColumn
            width={10}
            style={{ display: 'flex', flexDirection: 'column' }}>
            <StyledInput
              type='text'
              onChange={handleonECSCFChange}
              name={'validation_name:'+index}
              value={CFInfo.validation_name}
            />
          </StyledColumn>
        </React.Fragment>
        ))):""}
        </React.Fragment>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>FormOID</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}>{ecsmetadata.form_oid}</StyledColumn>
        ) : (
          <StyledColumn width={10}>
            <Dropdown
              onChange={handleonECSChange}
              name='form_oid'
              style={{ width: '250px', borderRadius: '0px' }}
              value={ecsmetadata.form_oid}
              placeholder='Select'
              fluid
              selection
              options={formOIDsListArray}
              disabled
            />
            {/* <StyledInput disabled onChange={handleonECSChange} for="FormOID" type="text" name="form_oid" value={ecsmetadata.form_oid} /> */}
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Form Name</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}>{ecsmetadata.form_name}</StyledColumn>
        ) : (
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              onChange={handleonECSChange}
              name='form_name'
              style={{ width: '250px', borderRadius: '0px' }}
              placeholder='Select'
              fluid
              selection
              options={formNameListArray}
              value={ecsmetadata.form_name}
            />
            {/* {ecsmetadata.form_name.length> 0?'':<span style={{ fontSize: '12px', color: 'red' }}>
            Form Name is required
            </span>} */}
            {/* <StyledInput onChange={handleonECSChange} for="Form Name" name="form_name" value={ecsmetadata.form_name} /> */}
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>User Requirement {(props.checkType !== 'PDcheck') ||
            (props.totalData.PD_Specs.hasOwnProperty('PDIdentificationMethod') &&
              props.totalData.PD_Specs['PDIdentificationMethod'] === 'P') ? (
                <span style = {{color:"red"}}>*</span>
            ) : null}</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}   style={{ wordBreak: 'break-word' }}>{ecsmetadata.user_requirement}</StyledColumn>
        ) : (
          <StyledColumn
            width={10}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <StyledInput
              onChange={handleonECSChange}
              name='user_requirement'
              value={ecsmetadata.user_requirement}
            />
            {(ecsmetadata.user_requirement.trim() === '' && props.checkType !== 'PDcheck') ||
            (ecsmetadata.user_requirement.trim() === '' &&
              props.totalData.PD_Specs.hasOwnProperty('PDIdentificationMethod') &&
              props.totalData.PD_Specs['PDIdentificationMethod'] === 'P') ? (
              <span style={{ fontSize: '12px', color: 'red' }}>
                User Requirement is required
              </span>
            ) : null}
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow style={{ padding: '0 0 20px 10px' }}>
        <Grid.Column width={6}>Check Type</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}>{ecsmetadata.check_type}</StyledColumn>
        ) : (
          <StyledColumn width={10} width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              disabled={props.type === 'custom' ? true : false}
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              placeholder='Select'
              onChange={handleonECSChange}
              name='check_type'
              selection
              options={checkTypeOptions}
              value={
                props.type === 'custom'
                  ? checkTypeCase('Study specific')
                  : checkTypeCase(ecsmetadata.check_type)
              }
              width='mini'
              basic
            />
             {/* {ecsmetadata.checkType !== 'PDcheck' && ecsmetadata.check_type === '' ?
          <span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>Check Type is Required</span>
          : null
        }  */}
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Query Field</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10} style={{ height: '60%', marginTop: '2%' }}>
            {typeof ecsmetadata.query_field != 'undefined' &&
            Array.isArray(ecsmetadata.query_field)
              ? ecsmetadata.query_field.map((item, index) => {
                  if (index < ecsmetadata.query_field.length - 1) {
                    return `${item}, `
                  } else {
                    return <span key={index}>{item}</span>
                  }
                })
              : ecsmetadata.query_field}
          </StyledColumn>
        ) : (
          <StyledColumn width={10}>
            {/* <StyledInput            
              for='Query Field'
              onChange={handleonECSChange}
              name='query_field'
              value={ecsmetadata.query_field}
            /> */}
            <Dropdown
              style={{ width: '250px', borderRadius: '0px' }}
              placeholder='Select'
              onChange={handleonECSChange}
              name='query_field'
              selectOnBlur = {false}
             // onClick = {getQueryFields}
              options={queryFieldOptions}
              value={Array.isArray(ecsmetadata.query_field)?ecsmetadata.query_field[0]:ecsmetadata.query_field}
              width='mini'
              basic
              selection
              noResultsMessage='No results found'
            />
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Edit Check Category</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}>
            {ecsmetadata.edit_check_category}
          </StyledColumn>
        ) : (
          <StyledColumn width={10}>
            <Dropdown
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              placeholder='Select'
              onChange={handleonECSChange}
              name='edit_check_category'
              width={10}
              selection
              options={
                props.checkType === 'PDcheck' ? PDeditCheckOptions : editCheckOptions
              }
              value={checkEditCase(ecsmetadata.edit_check_category)}
              width='mini'
              basic
            />
          </StyledColumn>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>User Parameter Modified(Y/N)</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}>
            {ecsmetadata.user_parameter_modified === '' ?'NA': ecsmetadata.user_parameter_modified }
          </StyledColumn>
        ) : (
          // (ecsmetadata.check_type == "Global flexible" ?
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              disabled={
                ecsmetadata.check_type === 'Global flexible' ? false : true
              }
              onChange={handleonECSChange}
              name='user_parameter_modified'
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              selection
              options={
                ecsmetadata.check_type === 'Global flexible'
                  ? options
                  : NAOptions
              }
              value={
                ecsmetadata.check_type === 'Global flexible'
                  ? ecsmetadata.user_parameter_modified
                  : 'NA'
              }
              width='mini'
              basic
            />
            {(ecsmetadata.check_type === 'Global flexible' && ecsmetadata.user_parameter_modified === '' )?  
            <span style={{ fontSize: '12px', color: 'red' }}>
                   User Parameter Modified (Y/N) is required
                </span>: ''}
          </StyledColumn>
        )}

        {/* : <StyledColumn width={10}> -NA- </StyledColumn>)} */}
      </StyledRow>
      <StyledRow>
      {props.editfields === false ? (
        <React.Fragment>
        <Grid.Column width={6}>Check Action</Grid.Column>
          <StyledColumn width={10}>
          {editCFData.length === 0 ?
            (Array.isArray(ecsmetadata.check_action)
              ? ecsmetadata.check_action.map((item, index) => {
                  if (index < ecsmetadata.check_action.length - 1) {
                    return `${item}, `
                  } else {
                    return <span key={index}>{item}</span>
                  }
                }) 
            : ecsmetadata.check_action) : CFCheckAction}  
          </StyledColumn>
          </React.Fragment>
        ) : (
          <React.Fragment>
          {editCFData.length === 0 ? 
            <React.Fragment>
            <Grid.Column width={6}>Check Action</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              onChange={handleonECSChange} name='check_action' style={{ width: '250px', borderRadius: '0px' }}
              placeholder='Select'fluid selection  options={checkActions} value={Array.isArray(ecsmetadata.check_action)
              ? ecsmetadata.check_action[0]
            : ecsmetadata.check_action} selectOnBlur={false}/>
          </StyledColumn></React.Fragment> 
            : (editCFData.length === 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Check Action</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown onChange={handleonECSCFChange} name='check_action:0' style={{ width: '250px', borderRadius: '0px' }} placeholder='Select'
              fluid selection  options={checkActions} value={editCFData[0].check_action} selectOnBlur={false}/>
          </StyledColumn></React.Fragment>
            :(editCFData.length > 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Check Action</Grid.Column>
            <Grid.Column width={10}></Grid.Column>
            {editCFData.map((CFData,index) => (
              <React.Fragment>
            <Grid.Column width={6} style={{ wordBreak: 'break-word'}}>{CFData.validation_name}</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown onChange={handleonECSCFChange} name={'check_action:'+index} style={{ width: '250px', borderRadius: '0px' }} placeholder='Select'
              fluid selection   options={checkActions} value={CFData.check_action} selectOnBlur={false}/>
          </StyledColumn></React.Fragment>
            ))}</React.Fragment>
            :"")
            )
          }
          </React.Fragment>
        )}
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Special Instruction</Grid.Column>
        {props.editfields === false ? (
          <StyledColumn width={10}  style={{ wordBreak: 'break-word' }}>
            {ecsmetadata.special_instructions}
          </StyledColumn>
        ) : (
          <StyledColumn width={10}>
            <StyledInput
              onChange={handleonECSChange}
              name='special_instructions'
              value={ecsmetadata.special_instructions}
            />
          </StyledColumn>
        )}
      </StyledRow>
     <StyledRow>
        {props.editfields === false ? (
		<React.Fragment>
        <Grid.Column width={6}>Edit Check Message</Grid.Column>
          <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
          {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsmetadata.edit_check_message : "NA") : CFEditCheckMessage}  
          </StyledColumn>
          </React.Fragment>
        ) : (
		<React.Fragment>
          {editCFData.length === 0 ? 
            <React.Fragment>
            <Grid.Column width={6}>Edit Check Message</Grid.Column>
            <StyledInput width = {10} style ={{marginTop:'1%' }}
                onChange={handleonECSChange}
                name='edit_check_message'
                value={ecsmetadata.edit_check_message}
                disabled = {checkActionEvaluation()?false:true}
              />
			  {checkActionEvaluation() && (typeof ecsmetadata.edit_check_message === 'object'? ecsmetadata.edit_check_message.length === 0: ecsmetadata.edit_check_message.trim() === '')? (
            <React.Fragment><Grid.Column width={6}></Grid.Column>
            <Grid.Column width={10} style={{ marginTop: '0px', paddingLeft: '0px' }}>
             
                <span style={{ fontSize: '12px', color: 'red' }}>
                  Edit Check Message is required
                </span>
               
            </Grid.Column></React.Fragment>) : null}
			  </React.Fragment> 
            : (editCFData.length === 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Edit Check Message</Grid.Column>
            <StyledInput width = {10} style ={{marginTop:'1%' }}
                onChange={handleonECSCFChange}
                name='edit_check_message:0'
                value={editCFData[0].edit_check_message}
                disabled = {(editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
              />
            {((editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 ) && (editCFData[0].edit_check_message.trim() === ''))? (
            <React.Fragment><Grid.Column width={6}></Grid.Column>
            <Grid.Column width={10} style={{ marginTop: '0px', paddingLeft: '0px' }}>
             
                <span style={{ fontSize: '12px', color: 'red' }}>
                  Edit Check Message is required
                </span>
               
            </Grid.Column></React.Fragment>) : null}
              </React.Fragment>
            :(editCFData.length > 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Edit Check Message</Grid.Column>
            <Grid.Column width={10}></Grid.Column>
            {editCFData.map((CFData,index) => (
            <React.Fragment>
            <Grid.Column width={6} style={{wordBreak: 'break-word'}}>{CFData.validation_name}</Grid.Column>
            <StyledInput width = {10} style ={{marginTop:'1%' }}
                onChange={handleonECSCFChange}
                name={'edit_check_message:'+index}
                value={CFData.edit_check_message}
                disabled = {(CFData.check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
              />
              {((CFData.check_action.toLowerCase().indexOf("open query")!== -1 ) && (CFData.edit_check_message.trim() === ''))? (
            <React.Fragment><Grid.Column width={6}></Grid.Column>
            <Grid.Column width={10} style={{ marginTop: '0px', paddingLeft: '0px' }}>
             
                <span style={{ fontSize: '12px', color: 'red' }}>
                  Edit Check Message is required
                </span>
               
            </Grid.Column></React.Fragment>) : null}
              </React.Fragment>
            ))}</React.Fragment>
            :"")
            )
          }
          </React.Fragment>
        )}
      </StyledRow>
 <StyledRow>
      {props.editfields === false ? (
        <React.Fragment>
        <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
          <StyledColumn width={10}>
          {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsmetadata.requires_response : "NA") : CFRequiresResponse}  
          </StyledColumn>
          </React.Fragment>
        ) : (
          <React.Fragment>
          {editCFData.length === 0 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown placeholder='Select' onChange={handleonECSChange}
              name='requires_response' selection options={options} value={
                ecsmetadata.requires_response.length > 0
                  ? capitalize(ecsmetadata.requires_response[0])
                  : ''
              }
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {checkActionEvaluation()?false:true}
            />
            
             {(checkActionEvaluation() && ((YNList.indexOf(ecsmetadata.requires_response[0]) === -1)  || ecsmetadata.requires_response.length === 0))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Response is required
             </span>): ''}</StyledColumn>
             </React.Fragment>
            : (editCFData.length === 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown placeholder='Select' onChange={handleonECSCFChange}
              name='requires_response:0' selection options={options} value={editCFData[0].requires_response}
              width='mini' basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
            />
          
          {((editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 )  && ((YNList.indexOf(editCFData[0].requires_response) === -1) ||  editCFData[0].requires_response.trim() === ''))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Response is required
             </span>): ''}</StyledColumn>
          </React.Fragment>
            :(editCFData.length > 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
            <Grid.Column width={10}></Grid.Column>
            {editCFData.map((CFData,index) => (
            <React.Fragment>
            <Grid.Column width={6} style={{wordBreak: 'break-word'}}>{CFData.validation_name}</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown placeholder='Select' onChange={handleonECSCFChange}
              name={'requires_response:'+index} selection options={options} value={CFData.requires_response}
              width='mini' basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(CFData.check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
            />
          
          {((CFData.check_action.toLowerCase().indexOf("open query")!== -1 ) && ((YNList.indexOf(CFData.requires_response) === -1) ||  CFData.requires_response.trim() === ''))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Response is required
             </span>): ''}</StyledColumn>
          </React.Fragment>
            ))}</React.Fragment>
            :"")
            )
          }
          </React.Fragment>
        )}
      </StyledRow>
   <StyledRow>
      {props.editfields === false ? (
        <React.Fragment>
        <Grid.Column width={6}>Requires Manual Close? (Y/N)</Grid.Column>
          <StyledColumn width={10}>
          {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsmetadata.requires_manual_close : "NA") : CFRequiresManualClose}  
          </StyledColumn>
          </React.Fragment>
        ) : (
          <React.Fragment>
          {editCFData.length === 0 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Manual Close? (Y/N)</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSChange}
              name='requires_manual_close'
              selection
              options={options}
              value={
                ecsmetadata.requires_manual_close.length > 0
                  ? capitalize(ecsmetadata.requires_manual_close[0])
                  : ''
              }
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {checkActionEvaluation()?false:true}
            />
            {(checkActionEvaluation() && ((YNList.indexOf(ecsmetadata.requires_manual_close[0]) === -1) ||  ecsmetadata.requires_manual_close.length === 0))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Manual Close is required
             </span>): ''}
        </StyledColumn>
			 </React.Fragment> 
            : (editCFData.length === 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Manual Close? (Y/N)</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSCFChange}
              name='requires_manual_close:0'
              selection
              options={options}
              value={editCFData[0].requires_manual_close}
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
            />
            {((editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 ) && ((YNList.indexOf(editCFData[0].requires_manual_close) === -1) ||  editCFData[0].requires_manual_close.trim() === ''))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Manual Close is required
             </span>): ''}
        </StyledColumn></React.Fragment>
            :(editCFData.length > 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Requires Manual Close? (Y/N)</Grid.Column>
            <Grid.Column width={10}></Grid.Column>
            {editCFData.map((CFData,index) => (
            <React.Fragment>
            <Grid.Column width={6} style={{wordBreak: 'break-word'}}>{CFData.validation_name}</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSCFChange}
              name={'requires_manual_close:'+index}
              selection
              options={options}
              value={CFData.requires_manual_close}
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(CFData.check_action.toLowerCase().indexOf("open query")!== -1 )?false:true}
            />
            {((CFData.check_action.toLowerCase().indexOf("open query")!== -1 ) && ((YNList.indexOf(CFData.requires_manual_close) === -1) ||  CFData.requires_manual_close.trim() === ''))? (
            <span style={{ fontSize: '12px', color: 'red' }}>
            Requires Manual Close is required
             </span>): ''}</StyledColumn>
        </React.Fragment>
            ))}</React.Fragment>
            :"")
            )
          }
          </React.Fragment>
        )}
      </StyledRow>
   <StyledRow>
      {props.editfields === false ? (
        <React.Fragment>
        <Grid.Column width={6}>Marking Group</Grid.Column>
          <StyledColumn width={10}>
          {editCFData.length === 0 ?
             ((ecsmetadata.marking_group !== "" || checkActionEvaluation()) ? ecsmetadata.marking_group : "NA") : CFMarkingGroup}  
          </StyledColumn>
          </React.Fragment>
        ) : (
          <React.Fragment>
          {editCFData.length === 0 ? 
            <React.Fragment>
            <Grid.Column width={6}>Marking Group</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSChange}
              name='marking_group'
              selection
              options={DropDownData.markingGroup}
              value={(Array.isArray(ecsmetadata.marking_group))?
                (ecsmetadata.marking_group.length > 0
                  ? ecsmetadata.marking_group[0]
                : ""):ecsmetadata.marking_group
              }
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(checkActionEvaluation() || Object.keys(props.totalData.PD_Specs).length > 0)?false:true}
            />
          {(
            (checkActionEvaluation() || Object.keys(props.totalData.PD_Specs).length > 0) &&
             (Array.isArray(ecsmetadata.marking_group) && markingGroupList.indexOf(ecsmetadata.marking_group[0]) === -1))? 
            <span style={{ fontSize: '12px', color: 'red' }}>
           Marking Group is required
             </span>: ''}
          {(
            (checkActionEvaluation() || Object.keys(props.totalData.PD_Specs).length > 0) &&
            ((!(Array.isArray(ecsmetadata.marking_group)) && markingGroupList.indexOf(ecsmetadata.marking_group) === -1) ||  
          ecsmetadata.marking_group.length === 0))? 
            <span style={{ fontSize: '12px', color: 'red' }}>
           Marking Group is  required
             </span>: ''}
        </StyledColumn>
			 </React.Fragment> 
            : (editCFData.length === 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Marking Group</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSCFChange}
              name='marking_group:0'
              selection
              options={DropDownData.markingGroup}
              value={editCFData[0].marking_group}
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 || Object.keys(props.totalData.PD_Specs).length > 0)?false:true}
            />
            {((editCFData[0].check_action.toLowerCase().indexOf("open query")!== -1 || Object.keys(props.totalData.PD_Specs).length > 0) && ((markingGroupList.indexOf(editCFData[0].marking_group) === -1) ||  editCFData[0].marking_group === ''))? 
            <span style={{ fontSize: '12px', color: 'red' }}>
           Marking Group is required
             </span>: ''}
        </StyledColumn></React.Fragment>
            :(editCFData.length > 1 ? 
            <React.Fragment>
            <Grid.Column width={6}>Marking Group</Grid.Column>
            <Grid.Column width={10}></Grid.Column>
            {editCFData.map((CFData,index) => (
            <React.Fragment>
            <Grid.Column width={6} style={{wordBreak: 'break-word'}}>{CFData.validation_name}</Grid.Column>
            <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown
              placeholder='Select'
              onChange={handleonECSCFChange}
              name={'marking_group:'+index}
              selection
              options={DropDownData.markingGroup}
              value={CFData.marking_group}
              width='mini'
              basic
              style={{ height: '40px', width: '250px', borderRadius: '0px' }}
              disabled = {(CFData.check_action.toLowerCase().indexOf("open query")!== -1 || Object.keys(props.totalData.PD_Specs).length > 0)?false:true}
            />
          {((CFData.check_action.toLowerCase().indexOf("open query")!== -1 || Object.keys(props.totalData.PD_Specs).length > 0) && ((markingGroupList.indexOf(CFData.marking_group) === -1) ||  CFData.marking_group === ''))? 
            <span style={{ fontSize: '12px', color: 'red' }}>
           Marking Group is required
             </span>: ''}
        </StyledColumn></React.Fragment>
            ))}</React.Fragment>
            :"")
            )
        
          }
          </React.Fragment>
        )}
      </StyledRow>

     
      {props.editfields === true ? (
        <StyledRow>
          {/* <StyledButtonAdd primary size='small' disabled={ecsmetadata.validation_name === "" ? true : false} onClick={handleAdd}>Save</StyledButtonAdd> */}
          <StyledButtonAdd
            primary
            size='small'
            disabled={
              saveEnable()
            }
            onClick={handleAdd}
          >
            Save
          </StyledButtonAdd>
        </StyledRow>
      ) : null}
    </Grid>
  )
}
