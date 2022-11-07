import React, {useState, useEffect,useContext} from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,
  Dropdown,
  Confirm
} from "semantic-ui-react";
import styled from "styled-components";
import { AppContext } from "../../Store/AppContext";
import { updateCRFRecommendations ,addCRFRecommendations } from '../../Services/CRFServices';
import Roles from '../../Utils/Roles.json';
import messages from '../../Utils/messages.json';
const TextIcon = styled.h4`
  color: #9d9d9d;
`;

const StyledInput = styled.span`
  color: black;
`;

const StyledButton = styled(Button)`
  color: white;
`;

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    /* margin-left: 400px;
    padding-top: 10px;
    padding-right: 450px; */
    color: #0460a9;
    border: 1px solid #0460a9;
    cursor: pointer;
  }
  background-color: #f1f9ff;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;

const ModalHeading = styled.div`
  font-weight: 900;
  text-align: left;
  font-family : Segoe UI Semibold;
`;

const StyledForm = styled(Form)`
text-align:left;
padding: 0px 15px 0px 15px;
`;
const StyledForms = styled(StyledForm.Input)`
.ui.fluid.input>input {
  border: 1px solid #9D9D9D;
  border-radius:4px;
}
`
const StyledGrid = styled(Grid)`
justify-content:center;
`;
  
const ModalTitle = styled.div `
  {
    text-align: left;
    font-size: 16px;
    font-weight: 400;
    letter-spacing: 0px;
    color: black;
    opacity: 1;
    padding-bottom : 10px;
}
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`;

