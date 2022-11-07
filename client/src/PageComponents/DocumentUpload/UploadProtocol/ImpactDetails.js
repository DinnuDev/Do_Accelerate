import React, { useState, useEffect ,useContext,useRef} from "react";
import { Icon, Grid, Button, GridRow,Table,Radio,Form,TextArea,Dropdown} from "semantic-ui-react";
import styled from "styled-components";
import messages from "../../../Utils/messages.json";
import {dateFormat} from '../../../Utils/DateFormatAmPm.js';
import { SubHeadings, Content, StudyDetailsHeading, StudyDetailsContent, ComponentTitle } from '../../../Components/Typography/Typography'
import { StudyFormInput } from '../../../Components/Forms/FormFields.js'
import { DateInput } from 'semantic-ui-calendar-react';
import {HelperText} from '../../../Components/Typography/TypographyCore'
import {PrimaryButton,StudyDetailsButton} from '../../../Components/Button/ButtonCore';
import { updateAlsStudyDetails,updateStudyDetails } from '../../../Services/StudyDashBoardServices' ;
import { AppContext } from "../../../Store/AppContext";



const Container = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  margin: 28px 35px 22px 13px;
  border-width: 2px;
  border-radius: 2px;
  border-color: #e6a157;
  //border-color: #e6a157;
  border-style: dashed;
  background-color: #fafdff;
  //color: #e6a157;
  outline: none;
  transition: border 0.24s ease-in-out;
  background:#e6a157;
  height: 270px
`;

const Containerstudydetails = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  margin: 28px 35px 22px 13px;
  border-width: 2px;
  border-radius: 2px;
  outline: none;
  transition: border 0.24s ease-in-out;
`;


const HeadingFileName = styled.h5`
  text-align: center;
  color: #ffffff; 
  margin-top: 35px !important;
  font-size: 17px;
`;

const HeadingFail = styled.div`
  text-align: center; 
  color: #ffffff; 
  padding-top: 20px;
  display:block;
  font-size: 20px;
  margin-top: 7px;
`;

const ErrorIcon = styled(Icon)`
  &&&&{
    padding-top: 15px;
    color: #ffffff;
  }
`;

const Div = styled.div`
  line-height: 1px;
`;

const MyStudy = styled.div`
  text-align: left;
  font-size: 18px;
  font-weight: bold;
  -webkit-letter-spacing: 0px;
  -moz-letter-spacing: 0px;
  -ms-letter-spacing: 0px;
  letter-spacing: 0px;
  opacity: 1;
  margin-top: 10px;
`

const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`;
const StyledB = styled.b`
font-family : "Segoe UI Regular";
font-weight : bold;
`
const Stylespan = styled.span`
font-family : "Segoe UI Semibold";
`
const StyledText = styled.div`
font-size : 1rem;
font-family : "Segoe UI Semibold";
color : #F5A623;
`
const StyledFormGroup = styled.div`
    {
        display:flex;
    }
    .ui.radio.checkbox {
        margin-right: 24px;
    }
    .ui.radio.checkbox label {
        font-size: 14px;
        font-weight: normal;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.43;
        letter-spacing: normal;
        text-align: left;
        color: #323130;
    }
`;


const StyledDateInput = styled(DateInput)`
    &&&& {
    .ui.input {
        // width: 409px;
        height: 28px;
        // padding: 4px 4px 4px 4px;
        // font-size: 14px;
        background:${props=>props.iserror?'none':'none'};
    }
    & input {
        border-color:${props=>props.iserror?'red':'none'};
    }
}
`;

const ProtocolTitle = styled.div`
       font-family : "Segoe UI Semibold"; 
        font-size: 1em;
        font-weight: normal;
        font-stretch: normal;
        font-style: normal;
        line-height: 1.44;
        letter-spacing: 0.34px;
        text-align: left;
        //color: #43465a;
`;
const TextAreaEdit = styled(TextArea)`
    &&&& {
            // width: 728.9px;
            //height: 84px;
            border-radius: 1px;
            border: ${props => props.error === 'true' ?'solid red 0.5px':'solid 0.5px #9d9d9d'};
            background-color: #ffffff;
            resize: none;
            min-height: 100%;
            overflow-y: auto;
    }
