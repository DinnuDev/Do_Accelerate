import React, { useState, useContext, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { StudyDetailsJSON } from '../../Store/data'
import { Radio, Form, Icon, TextArea,Grid ,Button} from 'semantic-ui-react'
import StyledIcon from "../../Components/Icons/StyledIcon";
import { SubHeadings, Content, StudyDetailsHeading, StudyDetailsContent, ComponentTitle } from '../../Components/Typography/Typography'
import {HelperText} from '../../Components/Typography/TypographyCore'
import Button2 from '../../Components/Button/Button'
import { StudyFormInput } from '../../Components/Forms/FormFields.js'
import { DateInput } from 'semantic-ui-calendar-react';
import { TopBorderedGrid } from "../../Components/Grids/Grids";
import {PrimaryButton,StudyDetailsButton} from '../../Components/Button/ButtonCore'
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext'
import { updateStudyDetails } from '../../Services/StudyDashBoardServices' 
import Roles from '../../Utils/Roles.json';
import messages from '../../Utils/messages.json';
import {dateFormat} from '../../Utils/DateFormatAmPm.js';
import { AppContext } from '../../Store/AppContext';
import { getIsstudydetailsVisitsValid } from '../../Utils/validationservice'

const PencilIcon = styled(Icon)`
    &&&& {
        color:#0460a9;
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

const AngleWrapper = styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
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
function StudyDetails() {
    const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
    const { appState, appDispatch } = useContext(AppContext)
    const [studyDetailsVisibility, toggleVisibility] = useState(false);
    const [isEdit, toggleEdit] = useState(false);
    const [formValues, handleChange] = useState(dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails ?JSON.parse(JSON.stringify(dashBoardState.formatedData.studyDetails)):{});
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
        protocolTitle: false
    })
    const [isFormValid, handleisFormValid] = useState(true);
    const[dateErrorMessage,handleDateErrorMessage] = useState("");
    const dateValid = useRef(null);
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
      
    /*
    Function name: handleEdit
    Author:  Harsha Peddula
    Last Updated: 27/04/2020
    Description: Handles the edit feature
    Parameters: None
    
    */
    const handleEdit = () => {
        toggleEdit(!isEdit);
        toggleVisibility(!studyDetailsVisibility);
    }
    /*
    Function name: handleCancel
    Author:  Harsha Peddula
    Last Updated: 22/05/2020
    Description: Handles the cancel feature
    Parameters: None
    */
    const handleCancel = () => {
        toggleEdit(!isEdit);
        toggleVisibility(!studyDetailsVisibility);
        handleChange(JSON.parse(JSON.stringify(dashBoardState.formatedData.studyDetails,(k, v) => v === undefined ? null : v)));
        handleError({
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
            protocolTitle: false
        });
        // for (let key in dashBoardState.formatedData.studyDetails) {
        //     if(key !== 'last_upload' && key !== 'title') {
        //         if (dashBoardState.formatedData.studyDetails[key] === '') {
        //             handleisFormValid(false)
        //             break;
        //         }
        //         else {
        //             handleisFormValid(true)
        //         }
        //     }
        // }
        handleisFormValid(true)
    }
    /*
    Function name: formChange
    Author:  Harsha Peddula
    Last Updated: 27/04/2020
    Description: Handles the onChange form values and update the sctructure 
    Parameters: event,data
    */
    const formChange = (e, { name, value }) => {
        let validity = true;
        let date_regex = /^(0[1-9]|1\d|2\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;
        
        if (name === "planned_fpfv") {
            dateValid.current = date_regex.test(value);
            console.log( dateValid.current,value);
            //value = value.split('/').join('.');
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
                // if (formValues[key] === '') {
                //     // formErrors[key] = true;
                //     handleDateErrorMessage("Input field should not be empty");
                // }
                // } else if(!dateValid.current) {
                //     formErrors[key] = true;
                //     handleDateErrorMessage("Date should be in the format DD.MM.YYYY")
                // } 
                // else {
                //     // formErrors[key] = false;
                //     handleDateErrorMessage("");
                // }
            } 
            // else {
            //     if (formValues[key] === '') {
            //         formErrors[key] = true;
            //     }
            //     else {
            //         formErrors[key] = false;
            //     }
            // }
        }
        handleError({ ...formErrors })
        for (let val in formErrors) {
            if(val !== 'last_upload' && val !== 'title') {
            if (formErrors[val] === true) {
                validity = false;
                break;
            }
        }
        }
        handleisFormValid(validity);
       
    }
    const handleKeyDown = (e)=> {
        console.log(e.keyCode)
        // if(!(e.keyCode >= 97 && e.keyCode <= 105)) {
        //     e.preventDefault();
        // } 
        // if ((e.keyCode >= 96 && e.keyCode <= 105) || (e.keyCode === 8 || e.keyCode === 9 || e.keyCode === 13 || e.keyCode === 110 || e.keyCode === 190) || (e.keyCode >= 48 && e.keyCode <= 57)) {
            
        //   } else {
        //     e.preventDefault();
        //   }
        if(e.keyCode !== 8) {
            e.preventDefault();
        }
    }
    // const dispalyLastUploaddate=(lupd)=>{
    //  let displaydate=lupd && typeof lupd !==undefined && lupd.length>0&&lupd.split(" ")
    //  if(displaydate&&displaydate.length>0){
    //      return displaydate[0]
    //  }else{
    //      return lupd
    //  }
    // }
     /*
    Function name: formDate
    Author:  Harsha Peddula
    Last Updated: 27/04/2020
    Description: Handles the date formating to MM/DD/YYYY
    Parameters: date
    */
    function formatDate(date) {
        let d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2)
            month = '0' + month;
        if (day.length < 2)
            day = '0' + day;
            return [day, month, year].join('-');
    }
     /*
    Function name: formSubmit
    Author:  Harsha Peddula
    Last Updated: 27/04/2020
    Description: Handles the form Submission with validation
    Parameters: event
    */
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
        for (let val in formErrors) {
            if(val !== 'last_upload' && val !== 'title') {
                if (formErrors[val] === true) {
                    validity = false;
                    break;
                }
            }
        }
        handleisFormValid(validity);
        if(validity) {
            //dashBoardDispatch({type:'FETCHING',payload:true})
            updateStudyDetails(formValues)
            .then(res=>  {
               if(res.data.status === "SUCCESS"){
                formValues['_etag'] = res.data.etag[0]['_etag'];
                console.log("updated etag in study details.js",res.data.etag[0]['_etag'],formValues['_etag']);
                dashBoardDispatch({type:'STUDYDETAILS',payload:formValues});
                appDispatch({type : 'ISSTUDYDETAILSVISITVALID',payload:getIsstudydetailsVisitsValid(dashBoardState.formatedData.visitsData,formValues)})
                //dashBoardDispatch({type:'FETCHING',payload:false});
                toggleEdit(false);
                appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.studyDetailsSave, type : "success",  time: new Date()}})
               } else  if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
                appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
                }
                else {
                appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.studyDetailsFailed, type : "error", time: new Date()}})
 
               }
            })
            .catch(err =>  {
                //dashBoardDispatch({type:'FETCHING',payload:false});
                toggleEdit(false);
                })
            if( formValues['project_code'] === '' ||formValues['study_indication'] === '' 
            || formValues['study_code'] === '' ||formValues['study_phase'] === '' ||formValues['protocol_version'] === ''  
             || formValues['pediatric_study'] === '' || formValues['planned_fpfv'] === '' ||
            formValues['interventional_study'] === '' ||  formValues['healthy_volunteer'] === '') 
            {
                dashBoardDispatch({type:'STUDYDETAILSVALIDATION',payload:'red'});
            } 
            else if(formValues['title'] === '') {
                dashBoardDispatch({type:'STUDYDETAILSVALIDATION',payload:'amber'});
            } 
            else {
                dashBoardDispatch({type:'STUDYDETAILSVALIDATION',payload:'green'});
            }
            
        }
       
    }
    useEffect(() => {
        console.log(dashBoardState.role,'++++')
        if(dashBoardState.formatedData.studyDetails) {
            if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.studyDetails !== formValues) {
            handleChange(JSON.parse(JSON.stringify(dashBoardState.formatedData.studyDetails,(k, v) => v === undefined ? null : v)))
            }
        }
        return () => {  
        }
    }, [dashBoardState.formatedData.studyDetails])
     /*
    Function name: onCutCopyPaste
    Author:  Harsha Peddula
    Last Updated: 21/05/2020
    Description: Handles the prevention of cut copy paste
    Parameters: event
    */
    const onCutCopyPaste =(e)=> {
        e.preventDefault();
    }
    return (
            <TopBorderedGrid columns={16} >
                
                <Grid.Row style={{paddingBottom:'2rem',alignItems:'center'}}>
                    <Grid.Column width={isEdit?4:15}>
                        <ComponentTitle>Study Details</ComponentTitle>
                    </Grid.Column>
                    
                    {isEdit && 
                        <>
                            <Grid.Column width={6}>
                            <StyledText>{messages.studydetailsmessage}</StyledText>
                            </Grid.Column>
                            <Grid.Column width={6} textAlign="right">
                                <StudyDetailsButton type="submit" small={true} onClick={(e)=>formSubmit(e)} disabled={!isFormValid}>Save</StudyDetailsButton>
                                <StudyDetailsButton onClick={handleCancel} style={{backgroundColor:'#fff',border:'1px solid',color:'#0460A9',marginLeft:'14px'}}>Cancel</StudyDetailsButton>
                            </Grid.Column>
                            {/* <Grid.Column width={3} textAlign="right">
                                <StudyDetailsButton type="submit" small={true} onClick={(e)=>formSubmit(e)} disabled={!isFormValid}>Save</StudyDetailsButton>
                            </Grid.Column>
                            <Grid.Column width={3} textAlign="right">
                                <StudyDetailsButton onClick={handleCancel} style={{backgroundColor:'#fff',border:'1px solid',color:'#0460A9'}}>Cancel</StudyDetailsButton>
                            </Grid.Column> */}
                        </>
                    }
                    { !isEdit && dashBoardState.role==Roles.RoleOptions[0].value &&
                        <Grid.Column width={1} textAlign="right"> 
                            <PencilIcon style={{cursor:'pointer'}} name="pencil" onClick={handleEdit} />
                        </Grid.Column>
                    }
                </Grid.Row>
                {!isEdit  && <>
                    <Grid.Row>
                        <Grid.Column width={8} >
                            <StyledB>Project Code :</StyledB>
                            <Stylespan className="StudyValue" style={{wordBreak:'break-all'}}>{formValues.project_code}</Stylespan>
                        </Grid.Column>
                        <Grid.Column width={8} textAlign="right">
                            <StyledB>Study Indication :</StyledB>
                            <Stylespan className="StudyValueRight" style={{wordBreak:'break-all'}}>{formValues.study_indication}</Stylespan>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column width={8}>
                            <StyledB>Study Code :</StyledB>
                            <Stylespan className="StudyValue" style={{wordBreak:'break-all'}}>{formValues.study_code}</Stylespan>
                        </Grid.Column>
                        <Grid.Column width={8} textAlign="right">
                            <StyledB>Study Phase :</StyledB>
                            <Stylespan className="StudyValueRight" style={{wordBreak:'break-all'}}>{formValues.study_phase} </Stylespan>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column width={8}>
                            <StyledB>Protocol Version :</StyledB>
                            <Stylespan className="StudyValue" style={{wordBreak:'break-all'}}>{formValues.protocol_version} </Stylespan>
                        </Grid.Column>
                        <Grid.Column width={8} textAlign="right">
                            <StyledB>Last Upload Date : </StyledB>
                            <Stylespan className="StudyValueRight" style={{wordBreak:'break-all'}}>{dateFormat(formValues.created_on)}</Stylespan>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column width={8}>
                            <StyledB>Protocol Title </StyledB>
                            {/* <span className="StudyValue">{formValues.protocolTitle}</span> */}
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column width={16}>
                            <ProtocolTitle style={{wordBreak:'break-all'}}>
                                {formValues.title}
                            </ProtocolTitle>
                        </Grid.Column>
                    </Grid.Row>
                    {!studyDetailsVisibility &&
                        <Grid.Row>
                            <Grid.Column width={16}>
                                <AngleWrapper onClick={() => {
                                                        toggleVisibility(!studyDetailsVisibility);
                                                    }}>
                                    <StyledIcon  name="angle double down" />
                                </AngleWrapper>
                            </Grid.Column>
                        </Grid.Row>
                        
                    }
                    {studyDetailsVisibility &&
                        (
                            <>

                                <Grid.Row>
                                    <Grid.Column width={8}>
                                        <StyledB>Planned FPFV :</StyledB>
                                        <Stylespan className="StudyValue">{formValues.planned_fpfv}</Stylespan>
                                    </Grid.Column>
                                    <Grid.Column width={8} textAlign="right">
                                        <StyledB>Pediatric Study :</StyledB>
                                        <Stylespan className="StudyValueRight">{ (formValues.pediatric_study !== null&& formValues.pediatric_study !== ""  )?formValues.pediatric_study === true ?'Yes':'No':''}</Stylespan>
                                    </Grid.Column>
                                </Grid.Row>
                                <Grid.Row>
                                    <Grid.Column width={8}>
                                        <StyledB>Interventional Study :</StyledB>
                                        <Stylespan className="StudyValue">{(formValues.interventional_study !== null && formValues.interventional_study !== "" )? formValues.interventional_study === true ?'Yes':'No':''}</Stylespan>
                                    </Grid.Column>
                                    <Grid.Column width={8} textAlign="right">
                                        <StyledB>Healthy Volunteer Study :</StyledB>
                                        <Stylespan class="StudyValueRight">{(formValues.healthy_volunteer !== null && formValues.healthy_volunteer !== "")? formValues.healthy_volunteer === true ?'Yes':'No':''}</Stylespan>
                                    </Grid.Column>
                                </Grid.Row>
                                <Grid.Row>
                                    <Grid.Column width={16}>
                                        <AngleWrapper onClick={() => toggleVisibility(false)}>
                                            <StyledIcon name="angle double up" />
                                        </AngleWrapper>
                                    </Grid.Column>
                                </Grid.Row>
                            </>)}
                </>
                }
                {isEdit &&
                    <Form >
                        <Grid>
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
                        <Grid.Row style={{paddingBottom:0}}>
                            <Grid.Column width={6}>
                                <Form.Field >
                                    <Content>Protocol Version* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.protocol_version} name="protocol_version" onChange={formChange} value={formValues.protocol_version} />
                                    {formErrors.protocol_version && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field>
                            </Grid.Column>
                            {/* <Grid.Column width={6}> */}
                                {/* <Form.Field required error={formErrors.protocolTitle}>
                                    <Content>Protocol Title* </Content>
                                    <StudyFormInput name="protocolTitle" onChange={formChange} value={formValues.protocolTitle} />
                                </Form.Field> */}
                            {/* </Grid.Column> */}
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={2}></Grid.Column>
                            <Grid.Column width={6} style={{alignSelf:'center'}}>
                                {/* <Form.Field >
                                    <Content>Protocol Version* </Content>
                                    <StudyFormInput autoComplete="off" maxLength="255" error={formErrors.protocolVersion} name="protocolVersion" onChange={formChange} value={formValues.protocolVersion} />
                                    {formErrors.protocolVersion && <ErrorMsg>Input field should not be empty</ErrorMsg>}
                                </Form.Field> */}
                                <StyledB>Last Upload Date : </StyledB>
                                {/* <span className="StudyValueRight">{formValues.created_on}</span> */}
                                <Stylespan>{dateFormat(formValues.created_on)}</Stylespan>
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
                        {/* <Grid.Row>
                            <Grid.Column width={16} textAlign="right">
                                <Button2 type="submit" disabled={!isFormValid}>Save</Button2>
                                <CancelButton onClick={handleEdit}>Cancel</CancelButton>
                            </Grid.Column>
                        </Grid.Row> */}
                        </Grid>
                    </Form>
                }
            </TopBorderedGrid>

    )
}

export default StudyDetails