const AmberMessage = styled.div`
    color:#F5A623;
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    text-align: left;
`;
export default function CRFModal(props) {
  const { appState, appDispatch } = useContext(AppContext);
  const [customField,handleCustomField] = useState({
    PreText:'',
    FieldOID : "51"+Date.now(),
    ControlType :'',
    ViewRestrictions :'',
    EntryRestrictions :'',
    IsVisible:true,
    IsCustom:true,
    ALSFieldOID:''
  });
  const [customFieldError,handleCustomFieldError] = useState({
    PreText:false,
    ALSFieldOID : false,
  });
  const [errorMessage,handleErrorMessage] = useState('');
  const [errorMessageOID,handleErrorMessageOID] = useState('');
  const [isFormValid, handleisFormValid] = useState(true);
  const [options,handleOptions] = useState([{key:'',text:'',value:''},{key:'CheckBox',text:'CheckBox',value:'CheckBox'},
  {key:'DateTime',text:'DateTime',value:'DateTime'},
  {key:'DropDownList',text:'DropDownList',value:'DropDownList'},
  {key:'Dynamic SearchList',text:'DynamicSearchList',value:'Dynamic SearchList'},
  {key:'LongText',text:'LongText',value:'LongText'},
  {key:'RadioButton',text:'RadioButton',value:'RadioButton'},
  {key:'RadioButton (Vertical)',text:'RadioButton (Vertical)',value:'RadioButton (Vertical)'},
  {key:'SearchList',text:'SearchList',value:'SearchList'},
  {key:'Text',text:'Text',value:'Text'},
  {key:'Text (Label)',text:'Text (Label)',value:'Text (Label)'},
])
const [cfIndex,handleCFIndex] = useState(0);
const [ cfEditObjec,handlecfEditObject] = useState();
const [confirm,toggleConfirm] = useState(false)
useEffect(() => {
  if(props.isEdit && props.isEdit === true) {
    let index = 0
    handleCustomField({
      PreText: props.PreText,
      ALSFieldOID:props.ALSFieldOID,
      ControlType: props.ControlType,
      ViewRestrictions:props.ViewRestrictions,
      EntryRestrictions: props.EntryRestrictions,
      IsVisible:true,
      IsCustom:true,
      FieldOID:props.FieldOID
    })
    // if(props.form_preview_data && props.form_preview_data.fields && props.form_preview_data.fields.length >0)
    // {
    //   index = props.form_preview_data.fields.findIndex( fld => fld.FieldOID === props.FieldOID)
    //   let obj = props.form_preview_data.fields.find( fld => fld.FieldOID === props.FieldOID)
    //   handleCFIndex(index);
    //   handlecfEditObject(obj);
    // }
    
  } else {
    handleCustomField({
        PreText:'',
        ALSFieldOID : '',
        ControlType :'',
        ViewRestrictions :'',
        EntryRestrictions :'',
        IsVisible:true,
        IsCustom:true,
        FieldOID : "51"+Date.now(),
    })
  }
  return () => {
    
  }
}, [props.ControlType, props.EntryRestrictions, props.FieldOID, props.PreText, props.ViewRestrictions, props.isEdit])
  const renderHtml = (html) => {
    if (html === undefined || html === "") return;
    return html.replace(/<[^>]*>/g, "");
  };
const handleChange = (e,{name,value}) => {
  let validity= true
  let existingFieldOID = false;
  let existingFieldName = false;
  let cf = customField;
  cf[name] = value;
  handleCustomField({...cf})
  if(name === "ALSFieldOID"){
    // if(value === '') {
    //   validity = false
    //   customFieldError[name] = true;
    //   if(customFieldError[name]) {
    //     handleErrorMessageOID('Field OID can’t be empty')
    //   } else {
    //     handleErrorMessage('')
    //   }
    // }
      if(props.fieldOIDs && props.fieldOIDs.length > 0)
      {
        if(!props.isEdit) {
        existingFieldOID = props.fieldOIDs.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  value.replace(/ +/g,"").toLowerCase());;
        if(existingFieldOID) {
          customFieldError[name] = true
          validity = false
        } else {
          customFieldError[name] = false
          validity = true
        }
        if(customFieldError[name] ) {
          handleErrorMessageOID('Field OID must be unique')
        } else {
          handleErrorMessageOID('')
        }
        }
        else { if(value.replace(/ +/g,"").toLowerCase() !== props.ALSFieldOID.replace(/ +/g,"").toLowerCase()) {
          existingFieldOID = props.fieldOIDs.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  value.replace(/ +/g,"").toLowerCase());;
          if(existingFieldOID) {
            customFieldError[name] = true
            validity = false
          } else {
            customFieldError[name] = false
            validity = true
          }
          if(customFieldError[name]) {
            handleErrorMessageOID('Field OID must be unique')
          } else {
            handleErrorMessageOID('')
          }
        } else {
          customFieldError[name] = false;
        }
      }
  }
  } else if(name === 'PreText') {
    if(value.trim().length==0) {
      
      validity = false
      customFieldError[name] = true;
      if(customFieldError[name]) {
        handleErrorMessage('Field Name can’t be empty')
      } else {
        handleErrorMessage('')
      }
    }
    else if(props.fieldNames && props.fieldNames.length > 0)
    {
     
      let pretextvalue=props.fieldNames.map(m=>renderHtml(m))
      
      if(!props.isEdit) {
      existingFieldName = pretextvalue.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  value.replace(/ +/g,"").toLowerCase());
      if(existingFieldName) {
        customFieldError[name] = true
        validity = false
      } else {
        customFieldError[name] = false
        validity = true
      }
     
      if(customFieldError[name]) {
      handleErrorMessage('Field Name must be unique')
      } else {
        handleErrorMessage('')
      }
      } else {
        
        if(value.replace(/ +/g,"").toLowerCase() !== props.PreText.replace(/ +/g,"").toLowerCase()) {
          
          existingFieldName = pretextvalue.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  value.replace(/ +/g,"").toLowerCase());
          if(existingFieldName) {
            customFieldError[name] = true
            validity = false
          } else {
            customFieldError[name] = false
            validity = true
          }    
          if(customFieldError[name]) {
            handleErrorMessage('Field Name must be unique')
            } else {
              handleErrorMessage('')
            }
          //handleErrorMessage('Field Name must be unique')
        } else {
          customFieldError[name] = false;
          handleErrorMessage('')
        }
      }
    } else {
      customFieldError[name] = false;
    }
  } else {
    customFieldError[name] = false;
  }
  // if(customField["PreText"] === "" || customField["ALSFieldOID"] === "" ) {
  //   validity= false
  // } else {
  //   validity= true
  // }
  // else if( name ) {
  // if(customField[name] === '' ) {
  //   customFieldError[name] = true;
  // } else {
  //   customFieldError[name] = false
  // }
  // }
  for(let key in customFieldError) {
    // if(key === "FieldOID"){
    //   validity = !existingFieldOID
    // } else {
      if(customFieldError[key] === true) {
        validity = false
        break;
      } else {
        validity= true
      }
    // }
  }
  handleCustomFieldError({...customFieldError})
  handleisFormValid(validity)

}
const formFieldOID = (val) => {
  let fielOIDs= props.fieldOIDs;

  console.log(val)
}
const handleCustomFieldAdd = () => {
  console.log("update")
  let validity = true;
  let cffields =[];
  let data = {}
  // if(props.fieldOIDs && props.fieldOIDs.length > 0)
  //   {
  //     let existingFieldOID = props.fieldOIDs.includes(customField["FieldOID"]);
  //     customFieldError["FieldOID"] = existingFieldOID
  //   }
    for(let key in customFieldError) {
      if( key === 'PreText'){
        if(customField[key] === "") {
          customFieldError[key] = true;
          handleErrorMessage('Field Name can’t be empty')
          validity = false
          break
        }
        else if(props.fieldNames && props.fieldNames.length > 0)
        {
          if(!props.isEdit) {
          customFieldError[key] = props.fieldNames.includes(customField[key]);
          validity = !customFieldError[key] 
          if(customFieldError[key]) {
          handleErrorMessage('Field Name must be unique')
          } else {
            handleErrorMessage('')
          }
          } else {
            if(customField[key] !== props.PreText) {
              customFieldError[key]  = props.fieldNames.includes(customField[key]);
              validity = !customFieldError[key]
              if(customFieldError[key]) {
                handleErrorMessage('Field Name must be unique')
                } else {
                  handleErrorMessage('')
                }
            } else {
              customFieldError[key] = false;
              handleErrorMessage('')
            }
          }
        }
      }
      if(key === "ALSFieldOID" ) {
        // if(customField[key] === "" ) {
        //   customFieldError[key] = true;
        //   handleErrorMessageOID('Field OID can’t be empty')
        //   validity = false
        // }
        if(props.fieldOIDs && props.fieldOIDs.length > 0)
        {
          if(!props.isEdit) {
          let  existingFieldOID = props.fieldOIDs.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  customField[key].replace(/ +/g,"").toLowerCase());
          if(existingFieldOID) {
            customFieldError[key] = true
            validity = false
          } else {
            customFieldError[key] = false
            validity = true
          }
          // customFieldError[key] = props.fieldOIDs.includes(customFieldError[key]);
          // validity = !customFieldError[key]
          // if(customFieldError[key]) {
          //   handleErrorMessageOID('Field OID must be unique')
          // } else {
          //   handleErrorMessageOID('')
          // }
          } else {
            if(customField[key] !== props.ALSFieldOID) {
              let  existingFieldOID = props.fieldOIDs.find( fn => fn.replace(/ +/g,"").toLowerCase() ===  customField[key].replace(/ +/g,"").toLowerCase());

               if(existingFieldOID) {
            customFieldError[key] = true
            validity = false
          } else {
            customFieldError[key] = false
            validity = true
          }
            } 
            // else {
            //   customFieldError[key] = false;
            //   validity= true
            //   handleErrorMessageOID('')
            // }
          }
        }
      }
    }
    handleCustomFieldError({...customFieldError})
    handleisFormValid(validity)
    //console.log("custome",customField.FieldOID)
   let customfieldname
  if(validity) {
    if(!props.isEdit){
      customfieldname="Custom Field - "+customField.PreText+" added."
    if(props.form_preview_data && props.form_preview_data.fields && props.form_preview_data.fields.length >0) {
      //customField["FieldOID"] = formFieldOID(customField["FieldOID"]);
      cffields= [...props.form_preview_data.fields,customField]
      data = {...props.form_preview_data,
        fields:[...cffields]
      }
    } else {
      cffields= [customField]
      data = {...props.form_preview_data,
        fields:[...cffields]
      }
    }
  }
  else {
    customfieldname="Custom Field - "+customField.PreText+" edited."
    if(props.form_preview_data && props.form_preview_data.fields && props.form_preview_data.fields.length >0) {
      let fieldsData = props.form_preview_data.fields;
      let editedCustomFieldIndex = fieldsData.findIndex( fld => fld.FieldOID === customField["FieldOID"]);
      fieldsData[editedCustomFieldIndex] = customField
      data = {...props.form_preview_data,
        fields:[...fieldsData]
      }
      cffields=[...fieldsData]
    } else {
      cffields= [customField]
      data = {...props.form_preview_data,
        fields:[...cffields]
      }
    }
  }

  var selectedCrf={
    ...props.cartdetails,
    "study_code": props.protocolStudyCode,
    "OID":props.OID,
    "DraftName":props.DraftName,
    "SourceType": props.SourceType,
    "DraftFormName": props.DraftFormName,
    "study_indication": props.study_indication,
    "form_identifier": props.form_identifier,
    "doc_types": "cart_items",
    "cart_type":"CRF",
    'protocolversion':props.protocolversionno,
    //'label_id':'',
    "cart_source":props.cartsource,
    "parent_study_code": props.parentStudyCode,
   "cart_label_id":appState.cart_label_id,
   "cart_label_name":appState.label_name,
    "assessment_id": props.crfId,
    "id":props.cartId,
    // add etag
    "_etag":props.etag,
    "created_on":typeof props.created_on!=='undefined'?props.created_on:'',
    "created_by":typeof props.created_by!=='undefined'?props.created_by:'',
    "sourceDraftFormName":props.formsourceDraftFormName,
    "HelpText":props.formHelpText,
    "form_preview_data": {...props.cartdetails.form_preview_data,
      fields:[...cffields]
    },
    "form_dynamics": [...props.form_dynamics]         
  }
    var today=new Date();
    var dd=today.getDate()
    var mm=today.getMonth()+1
    var year=today.getFullYear()
    if(dd<10) 
    {
       dd='0'+dd;
    } 

    
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var hours = (today.getHours() < 10 ? '0' : '') +  today.getHours(); 
    var minutes = (today.getMinutes() < 10 ? '0' : '') +  today.getMinutes(); 
    var AmorPm=hours>=12?"PM":"AM"
    today = dd+" "+months[mm-1]+","+year;
    let cartlabelname='';
    let cartlabelid='';
    if(props.role==Roles.RoleOptions[0].value && appState.label_name.length>0){
      cartlabelname=appState.label_name;
      cartlabelid=appState.cart_label_id;
    }else{
     // debugger
     let cartlabelids=appState.cart_label.filter((cd)=>{
                 return cd.label_status=="Review"
                })
     cartlabelname=cartlabelids[0].label_name
     cartlabelid=cartlabelids[0].label_id
    }
  var commentadd={
    cart_item_id: props.cartId,
    comment_description: customfieldname,
    comment_type: "CRF_fields",
    //display_date: today+", "+hours+":"+minutes+" "+AmorPm,
    user_role:appState.user_role,
    doc_types: "comments",
    fieldOID: "Comments" ,
    label_name:cartlabelname,
    cart_label_id:cartlabelid,
    is_task: true,
    study_code: props.protocolStudyCode,
    user_id: appState.userdetails.displayName,
    parent_field_oid:customField.FieldOID
  }
  
  updateCRFRecommendations(selectedCrf)
  .then(res => {
    
    if(res.data.status.toLowerCase() === "success") {
    selectedCrf['_etag'] =  res.data.etag[0]._etag;
    console.log("in crfmodal.js etag",selectedCrf['_etag'],res.data.etag);
    let crfData = appState.cart_crf;
   crfData.map( crf => {
     
   if(crf.id === res.data.etag[0].id) {
     crf['_etag'] = res.data.etag[0]._etag;
   }
  })
     appDispatch({type:'CART_CRF',payload:crfData})

    props.handleCFADD(data)
  addCRFRecommendations(commentadd).then((res)=>{
      if(res.data.status === 'SUCCESS') {
      commentadd["id"] = res.data.id
      commentadd["created_on"]=res.data.created_on
      commentadd["created_by"]=res.data.created_by
      commentadd["_etag"] = res.data.etag[0]['_etag'];
      let commentFinal = props.comments;
      props.handleCommentsProp([commentadd,...commentFinal])
       const { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.crfId)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.crfId)
      if(cartData){
        cartData["cmt_count"] =cartData.cmt_count+1
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
      appDispatch({type:'CRF_EDIT',payload:crf})
      }
      if(props.isEdit) {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.customFieledEdit.replace('FieldName',customField.PreText) , type : "success", class: 'successType', time: new Date()}})
      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.customFieledAdd.replace('FieldName',customField.PreText).replace('FormOID',selectedCrf['OID']), type : "success", class: 'successType', time: new Date()}})
      }
    } else {
      if(props.isEdit) {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component','Custom Field') , type : "error", time: new Date()}})
      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Custom Field'), type : "error", time: new Date()}})
      }
    }
    })
    handleCustomField({
      PreText:'',
      ALSFieldOID : '',
      ControlType :'',
      ViewRestrictions :'',
      EntryRestrictions :'',
      IsVisible:true,
      IsCustom:true,
      FieldOID : "51"+Date.now(),
    })
    handleCustomFieldError({
      PreText:false,
      ALSFieldOID : false
    })
    handleErrorMessage('')
    handleErrorMessageOID('')
    handleisFormValid(true)
    props.onClose();
    } else {
      if(res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error", time: new Date()}})
      } else {
        if(props.isEdit) {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component','Custom Field') , type : "error", time: new Date()}})
        } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Custom Field'), type : "error", time: new Date()}})
        }
      }

    }
  } )
  
}
}
const handleDelete = () => {
  let fieldsData = props.form_preview_data.fields.filter(fd => fd.FieldOID !== props.FieldOID);
  var selectedCrf={
    ...props.cartdetails,
    "study_code": props.protocolStudyCode,
    "OID":props.OID,
    "DraftName":props.DraftName,
    "SourceType": props.SourceType,
    "DraftFormName": props.DraftFormName,
    "study_indication": props.study_indication,
    "form_identifier": props.form_identifier,
    "doc_types": "cart_items",
    "cart_type":"CRF",
    "cart_source":props.cartsource,
    'protocolversion':props.protocolversionno,
    //'label_id':'',
    "parent_study_code": props.parentStudyCode,
   "cart_label_id":appState.cart_label_id,
    "cart_label_name":appState.label_name,
    "assessment_id": props.crfId,
    "id":props.cartId,
    // add etag
    "_etag":props.etag,
     "created_on":typeof props.created_on!=='undefined'?props.created_on:'',
    "created_by":typeof props.created_by!=='undefined'?props.created_by:'',
    "sourceDraftFormName":props.formsourceDraftFormName,
    "HelpText":props.formHelpText,
    "form_preview_data": {...props.form_preview_data,
      fields:[...fieldsData]
    },
    "form_dynamics": [...props.form_dynamics]         
  }
    var today=new Date();
    var dd=today.getDate()
    var mm=today.getMonth()+1
    var year=today.getFullYear()
    if(dd<10) 
    {
       dd='0'+dd;
    } 

    
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var hours = (today.getHours() < 10 ? '0' : '') +  today.getHours(); 
    var minutes = (today.getMinutes() < 10 ? '0' : '') +  today.getMinutes(); 
    var AmorPm=hours>=12?"PM":"AM"
    today = dd+" "+months[mm-1]+","+year;
      let cartlabelname='';
    let cartlabelid='';
    if(props.role==Roles.RoleOptions[0].value && appState.label_name.length>0){
      cartlabelname=appState.label_name;
      cartlabelid=appState.cart_label_id;
    }else{
     // debugger
     let cartlabelids=appState.cart_label.filter((cd)=>{
                 return cd.label_status=="Review"
                })
     cartlabelname=cartlabelids[0].label_name
     cartlabelid=cartlabelids[0].label_id
    }
    var commentadd={
    cart_item_id: props.cartId,
    comment_description:"Custom Field - "+props.PreText+'  Deleted.',
    comment_type: "CRF",
    //display_date: today+", "+hours+":"+minutes+" "+AmorPm,
    user_role:appState.user_role,
    doc_types: "comments",
    fieldOID: 'Comments' ,
    is_task: true,
    label_name:cartlabelname,
    cart_label_id:cartlabelid,
    study_code: props.protocolStudyCode,
    user_id: appState.userdetails.displayName,
    parent_field_oid:props.FieldOID
  }
  updateCRFRecommendations(selectedCrf)
  .then(res => { 
    // debugger;
    if (
      res.data.status.toLowerCase() === "failure" &&
      res.data.message === messages.etagFailMsg
    ) {
      appDispatch({
        type: "TOASTMESSAGE",
        payload: {
          status: true,
          message: messages.etagFailMsg,
          type: "error",
          time: new Date()
        }
      });
    } else if (res.data.status === "SUCCESS"){
      selectedCrf["_etag"] = res.data.etag[0]._etag;
      // selectedCrf['_etag'] = sessionStorage.getItem("respEtag")
      console.log(
        "in crf modal.js 2 etag",
        selectedCrf["_etag"],
        res.data.etag
      );
      // props.handleCFADD({
      //   ...props.form_preview_data,
      //   fields: [...fieldsData]
      // });
        selectedCrf["_etag"] = res.data.etag[0]._etag;
        let crfData = appState.cart_crf;
        crfData.map(crf => {
          if (crf.id === res.data.etag[0].id) {
            crf["_etag"] = res.data.etag[0]._etag;
          }
        });
        appDispatch({ type: "CART_CRF", payload: crfData });
        props.handleCFADD({
          ...props.form_preview_data,
          fields: [...fieldsData]
        });
      
      addCRFRecommendations(commentadd).then(res => {
        // debugger;
        if (res.data.status === "SUCCESS") {
          const { cart_crf } = appState;
          let cartcrfIndex =
            cart_crf &&
            cart_crf.length > 0 &&
            cart_crf.findIndex(crf => crf.id === props.cartId);
          let cartcrfData =
            cart_crf &&
            cart_crf.length > 0 &&
            cart_crf.find(crf => crf.id === props.cartId);
          cartcrfData["global_comment_count"] =
            cartcrfData["global_comment_count"] -
            props.comments.filter(co => co.fieldOID == props.FieldOID).length;
          //console.log("text",props.FieldOID,props.comments.filter((co)=> co.fieldOID==props.FieldOID).length)
          if (cartcrfIndex !== -1) {
            cart_crf[cartcrfIndex] = cartcrfData;
          }
          appDispatch({ type: "CART_CRF", payload: cart_crf });
          commentadd["id"] = res.data.id;
          commentadd["created_on"] = res.data.created_on;
          commentadd["created_by"] = res.data.created_by;
          let commentFinal = props.comments;
          props.handleCommentsProp([commentadd, ...commentFinal]);
          const { crf } = appState;
          let cart_count_index = appState.crf.findIndex(
            crf => crf.id == props.crfId
          );
          let cartData =
            crf && crf.length > 0 && crf.find(crf => crf.id === props.crfId);
          if (cartData) {
            cartData["cmt_count"] =
              cartData.cmt_count +
              1 -
              props.comments.filter(co => co.fieldOID == props.FieldOID).length;
            if (cart_count_index !== -1) {
              crf[cart_count_index] = cartData;
            }
            appDispatch({ type: "CRF_EDIT", payload: crf });
            appDispatch({
              type: "TOASTMESSAGE",
              payload: {
                status: true,
                message: messages.customFiledDelete
                  .replace("FieldName", customField.PreText)
                  .replace("FormOID", selectedCrf["OID"]),
                type: "success",
                class: "successType",
                time: new Date()
              }
            });
          }
        } else {
          appDispatch({
            type: "TOASTMESSAGE",
            payload: {
              status: true,
              message: messages.failedOperationDelete.replace(
                "component",
                "Custom Field"
              ),
              type: "error",
              time: new Date()
            }
          });
        }
      });
      handleCustomField({
        PreText: "",
        ALSFieldOID: "",
        ControlType: "",
        ViewRestrictions: "",
        EntryRestrictions: "",
        IsVisible: true,
        IsCustom: true,
        FieldOID: "51" + Date.now()
      });
      handleCustomFieldError({
        PreText: false,
        ALSFieldOID: false
      });
      toggleConfirm(false);
      handleErrorMessage("");
      handleErrorMessageOID("");
      handleisFormValid(true);
      props.onClose();
    }
  } )
}
  return(
    <Modal size="small"  open={props.open} closeOnDimmerClick>
      <Modal.Actions style={{padding : '29px'}}>
        <Header>
          <RowOne>
            <ModalHeading>{props.title}</ModalHeading>
            <CloseButton
              name="close"
              size="small"
              circular
              onClick={()=>{
                props.onClose();
                  handleCustomField({
                  PreText:'',
                  ALSFieldOID : '',
                  ControlType :'',
                  ViewRestrictions :'',
                  EntryRestrictions :'',
                  IsVisible:true,
                  IsCustom:true,
                  FieldOID : "51"+Date.now(),
                })
                handleCustomFieldError({
                  PreText:false,
                  ALSFieldOID : false,
                })
                handleErrorMessage('')
                handleErrorMessageOID('')
                handleisFormValid(true)
              }}
            />
          </RowOne>
          {props.isEdit?<AmberMessage>{messages.customfieldimpactmessage}</AmberMessage>:null}
        </Header>
        <Grid style={{marginTop:'20px'}}>
          <Grid.Row >
              {/* <StyledForm> */}
                {/* <StyledForm.Group widths="equal"> */}
                <Grid.Column width={8}>
                  <ModalTitle >Field Name *</ModalTitle>
                  <StyledForms
                    fluid
                    style={{ paddingRight: "15px" }}
                    name="PreText"
                    value={customField.PreText}
                    onChange={handleChange}
                    error={customFieldError.PreText}
                    style={{borderRadius:'4px'}}
                  />
                  {customFieldError.PreText && <ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>{errorMessage}</ErrorMsg>}
                  </Grid.Column>
                  <Grid.Column width={8}>
                  <ModalTitle >Field OID </ModalTitle>
                  <StyledForms  style={{borderRadius:'4px'}} error={customFieldError.FieldOID} fluid  name="ALSFieldOID"  onChange={handleChange} value={customField.ALSFieldOID}/>
                  {customFieldError.ALSFieldOID && <ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>{errorMessageOID}</ErrorMsg>}
                  </Grid.Column>
                </Grid.Row>
                <Grid.Row >
                {/* </StyledForm.Group> */}
                <Grid.Column width={16}>
                <ModalTitle >Field Control Type</ModalTitle>
                {/* <Form.Field error={customFieldError.ControlType}> */}
                  <Dropdown placeholder="Select Control" style={{border : '1px solid #9D9D9C',borderRadius:'4px'}} value={customField.ControlType} fluid selection options={options} name="ControlType" onChange={handleChange}/>
                  {/* {customFieldError.ControlType && <ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>Input field should not be empty</ErrorMsg>} */}
                {/* </Form.Field> */}
                </Grid.Column>
                </Grid.Row>
                <Grid.Row >
                <Grid.Column width={16}>
                <ModalTitle >View Restrictions</ModalTitle>
                <Form.TextArea style={{width:'100%',padding:'10px',border:'1px solid #9D9D9D',borderRadius:'4px'}} name="ViewRestrictions" value={customField.ViewRestrictions} onChange={handleChange}/>
                </Grid.Column>
                </Grid.Row>
                <Grid.Row >
                <Grid.Column width={16}>  
                <ModalTitle >Entry Restrictions</ModalTitle>
                <Form.TextArea style={{width:'100%',padding:'10px',border:'1px solid #9D9D9D',borderRadius:'4px'}}  name="EntryRestrictions" value={customField.EntryRestrictions} onChange={handleChange}/>
              {/* </StyledForm> */}
                </Grid.Column>

          </Grid.Row>
        </Grid>
        <Grid>
          <Grid.Row  >
          <Grid.Column width={6} textAlign="left" style={{alignSelf:'center',borderRadius:'6px'}}>
              {props.isEdit && <>
                <Button   
                content="Delete"
                onClick={()=>toggleConfirm(true)}
                  color='red'
                />
                <Confirm 
                 onConfirm={handleDelete}
                 content={messages.deleteMessage}
                 onCancel={()=>toggleConfirm(false)}
                  open={confirm}
                />
              </>
              } 
            </Grid.Column>
            <Grid.Column width={10} textAlign="left">
              <StyledButton size="mini" basic style={{width:'75px',height:'35px',borderRadius:'6px'}}>
                <TextIcon onClick={()=>{
                props.onClose();
                handleCustomField({
                PreText:'',
                ALSFieldOID : '',
                ControlType :'',
                ViewRestrictions :'',
                EntryRestrictions :'',
                IsVisible:true,
                IsCustom:true,
                FieldOID : "51"+Date.now()
              })
              handleCustomFieldError({
                PreText:false,
                ALSFieldOID : false
              })
              handleisFormValid(true)
              handleErrorMessage('')
              handleErrorMessageOID('')
              }}>Cancel</TextIcon>
              </StyledButton> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <Button style={{width:'75px',height:'35px',borderRadius:'6px',backgroundColor:'#0460A9'}} primary disabled={!isFormValid} onClick={handleCustomFieldAdd}>{props.isEdit ? 'Save':'Add'}</Button>
              
              </Grid.Column>
          </Grid.Row>
        </Grid>
      </Modal.Actions>
    </Modal>
  )
}
