import React,{useState,useEffect,useContext} from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,
  TextArea,
  Card,
} from "semantic-ui-react";
import { SubHeadings } from "../../Components/Typography/Typography";
import Post from "../../Store/demographics.json";
import styled from "styled-components";
import { AppContext } from '../../Store/AppContext';
import messages from '../../Utils/messages.json';
import {addCRFRecommendations} from "../../Services/CRFServices";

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
    cursor : pointer;
    position: relative;
    margin-left: 400px;
    padding-top: 10px;
    padding-right: 450px;
    color: #0460a9;
    border: 1px solid #0460a9;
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
    margin-top:20px;
}
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`;
const UniqueMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : #F5A623;
`;
  

// const closeConfigShow = (closeOnEscape, closeOnDimmerClick) => () => {
//     this.setState({ closeOnEscape, closeOnDimmerClick, open: true })
//   }

export default function CustomFormModal(props) {
  const {appState,appDispatch} = useContext(AppContext);
  const [customeFieldValues,setCustomeFieldValues]=useState({"DraftFormName":"","OID":"","View Restrictions":"","Entry Restrictions":""})
   const [customFieldError,handleCustomFieldError] = useState({
    PreText:false,
   // FieldOID : false,
    FormName:false,
   // ControlType :false,
  });
  const [customeFieldNamevalidation,setCFNV]=useState(false)
  const [buttonEnable,setButtonEnable]=useState(true)
  const [oidArray,setOidArray]=useState([])
  const [draftNameArray,setDraftNameArray]=useState([])
  const [uniqueoid,setUniqueOid]=useState(false)
  const [uniqueoidButton,setuniqueoidButton]=useState(true)
  const [formNameDuplicate,setFormNameDuplicate]=useState(false)

  useEffect(()=>{
    
     if (props.isEdit && props.isEdit === true && props.selectStudiesArray !== undefined) {
       setCustomeFieldValues({
         ...customeFieldValues,
         DraftFormName: props.dftFName,
         OID: props.formoID,
         "View Restrictions": props.selectStudiesArray.find(vr => vr.OID === props.formoID).form_preview_data["ViewRestrictions"],
         "Entry Restrictions": props.selectStudiesArray.find(vr => vr.OID === props.formoID).form_preview_data["EntryRestrictions"]
       });
     } else {
       setCustomeFieldValues({
         ...customeFieldValues,
         DraftFormName: "",
         OID: "",
         "View Restrictions": "",
         "Entry Restrictions": ""
       });
     }
     //debugger
    // console.log(props.selectStudiesArray,"sss")
    // let oids=props.selectStudiesArray && props.selectStudiesArray.map(ss=>{
    //   return ss.OID.toLowerCase()
    // })
    // let draftFormName=props.selectStudiesArray && props.selectStudiesArray.map(ss=>{
    //   return ss.DraftFormName.toLowerCase()
    // })
    // setDraftNameArray([...draftFormName])
    // setOidArray([...oids])
    return ()=>{
     setCustomeFieldValues({})
    }
  },[])
  const handleAddCF1=()=>{
    if(customeFieldValues.DraftFormName.trim().length>0){
      if(!props.isEdit){
      var selectedCrf={
        //...value,
        "DraftFormName":customeFieldValues["DraftFormName"].trim(),
        "OID":typeof customeFieldValues["OID"]==="object"?"":customeFieldValues["OID"].trim(),
        "study_code": appState.studyCode,
        "doc_types": "cart_items",
         "cart_type":"CRF",
         "DraftName":"Custom",
         "cart_source":"custom",
        "parent_study_code":"",
        "protocolversion":appState.protocolversion,
        "cart_label_id":appState.cart_label_id,
        "cart_label_name":appState.label_name,
        "assessment_id": props.crfid,
        "form_identifier":customeFieldValues["DraftFormName"].trim()+customeFieldValues["OID"],
         "sourceDraftFormName":customeFieldValues["DraftFormName"].trim(),
         "HelpText":"",
        "form_preview_data": {
          EntryRestrictions:customeFieldValues["Entry Restrictions"],
          ViewRestrictions:customeFieldValues["View Restrictions"],
          CoderConfiguration:''
        },
        "form_dynamics": [],
        "global_comment_count":0,
        "cumulative_comment_count":0       
      }
      addCRFRecommendations(selectedCrf).then((resposne)=>{
        if(resposne.data.status === 'SUCCESS' &&  resposne.data.status_code === "200"){
           selectedCrf["id"]=resposne.data.id
           selectedCrf["created_by"]=resposne.data.created_by
           selectedCrf["created_on"]=resposne.data.created_on
           selectedCrf["_etag"]=resposne.data.etag[0]['_etag'];
           if(resposne.data.cart_object.data !== 'undefined'){
           selectedCrf=resposne.data.cart_object.data
           selectedCrf["id"]=resposne.data.id
           selectedCrf["created_by"]=resposne.data.created_by
           selectedCrf["created_on"]=resposne.data.created_on
           selectedCrf["_etag"]=resposne.data.etag[0]['_etag'];
           }
           const { crf } = appState;
           let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.crfid)
           let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.crfid)
           cartData["crf_cart_count"] =cartData.crf_cart_count+1
           cartData["_etag"] = selectedCrf["_etag"];
           if(cart_count_index !== -1) {
           crf[cart_count_index] = cartData
           }
           appDispatch({type:'CRF_EDIT',payload:crf})
           var ecscountobject={
              DraftFormName: selectedCrf["DraftFormName"],
              FormOID: selectedCrf["OID"],
              Form_study_code: selectedCrf["study_code"],
              assessment_id: props.crfid,
              cart_item_id: resposne.data.id,
              cart_source: "custom",
              ecs_cart_count: 0,
              ecs_cmt_count: 0
           }
          let newecscountarray=[...appState.ecscountdata,ecscountobject]
          appDispatch({ type: "ECS_Count_data", payload: newecscountarray })
          const intialvalues={"DraftFormName":'',"OID":'',"View Restrictions":'',"Entry Restrictions":''}
          setCustomeFieldValues({...intialvalues})
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.customCrfAdd, type : "success", class: 'successType', time: new Date()}})
          console.log("crf added",selectedCrf);
          props.handleAddCustomCRF(selectedCrf)
        }else if(resposne.data.status  === 'FAILURE' && typeof resposne.data.status_code !== 'undefined' && resposne.data.status_code === "201"){
           //setButtonEnable(false)
           setUniqueOid(true)
        }else if(resposne.data.status  === 'FAILURE' && typeof resposne.data.status_code !== 'undefined' && resposne.data.status_code === "202"){
          //setButtonEnable(false)
          setFormNameDuplicate(true)
           //setFormNameDuplicate(true)
        }else if(resposne.data.status  === 'FAILURE' && typeof resposne.data.status_code !== 'undefined' && resposne.data.status_code === "203"){
          setUniqueOid(true)
          setFormNameDuplicate(true)
        } else if(resposne.data.status  === 'FAILURE' && resposne.data.message === messages.etagFailMsg) {
           appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error", time: new Date()}})
        }
        else{
         appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Custom CRF'), type : "error", time: new Date()}})

        }

      })   
      }else{
        props.handleAddCF(customeFieldValues)
      }
    }else{
      setCFNV(true)
      setButtonEnable(false)
    } 
    //props.onClose()
  }
 const closeModel=()=>{
   if(!props.isEdit){
    const intialvalues={"DraftFormName":'',"OID":'',"View Restrictions":'',"Entry Restrictions":''}
    setCustomeFieldValues({...intialvalues})
   }
   else{
      const intialvalues={...customeFieldValues,"DraftFormName":props.dftFName,"OID":props.formoID,"View Restrictions":props.previewData['ViewRestrictions'],"Entry Restrictions":props.previewData['EntryRestrictions']}
       setCustomeFieldValues({...intialvalues})
   }
 
    setCFNV(false) 
   setButtonEnable(true)
   setUniqueOid(false)
   setuniqueoidButton(true)
   setFormNameDuplicate(false)
   
   props.onClose()
 }
  const handleCFValues=(e, result)=>{
    // console.log(result.id)
    //  console.log("values",result.value)
    //  console.log("customeFieldValues",customeFieldValues)
          let fieldvalues={...customeFieldValues}
          if(appState.ecscountdata == undefined || appState.ecscountdata == null){
            appState.ecscountdata = []
          }
       if(result.id === "Form Name"){
             let draftFormName=appState.ecscountdata.map(ss=>{
                 return ss.DraftFormName.toLowerCase()
              })
            setDraftNameArray([...draftFormName])
            fieldvalues={...customeFieldValues,"DraftFormName":result.value}
            setCustomeFieldValues({...customeFieldValues,"DraftFormName":result.value})
              setCFNV(false)
         if(!props.isEdit){
          
              //console.log("draftNameArray",draftNameArray)
            if(draftFormName.includes(result.value.trim().toLowerCase())){
                setButtonEnable(false)
                setFormNameDuplicate(true)
            } else{
               setButtonEnable(true)
                setFormNameDuplicate(false)
            } 
         }else{

           if(result.value.trim().toLowerCase()!=props.dftFName.trim().toLowerCase()){
          if(draftFormName.includes(result.value.trim().toLowerCase())){
                setButtonEnable(false)
                setFormNameDuplicate(true)
            } else{
               setButtonEnable(true)
                setFormNameDuplicate(false)
            }
           }

         }
               
        }
       if(result.id === "Form OID"){
         //debugger
           let oids=appState.ecscountdata.map(ss=>{
             return ss.FormOID.toLowerCase()
           }).filter((el)=>el.length>0)
   
           setOidArray([...oids])
            fieldvalues={...customeFieldValues,"OID":result.value}
            setCustomeFieldValues({...customeFieldValues,"OID":result.value})
            
            //debugger
            if(!props.isEdit){
            setUniqueOid(oids.includes(result.value.trim().toLowerCase()))
            if(oidArray.includes(result.value.trim().toLowerCase())){
              setuniqueoidButton(false)
            }else{
              setuniqueoidButton(true)
            } 
            }else{
              
              
              if(result.value.trim().toLowerCase()!=props.formoID.trim().toLowerCase()){
                setUniqueOid(oids.includes(result.value.trim().toLowerCase()))
              
                    if(oidArray.includes(result.value.trim().toLowerCase())){
              setuniqueoidButton(false)
            }else{
              setuniqueoidButton(true)
            } 
              }
            }

              
        }
       if(result.id === "View Restrictions"){
            fieldvalues={...customeFieldValues,"View Restrictions":result.value}
            setCustomeFieldValues({...customeFieldValues,"View Restrictions":result.value})         
        }
      if(result.id === "Entry Restrictions"){
            fieldvalues={...customeFieldValues,"Entry Restrictions":result.value}
            setCustomeFieldValues({...customeFieldValues,"Entry Restrictions":result.value})         
        }

       // console.log("values",fieldvalues)
  }
    
  return (
    <Modal size="small"  open={props.open} closeOnDimmerClick>
      <Modal.Actions style={{padding:'29px'}}>
        <Header >
          <RowOne>
            <ModalHeading>Custom Form</ModalHeading>
            <CloseButton
              name="close"
              size="small"
              circular
              onClick={()=>closeModel()}
            />
          </RowOne>
        </Header>
        <Grid style={{marginTop : '-2rem'}}>
          <Grid.Row >
           <Grid.Column width={8}>         
             <ModalTitle >Form Name *</ModalTitle>
                  <StyledForms
                    fluid
                   // label="Form Name"
                    id="Form Name"
                   value={customeFieldValues.DraftFormName}
                    onChange={handleCFValues}
                    // style={{ paddingRight: "15px" }}
                    style={{borderRadius:'4px'}}
                  />
              {customeFieldNamevalidation?(<ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>Form Name should not be empty</ErrorMsg>):null}
               {formNameDuplicate?(<ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>Form Name should be unique</ErrorMsg>):null}
              
           </Grid.Column>
           <Grid.Column width={8}>
            
                 <ModalTitle >Form OID</ModalTitle>
               
                  <StyledForms style={{borderRadius:'4px'}} fluid id="Form OID" onChange={handleCFValues}  value={customeFieldValues.OID}/>
               {uniqueoid?(<ErrorMsg style={{textAlign:'left',paddingTop:'4px'}}>Form OID is recommended to be unique</ErrorMsg>):null}
           </Grid.Column>
          <br/>
              <br/>
            <Grid.Column width={16}>
             <ModalTitle >View Restrictions</ModalTitle>
            <Form.TextArea  style={{width:'100%',padding:'10px',border:'1px solid #9D9D9D',borderRadius:'4px'}} id="View Restrictions" value={customeFieldValues["View Restrictions"]} onChange={handleCFValues} />
            </Grid.Column>
            <Grid.Column width={16}>
             <ModalTitle >Entry Restrictions</ModalTitle>
             <Form.TextArea  style={{width:'100%',padding:'10px',border:'1px solid #9D9D9D',borderRadius:'4px'}} id="Entry Restrictions" value={customeFieldValues["Entry Restrictions"]} onChange={handleCFValues} />
            </Grid.Column>
           
          </Grid.Row>
        </Grid>
        <StyledGrid padded>
          <StyledGrid.Row >
            <Form.Group widths="equal">
              <StyledButton size="mini" basic style={{width:'75px',height:'35px',borderRadius:'6px'}}>
                <TextIcon onClick={()=>closeModel()}>Cancel</TextIcon>
              </StyledButton>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button style={{width:'auto',height:'35px',borderRadius:'6px',backgroundColor:'#0460A9'}} primary disabled={!buttonEnable||!uniqueoidButton} onClick={() => handleAddCF1()}>{props.isEdit?'Update':'Add'}</Button>
            </Form.Group>
          </StyledGrid.Row>
        </StyledGrid>
      </Modal.Actions>
    </Modal>
  );
}