`;

const MultiSelectDropDown= styled(Dropdown)`{
  &&&& {
    a {
      background-color: #0460a9;
      color:#fff;
    }
  }
}`;

export default function ImpactDetails(props){
    const { appState, appDispatch } = useContext(AppContext);
     const [formValues, handleChange] = useState(props && props.impactdetails?JSON.parse(JSON.stringify(props.impactdetails)):{});
     const [formErrors, handleError] = useState({
        project_code: false,
        study_indication: false,
        study_code: false,
        study_phase: false,
        title: false,
        protocol_version: false,
        planned_fpfv: false,
        pediatric_study: false,
        interventional_study: false,
        healthy_volunteer: false,
        protocolTitle: false,
    })
    const [isFormValid, handleisFormValid] = useState(true);
    const dateValid = useRef(null);
    const [studystatusoptions,setStudyStatusOptions] = useState([{key:'Active',value:'Active',text:'Active'},{key:'Completed',value:'Completed',text:'Completed'},{key:'Planned',value:'Planned',text:'Planned'},{key:'Cancelled (no patients)',value:'Cancelled (no patients)',text:'Cancelled (no patients)'}])
    const  getCurrentDate = () => {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); 
        var yyyy = today.getFullYear();
        return  mm + '-' + dd + '-' + yyyy;
     }
    let currentDate = getCurrentDate();
        let finalDate = '';
       if(formValues.planned_fpfv) {
           let date = formValues.planned_fpfv.split('-')
            finalDate = date[1]+"-"+date[0]+"-"+date[2];
       }else {
        currentDate = new Date();
       }
       if(finalDate) {
           if(new Date(finalDate) < new Date()) {
            currentDate = formValues.planned_fpfv;
           } else {
            currentDate = new Date();
           }
       }
    useEffect(()=>{
          if(props.impactdetails) {
            if(props && props.impactdetails &&  props.impactdetails !== formValues) {
            handleChange(JSON.parse(JSON.stringify(props.impactdetails,(k, v) => v === undefined ? null : v)))
            }
        }
        return () => {  
        }
    },[props.impactdetails])
       const handleKeyDown = (e)=> {
        if(e.keyCode !== 8) {
            e.preventDefault();
        }
    }
    const formChange = (e, { name, value }) => {
        let validity = true;
        let date_regex = /^(0[1-9]|1\d|2\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;
        
        if (name === "planned_fpfv") {
            dateValid.current = date_regex.test(value);
            formValues[name] = value;
        } else {
        formValues[name] = value;
        }
        handleChange({ ...formValues })
        for (let key in formValues) {
            if(key !== 'last_upload' && key !== 'title') {
                if (formValues[key] === '' || formValues[key] === null ) {
                    formErrors[key] = true;
                }
                else {
                    formErrors[key] = false;
                }
            } 
        }
        handleError({ ...formErrors })
       
        for (let val in formErrors) {
            if(val === 'project_code' || val === 'study_indication' || val === 'study_code' || val ==='study_phase' || val ==='planned_fpfv' || val ==='interventional_study' || val === 'pediatric_study' || val === 'healthy_volunteer'){
            if (formErrors[val] === true) {
                  validity = false;
                break;
            }
            }
        //     if(val !== 'last_upload' && val !== 'title' && val !== 'study_status') {
        //     if (formErrors[val] === true) {
        //         validity = false;
        //         break;
        //     }
        // }
        }
        handleisFormValid(validity);
       
    }

    const onCutCopyPaste =(e)=> {
        e.preventDefault();
    }

        const formSubmit = (e) => {
        let validity = true;
        for (let key in formValues) {
            
            if(key !== 'last_upload' && key !== 'title') {
            if (formValues[key] === '' || formValues[key] === null ) {
                formErrors[key] = true;
            }
            else {
                formErrors[key] = false;
            }
        }
        }
        handleError({ ...formErrors });
        console.log("formErrors",formErrors)
        for (let val in formErrors) {
        if(val === 'project_code' || val === 'study_indication' || val === 'study_code' || val ==='study_phase' || val ==='planned_fpfv' || val ==='interventional_study' || val === 'pediatric_study' || val === 'healthy_volunteer'){
            if (formErrors[val] === true) {
                  validity = false;
                break;
            }
            }
        }
        handleisFormValid(validity);
        if(validity) {
            // if(props && props.apiresponse && props.apiresponse.payload[0].hasOwnProperty("DFNMappings") && props.apiresponse.payload[0].DFNMappings.length>0){
            // let updatepayload=props.apiresponse
            // updatepayload.payload[0].impactDetails=formValues
            // updateAlsStudyDetails(updatepayload).then(response=>{
            //          if(response.data.status === "SUCCESS"){
            //            let flag=6
            //           props.setflagvalue(flag)
            //          }             
            //    })
            // }else{
            // let updatepayload=props.apiresponse
            // updatepayload["status"] = "Closed"
            // updatepayload.payload[0].impactDetails=formValues
            // updateAlsStudyDetails(updatepayload).then(response=>{
            //          if(response.data.status === "SUCCESS"){
            //               appDispatch({
            //              type: 'TOASTMESSAGEALS',
            //             payload: { status: false, message: '', class: '', type: '' }
            //             })
            //              props.setflagvalue(0)
            //          }             
            //    })
            // }
            updateStudyDetails(formValues)
            .then(res=>  {
               if(res.data.status === "SUCCESS"){
              formValues['_etag'] = res.data.etag[0]['_etag'];
              console.log("in impactdetails.js etag",formValues['_etag'],res.data.etag[0]['_etag']);
               if(props && props.apiresponse && props.apiresponse.payload[0].hasOwnProperty("DFNMappings") && props.apiresponse.payload[0].DFNMappings.length>0){
               let updatecloseobj=props.apiresponse
               updatecloseobj["isImpactDetails"] = true
               updateAlsStudyDetails(updatecloseobj).then(response=>{
               updatecloseobj['_etag'] = response.data.etag[0]['_etag'];
                console.log("in impactdetails.js als etag",updatecloseobj,response.data.etag);
                 let flag=6
                 props.setflagvalue(flag)
               })
               }else{
               let flag=3
               let updatecloseobj=props.apiresponse
               updatecloseobj["status"] = "Closed"
               updateAlsStudyDetails(updatecloseobj).then(response=>{
                     if(response.data.status === "SUCCESS"){
                    updatecloseobj['_etag'] = response.data.etag[0]['_etag'];
                console.log("in impactdetails.js als etag 2",updatecloseobj,response.data.etag);
                     let closepopup=document.getElementsByClassName("close");
                      if(closepopup.length){
                      closepopup[0].click()
                      }
                          appDispatch({
                           type: 'TOASTMESSAGEALS',
                           payload: { status: false, message: '', class: '', type: '' }
                         })
                         props.setflagvalue(0)

                     }             
               })
              }
               }else {
                   if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      }
               }
            })
            .catch(err =>  {
                })
            
        }
       
    }

     const handleAddition = (e, { value }) =>{
    setStudyStatusOptions([{ text: value, value : value,key: value }, ...studystatusoptions])
    }

    return(
  <React.Fragment>
     <Container background = '#0460A9' border = '#0460A9' >
     <Grid.Row>
     <HeadingFileName>{formValues.study_code}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='info circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '40px'}}/>
       </Grid.Row>
         <Div>
          
          <Grid.Row style={{paddingBottom: "3%", marginTop: '35px',    textAlign: 'center'}}>
          <span style = {{color: '#ffffff'}}>{messages.impactdetailsinfo}</span>
           </Grid.Row>
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
            <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>{messages.impactDetailsText}</span>
           </Grid.Row>
         </Div>
     </Container>
     <Containerstudydetails>

                  <Form>
                        <Grid>
                        <Grid.Row>
                            <Grid.Column>
                        <MyStudy>Study Details</MyStudy>
                         </Grid.Column>
                         </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={6}>
                                <Form.Field required={true}>
                                    <Content>Project Code* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.project_code} value={formValues.project_code} name="project_code" onChange={formChange} />
                                    {formErrors.project_code && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={6}>
                                <Form.Field required >
                                    <Content>Study Indication* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.study_indication} name="study_indication" onChange={formChange} value={formValues.study_indication} />
                                    {formErrors.study_indication && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            {/* <Grid.Column width={6}>
                                <Form.Field>
                                    <Content>Study Code* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.study_code} name="study_code" onChange={formChange} value={formValues.study_code} />
                                    {formErrors.study_code && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column> */}
                            <Grid.Column width={6}>
                                <StyledB>Study Code :</StyledB>
                                <Stylespan className="StudyValue">{formValues.study_code}</Stylespan>
                            </Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={6}>
                                <Form.Field >
                                    <Content>Study Phase* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.study_phase} name="study_phase" onChange={formChange} value={formValues.study_phase} />
                                    {formErrors.study_phase && <ErrorMsg>Input field should not be empty</ErrorMsg> }
                                </Form.Field>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                         <Grid.Column width={6}>
                                 <Form.Field  >
                                   <Content>Study Status</Content>
                                    <MultiSelectDropDown
                                      placeholder='Choose Study Status'
                                      name="study_status"
                                     fluid
                                     search
                                     selection
                                     allowAdditions
                                     additionLabel=' '
                                     options={studystatusoptions}
                                     value={formValues.study_status}
                                     onAddItem={handleAddition}
                                     onChange={formChange}
                            
                        />
                                 </Form.Field>
                         </Grid.Column>
                          <Grid.Column width={12}>
                         
                         </Grid.Column>
                        </Grid.Row>
                        <Grid.Row style={{paddingTop:'14px'}}>
                            <Grid.Column width={6}>
                                <Form.Field required error={formErrors.protocolTitle}>
                                    <Content>Protocol Title </Content>
                                    {/* <StudyFormInput name="protocolTitle" onChange={formChange} value={formValues.protocolTitle} /> */}
                                </Form.Field>
                            </Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={6}>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row style={{paddingTop:0}}>
                            <Grid.Column width={16}>
                                <ProtocolTitle>
                                    <Form.Field >
                                        <TextAreaEdit 
                                        autoComplete="off" 
                                        maxLength="1000" 
                                        //error={formErrors.title.toString()}  
                                        name="title" onChange={formChange} 
                                        value={formValues.title} >
                                            {formValues.title}
                                        </TextAreaEdit>
                                        <HelperText>Provide Protocol Description</HelperText>
                                        {/* {formErrors.title && <ErrorMsg>Input field should not be empty</ErrorMsg>} */}
                                    </Form.Field>
                                </ProtocolTitle>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={6} >
                                <Form.Field >
                                    <Content>Planned FPFV* </Content>
                                    {/* <StudyFormInput name="plannedFPFP" control={DateInput} type="date" onChange={formChange} value={formatDate(date)} /> */}
                                    <StyledDateInput name="planned_fpfv" placeholder="Date"
                                        value={formValues.planned_fpfv}
                                        popupPosition="bottom right"
                                        iconPosition="right"
                                        minDate={currentDate}
                                        onChange={formChange}
                                        dateFormat="DD-MM-YYYY"
                                        closable={true}
                                        animation=""
                                        iserror={formErrors.planned_fpfv}
                                        hideMobileKeyboard={true}
                                        onKeyDown={handleKeyDown}
                                        clearable={true}
                                        clearIcon={<Icon name="times" size="tiny"/>}
                                        onCut={onCutCopyPaste}
                                        onCopy={onCutCopyPaste}
                                        onPaste={onCutCopyPaste}
                                        autoComplete="off"
                                        />
                                        {formErrors.planned_fpfv &&<ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={3}></Grid.Column>
                            <Grid.Column width={3} textAlign="right">
                                <Form.Field >
                                    <Content>Interventional Study* </Content>
                                    <StyledFormGroup>
                                        <Radio
                                            label='Yes'
                                            name='interventional_study'
                                            value={true}
                                            checked={(formValues.interventional_study !== "" && formValues.interventional_study !== null)?formValues.interventional_study === true:''}
                                            onChange={formChange}
                                        />
                                        <Radio
                                            label='No'
                                            name='interventional_study'
                                            value={false}
                                            checked={(formValues.interventional_study !== "" && formValues.interventional_study !== null)?formValues.interventional_study !== true:''}
                                            onChange={formChange}
                                        />
                                    </StyledFormGroup>
                                    {formErrors.interventional_study && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={6} >
                                <Form.Field >
                                    <Content>Pediatric Study* </Content>
                                    <StyledFormGroup >
                                        <Radio
                                            label="Yes"
                                            name='pediatric_study'
                                            value={true}
                                            checked={ (formValues.pediatric_study !== "" && formValues.pediatric_study !== null) ?formValues.pediatric_study === true:''}
                                            onChange={formChange}
                                        />
                                        <Radio
                                            label="No"
                                            name='pediatric_study'
                                            value={false}
                                            checked={(formValues.pediatric_study !== "" && formValues.pediatric_study !== null) ?formValues.pediatric_study !== true:''}
                                            onChange={formChange}
                                        />
                                    </StyledFormGroup>
                                    {formErrors.pediatric_study && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={3}></Grid.Column>
                            <Grid.Column width={3} textAlign="right">
                                <Form.Field >
                                    <Content>Healthy Volunteer Study* </Content>
                                    <StyledFormGroup>
                                        <Radio
                                            label='Yes'
                                            name='healthy_volunteer'
                                            value={true}
                                            checked={(formValues.healthy_volunteer !== '' && formValues.healthy_volunteer !== null)?formValues.healthy_volunteer === true:''}
                                            onChange={formChange}
                                        />
                                        <Radio
                                            label='No'
                                            name='healthy_volunteer'
                                            value={false}
                                            checked={(formValues.healthy_volunteer !== ''  && formValues.healthy_volunteer !== null)?formValues.healthy_volunteer !== true:''}
                                            onChange={formChange}
                                        />
                                    </StyledFormGroup>
                                    {formErrors.healthy_volunteer && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                        </Grid.Row>
                          <Grid.Row>
                            <Grid.Column width={6} style={{alignSelf:'center'}}>
                             <Form.Field >
                                    <Content>Lock Date</Content>
                                    {/* <StudyFormInput name="plannedFPFP" control={DateInput} type="date" onChange={formChange} value={formatDate(date)} /> */}
                                    <StyledDateInput name="lock_date" placeholder="Date"
                                        value={formValues.lock_date}
                                        popupPosition="bottom right"
                                        iconPosition="right"
                                        onChange={formChange}
                                        dateFormat="DD-MM-YYYY"
                                        closable={true}
                                        animation=""
                                        
                                        hideMobileKeyboard={true}
                                        onKeyDown={handleKeyDown}
                                        clearable={true}
                                        clearIcon={<Icon name="times" size="tiny"/>}
                                        onCut={onCutCopyPaste}
                                        onCopy={onCutCopyPaste}
                                        onPaste={onCutCopyPaste}
                                        autoComplete="off"
                                        />
                                       
                                </Form.Field>
                            </Grid.Column>
                             <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                             <Grid.Column width={6} style={{alignSelf:'center'}}>
                             <Form.Field >
                                    <Content>Actual FPFV Date</Content>
                                    {/* <StudyFormInput name="plannedFPFP" control={DateInput} type="date" onChange={formChange} value={formatDate(date)} /> */}
                                    <StyledDateInput name="LPLV" placeholder="Date"
                                        value={formValues.LPLV}
                                        popupPosition="bottom right"
                                        iconPosition="right"
                                        onChange={formChange}
                                        dateFormat="DD-MM-YYYY"
                                        closable={true}
                                        animation=""
                                       
                                        hideMobileKeyboard={true}
                                        onKeyDown={handleKeyDown}
                                        clearable={true}
                                        clearIcon={<Icon name="times" size="tiny"/>}
                                        onCut={onCutCopyPaste}
                                        onCopy={onCutCopyPaste}
                                        onPaste={onCutCopyPaste}
                                        autoComplete="off"
                                        />
                                        
                                </Form.Field>
                            </Grid.Column>

                        </Grid.Row>
                        <Grid.Row>
                           <Grid.Column  textAlign="center">
                                <StudyDetailsButton type="submit" small={true} onClick={(e)=>formSubmit(e)} disabled={!isFormValid} style={{width:'auto'}}>Save & Proceed </StudyDetailsButton>
                                
                            </Grid.Column>
                         </Grid.Row>
                        </Grid>
                    </Form>
                
     </Containerstudydetails>
     </React.Fragment>
    )
}