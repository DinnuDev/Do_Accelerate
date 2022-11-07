import React, { useState, useReducer, useContext, useEffect ,useRef } from 'react'
import styled from 'styled-components'
import StudyDetails from '../PageComponents/StudyDetails/StudyDetails'
import Visits from '../PageComponents/Visits/Visits'
import UserListings from '../PageComponents/UsersListings/UsersListings'
import DropDownCore from '../Components/DropDown/DropDownCore'
import DragDropContext from '../PageComponents/Accesable/DragDropContext'
import LeftSidebar from '../PageComponents/StudyDetails/LeftSidebar'
import AppSideBar from '../Components/SideBar/AppSideBar'
import Infoicon from '../Assets/img/Infoicon.svg'
import Warningred from '../Assets/img/Warningred.svg'
import { StudyDetailsHeading } from '../Components/Typography/Typography'
import { MainContainer } from '../Components/Container/Container'
import { NoPaddedSegment } from '../Components/Segments/Segments'
import AssessmentSchedule from '../PageComponents/AssessmentSchedule/AssessmentSchedule'
import { CartTable } from '../PageComponents/CartLabelTable/CartTable'
import { StudyDashbaordContext } from '../Store/StudyDashboardContext'
import {
  StepCircle,
  StyledStepGroup,
  StyledStep
} from '../Components/StepValidatior/Validator'
import { StepDescription, Grid, Message, Image, Icon ,Button , Dropdown , Sticky} from 'semantic-ui-react'
import { getStudyDetails,getVersionUpdates } from '../Services/StudyDashBoardServices'
import BlockUi from 'react-block-ui'
import 'react-block-ui/style.css'
import { AppContext } from '../Store/AppContext'
import greencart from '../Assets/img/green_cart_icon.svg'
// import { SemanticToastContainer } from 'react-semantic-toasts';
import ValidationModal from '../Components/ValidationModal/ValidationModal';
import _ from 'lodash';
import UploadFileModal from '../PageComponents/UploadProtocolModal/UploadProtocol/UploadFileModal';
import VersionUpdateModal from '../PageComponents/VersionUpdate/VersionUpdateModal';
import Roles from '../Utils/Roles.json';

const VersionUpdateBtn = styled(Button)`
&&&&{
    background: #0460a9;
    color: white;
    border-radius: 2px;
    float : right;
    margin-bottom: 5px;
  }

`
const StyledImg = styled(Image)`
  &&& {
    display: inline-block;
    width: 34px;
    height: 34px;
    margin-right: 0.5rem;
    line-height: 1.7rem;
    top: 50px;
    padding-left: 0px;
    right: calc(100% - 9px);
    z-index: 1;
    border-radius: 50%;
    position: absolute;
    text-align: center;
  }
`
const StudyDashBoardWrapper = styled.div`
  // margin: 0px 5%;
  //margin-left:3%;
`

const AppSideBarPosition = styled.div`
  position: fixed;
  right: 0;
  padding: 1em;
  background: #fff;
  height: 100%;
  cursor: pointer;
  top: 65px;
  display: flex;
  flex-direction: column;
  z-index: 2;
  img {
    margin-bottom: 11px;
  }
`

const StyledBlocker = styled(BlockUi)`
   {
    &&&& {
      .block-ui-overlay {
        background-color: #555;
      }
      .block-ui-container {
        position: absolute;
        z-index: 1;
        right: -22px;
        bottom: 0;
        left: 0;
        height: 100%;
        min-height: 2em;
        cursor: wait;
        overflow: hidden;
      }
      .block-ui-message-container {
        top: 10%;
      }
    }
  }
`

const SDMessage = styled(Message)`
   {
    &&&& {
      &.ui.message {
        width: 100%;
      }
    }
  }
`
const ButtonText = styled.div`
  text-align: left;
  font-size: 13px;
  font: Regular Segoe UI;
  letter-spacing: 0px;
`

const UpdateButton = styled(Button)`
  &&&&{
    background: #0460a9;
    color: white;
    border-radius: 0;
    //margin-left: 180px;
  }
`;

const StyledDropdown = styled(Dropdown)`
     &&&&{
            // border: 1px solid #acacac;
            // color: black;
            // border-radius: 5px;
         }
      &.ui.fluid.dropdown{
        width: max-content;
         text-align: right;
        background: #0460a9 !important;
        float: right;
        color: aliceblue;
      }
          &.ui.fluid.dropdown.text{
      color:white
      }
      &.ui.dropdown:not(.button)>.default.text{
         color:white 
      } 
  `

function StudyDashbaord () {
  const { dashBoardState, dashBoardDispatch, loading } = useContext(
    StudyDashbaordContext
  )
  const [visibleInformation, toggleSideBarvisibleInformation] = useState(false)
  const [visibleWarning, toggleWarning] = useState(false)
  const [showSDMessage, handleSDMessage] = useState(false)
  const [validation, setValidation] = useState('none')
  const [crfvalidation, setCrfValidation] = useState('none');
  const [visitvalidation, setVisitValidation] = useState('none')
  const [assessmentValidation, setassessmentValidation] = useState('none')
  const [openModal, toggleModal] = useState(false);
  const [openVUModal,toggleVUModal] = useState(false);
  const [dropDownValue, setdropDownValue] = useState('');
  const stickyref = useRef(null);

  const closeModal = () => {
    toggleModal(false);
    setdropDownValue('')
  }
  const closeVUModal = () => {
    toggleVUModal(false);
  }
  const openVersionUpdateModal = () => {
    toggleVUModal(true);
  }

  const validationPopup = () => {
    // if(dashBoardState.formatedData.isStudyDetailsValid !== 'green') {
    //   setValidation('block');
    // }
    setValidation('block')
  }
  const crfValidationPopup = () => {
    setCrfValidation('block')
  }
  const visitValidationPopup = () => {
    setVisitValidation('block');
  }
  const assessmentValidationPopup = () => {
    setassessmentValidation('block');
  }
  const validationClose = () => {
    setValidation('none')
  }
  const crfValidationClose = () => {
    setCrfValidation('none')
  }
  const visitValidationClose = () => {
    setVisitValidation('none');
  }
  const assessmentValidationClose = () => {
    setassessmentValidation('none');
  }
  const greenStudy = () => {
    return 'All fields are filled as expected'
  }
  const findDuplicatesArray = (arr) => {
    let sorted_arr = arr.slice().sort(); 
    let results = [];
    for (let i = 0; i < sorted_arr.length - 1; i++) {
      if (sorted_arr[i + 1] == sorted_arr[i]) {
        results.push(sorted_arr[i]);
      }
    }
    results = _.uniq(results);
    return results;
  }
  const findDuplicates = (keyName)  => {
    let visitInfo = dashBoardState.formatedData.visitsData;
    
    let visittFolderUnique = visitInfo.map(e => e[keyName]).filter(j => j !== '');
    let duplicateVisitIds = findDuplicatesArray(visittFolderUnique);
    // let duplicateVisitIds = visitInfo.map(e => e[keyName]).filter(k => k!=='').map((e, i, final) => final.indexOf(e) !== i && i)
    // .filter((obj)=> visitInfo[obj])
    //  .map(e => visitInfo[e][keyName])
     return duplicateVisitIds;
  }
  const getVisitDetailsErros = () => {
    let visitValidationErrors = [];
    const visitDetails = dashBoardState.formatedData.visitsData;
    // visitDetails.push({"created_by": "SWAINPR2",
    // "created_on": "15/08/20",
    // "day": "-21 to -1",
    // "doc_types": "visit_details",
    // "epoch": "Screening",
    // "folderLevelDynamic": "",
    // "folderName": "Screening",
    // "folderOID": 20,
    // "id": "6a6b1bf1-aa04-482e-bf30-d946b69f957f",
    // "month": "",
    // "ordinal": 1,
    // "study_code": "CLAG525B9595",
    // "updated_by": "",
    // "updated_on": "",
    // "visitName": "Screening",
    // "visitNumber": 20,
    // })
    // let emptyFolderName = visitDetails.find(el=>el.folderName === '');
    let emptyFolderName = visitDetails.filter((emptyItem) => {
      if(emptyItem.folderName === '') {
        return emptyItem
      }
    });
    if(emptyFolderName && emptyFolderName.length > 0) {
      // emptyFolderName.forEach((visit) => {
      //   let folderError = visit.folderName + '';
      //   visitValidationErrors.push()
      // })
        visitValidationErrors.push('Folder Name is a mandatory field. And hence, cannot be blank');
    }
    let duplicatefolderNames = findDuplicates('folderName')
     if(duplicatefolderNames.length>0) {
      duplicatefolderNames.map((visitDup) => {
        let folderNameUnique = "Folder Name is a unique field. And hence, "+ visitDup+ " must only be associated with one visit/ folder"
        visitValidationErrors.push(folderNameUnique);
       })
     }
     let duplicateformOidIds = findDuplicates('folderOID')
     if(duplicateformOidIds.length>0) {
      duplicateformOidIds.map((visitDuplicate) => {
        let formOidUnique = "Folder OID is a unique field. And hence, "+ visitDuplicate+ " must only be associated with one visit/ folder"
        visitValidationErrors.push(formOidUnique);
       })
     }
     return visitValidationErrors;
}
  const amberStudy = (fieldValue, fieldName) => {
    if (fieldValue === '') {
      let updateFieldName = fieldName.replace(/ /g, '_')
      const nameCapitalized =
        updateFieldName.charAt(0).toUpperCase() + updateFieldName.slice(1)
      return (
       '"Protocol" title is an optional field. And hence, can be left blank'
      );
    }
  }

  const fieldValidation = (fieldValue, fieldName, type) => {
    let studyDetailsList = {
      'title': 'Title',
      'project_code': "Project Code",
      'planned_fpfv': "Planned FPFV",
      'protocol_version': "Protocol Version",
      'study_indication': "Study Indication",
      'study_phase':"Study Phase",
      'interventional_study': "Interventional Study",
      'pediatric_study': "Pediatric Study",
      'healthy_volunteer': "Healthy Volunteer"
    }
    if (studyDetailsList.hasOwnProperty(fieldName)) {
      if (fieldValue === '') {
        // let updateFieldName = fieldName.replace(/ /g, '_')
        // const nameCapitalized =
        //   updateFieldName.charAt(0).toUpperCase() + updateFieldName.slice(1)
        //   console.log('kkkr', nameCapitalized,updateFieldName);
        if(fieldName === 'title') {
          return studyDetailsList[fieldName] + ' is an optional field. And hence, can be left blank.'
        } else {
          return studyDetailsList[fieldName] + ' is a mandatory field.'

        }
      }
    }
  }
  const amberCrf = () => {
    return '"I don’t know’ section is not empty. It is recommended to categorize/ delete the assessments within this section in order to ensure recommendations are displayed for all the required assessments from the uploaded protocol”'
  }
  const greenCrf = () => {
    return 'All assessments have been categorized as expected'
  }
  const folderOidBlank = () => {
    let emptyFolderOID = dashBoardState.formatedData.visitsData.filter(el=>el.folderOID === '');
    console.log(emptyFolderOID, 'kdp')
    let folderOidBlankArray = [];
    if(emptyFolderOID && emptyFolderOID.length > 0) {
      emptyFolderOID.map((foderOidBl) => {
        folderOidBlankArray.push("Folder OID for "+ foderOidBl.folderName+ " is left blank. Although, Folder OID is an optional field, it is recommended to fill this information as it will be required during ALS generation");
      })
    }
    return folderOidBlankArray;
  }
  const getassessmentErrors = () => {
    const crfAssessments = dashBoardState.formatedData.assesments.crf;
    let visitIds =dashBoardState.formatedData.visitsData.map(visit => (visit.id));
    let results = crfAssessments.map(crf => {            
      let visits = dashBoardState.formatedData.assessmentSchedule.filter(ele=>ele.assessment_id ===crf.id && ele.is_checked);
     if(visits.length === 0) {
        return crf
     }
  });
  let visitMappings = dashBoardState.formatedData.visitsData.map(visitID => {
    let assesments = dashBoardState.formatedData.assessmentSchedule.filter(ele=>ele.visit_id === visitID.id && ele.is_checked);
    
    if(assesments.length === 0) {
       return visitID;
    } 
  });
  
  
//   let listOfVisits = dashBoardState.formatedData.visitsData;
//   let arrayofVisits = [];
//   let visitMappings = listOfVisits.map(visitID => {
//     let assesments = dashBoardState.formatedData.assessmentSchedule.filter(ele=>ele.visit_id === visitID.id && ele.is_checked );
//     return{
//       res1:crfAssessments.map(crf=>{
//       let filteredAssessments = assesments.find(ele=>ele.assessment_id === crf.id);
//       if(filteredAssessments === undefined) {
//         arrayofVisits.push(visitID)
//       }
//   })
// }
    
// });
results = results.filter(function (element) {
  return element !== undefined
})
visitMappings = visitMappings.filter(function (element) {
  return element !== undefined
})
let resultErrors = [];
  if(results.length> 0) {
    results.map((resCrf) => {
      resultErrors.push("No folders are mapped to the CRF Assessment, " +resCrf.name);
    })
  }
  if(visitMappings.length > 0) {
    visitMappings.map((visitMap) => {
      resultErrors.push("No assessment are mapped to the folder, " +visitMap.folderName);
    })
  }
    return resultErrors;
  }
  /* validations checking */

  const validationsChecking = type => {
    let validationsArray = []
    if (type === 'study_details') {
      const studyDetailsInfo = dashBoardState.formatedData.studyDetails;
      if (dashBoardState.formatedData.isStudyDetailsValid === 'red') {
        Object.keys(studyDetailsInfo).forEach(item => {
          validationsArray.push(
            fieldValidation(studyDetailsInfo[item], item, type)
          )
        })
      } else if (dashBoardState.formatedData.isStudyDetailsValid === 'amber') {
        validationsArray.push(
          amberStudy(studyDetailsInfo.title, 'Protocol Title')
        )
      } else if (dashBoardState.formatedData.isStudyDetailsValid === 'green') {
        validationsArray.push(greenStudy())
      }
    } else if (type === 'crf') {
      let crfData = dashBoardState.formatedData.assesments
      if (dashBoardState.formatedData.isCRFSectionValid === 'amber') {
        if (crfData.idontknow.length > 0) {
          validationsArray.push(amberCrf())
        }
      } else if (dashBoardState.formatedData.isCRFSectionValid === 'green') {
        validationsArray.push(greenCrf())
      }
    } else if(type === 'visits') {
      if (dashBoardState.formatedData.isVisitSectionValid === 'red') {
      let errorVisitValidations = getVisitDetailsErros();
        errorVisitValidations.map((visitItem) => {
        validationsArray.push(visitItem);
      })   
      let arrayFolderOid = folderOidBlank();
      validationsArray = [...validationsArray, ...arrayFolderOid];
    } else if(dashBoardState.formatedData.isVisitSectionValid === 'amber') {
      // return validationsArray.push(folderOidBlank());
      let arrayFolderOid = folderOidBlank();
      validationsArray = [...validationsArray, ...arrayFolderOid];
    } else if(dashBoardState.formatedData.isVisitSectionValid === 'green') {
      validationsArray.push('All visits/ folders are updated as expected');
    }
  } else if(type === 'assessments') {
      if(dashBoardState.formatedData.isAssessmentValid === 'green') {
         validationsArray.push('All assessments are mapped to the folders as expected');
      } else if(dashBoardState.formatedData.isAssessmentValid === 'amber') {
        let assessmentErrors = getassessmentErrors();
        validationsArray = [...validationsArray, ...assessmentErrors];
      }
  }
    validationsArray = validationsArray.filter(function (element) {
      return element !== undefined
    })
    return validationsArray
  }
  const dropDownoptions = [
    { key: 'Protocol', text: <ButtonText>Protocol</ButtonText>, value: 'Protocol' },
    {
      /* { key: "protocol",  text: "Protocol", value: "protocol" },
    { key: "ipsum",  text: "Ipsum", value: "ipsum" },
{ key: "lorem",  text: "Lorem Ipsum", value: "lorem" },*/
    }
  ]
  const dropDownCallBack = (e, result) => {
    if(result.value==="Protocol"){
      toggleModal(true)
      setdropDownValue(result.value)
    }
  }
  const getIconName = value => {
    switch (value) {
      case 'green':
        return 'check circle'
      case 'amber':
        return 'exclamation circle'
      case 'red':
        return 'exclamation circle'
      default:
        return ''
    }
  }
  const getColor = val => {
    switch (val) {
      case 'green':
        return '#6BB700'
      case 'amber':
        return '#EC9A1E'
      case 'red':
        return '#E74A21'
      default:
        return ''
    }
  }
  const formContentSD = color => {
    switch (color) {
      case 'amber':
        return 'Protocol Title is empty'
      case 'red':
        return 'Planned FPFPV is empty'
      default:
        break
    }
  }
  const { appState, appDispatch } = useContext(AppContext)
  const versionUpdateCount = (appState && appState.versionUpdates) ? appState.versionUpdates.length : 0;
  useEffect(() => {
    console.log("spp state modal",appState.triggerVUModal);
   if(appState.triggerVUModal) {
     let modalStatus = appState.triggerVUModal;
     console.log("modal status",modalStatus);
     if(modalStatus) {
       toggleVUModal(true);
        appDispatch({type:'triggerVUModal',payload:false}); 
     }
   }
  }, [appState.triggerVUModal])
  return (
    <>
      {/* <topMargin />
            <LeftSidebar/> */}
      <StyledBlocker tag='div' blocking={dashBoardState.loading}>
        {/* <AppSideBarPosition>
      <div style={{marginTop : '30%'}}>
        <img
          className="icons-class"
          alt="Information"
          src={Infoicon}
          onClick={() => toggleSideBarvisibleInformation(true)}
        /></div>
        <AppSideBar
          title={
            "Information"
          }
          direction="right"
          animation="overlay"
          width="very wide"
          onHide={() => toggleSideBarvisibleInformation(false)}
          visible={visibleInformation}
          onClick={() => toggleSideBarvisibleInformation(false)}
        ></AppSideBar>
        {/* <img
          className="icons-class"
          alt="Warning"
          src={Warningred}
          onClick={() => toggleWarning(true)}
        /> 
      </AppSideBarPosition> */}
        <LeftSidebar role={dashBoardState.role} />
        <StudyDashBoardWrapper>
          <MainContainer>
            {/* <NoPaddedSegment basic>
            <h2>
              Study Dashboard
              <DropDownCore
                options={dropDownoptions}
                button={true}
                onChangeCB={dropDownCallBack}
              />
            </h2>
          </NoPaddedSegment> */}
            <Grid>
             
              <Grid.Row>
                <Grid.Column width={9}>
                  <h2 style={{ fontFamily: 'Segoe UI SemiBold' }}>
                    Study Dashboard
                  </h2>
                </Grid.Column>
                <Grid.Column width={7}>
                          {
                  dashBoardState.role===Roles.RoleOptions[0].value || dashBoardState.role===Roles.RoleOptions[0].Key ?
                       <>
                    <StyledDropdown clearable options={dropDownoptions}
                    placeholder="Upload"                  
                      onChange={dropDownCallBack}
                      value={dropDownValue}
                      fluid 
                       selection
                       clearable={true}
                       selectOnBlur={false} />
                       {
                         /*
                          <DropDownCore
                      options={dropDownoptions}
                      value={dropDownValue}              
                      placeholder="Upload"                  
                      onChangeCB={dropDownCallBack}
                      clearable={true}
                    />
                          */
                       }
                    
                    <UploadFileModal open={openModal} onClose={closeModal} isEdit={true} closeOnDimmerClick />
                  </>:null
                }
                 <VersionUpdateBtn onClick={openVersionUpdateModal}><i class="file archive outline icon"></i>Version Updates({versionUpdateCount})</VersionUpdateBtn>
           { (appState && appState.versionUpdates) ?
             <VersionUpdateModal openVU={openVUModal} onCloseVU={closeVUModal}/> : ""}
                
              
                </Grid.Column>
            
                {/*
                   <Grid.Column width={3}>
                <UpdateButton floated="right" onClick={() => toggleModal(true)} size='mini'>Upload</UpdateButton>
                <UploadFileModal open={openModal} onClose={closeModal} isEdit={true} closeOnDimmerClick />
                </Grid.Column>*/}
               
             
              
              </Grid.Row>
           
              {/* <Grid.Row>
            <Grid.Column width={16} >
              <DropDownCore
                options={dropDownoptions}
                button={true}
                onChangeCB={dropDownCallBack}
              />
            </Grid.Column>
          </Grid.Row> */}
            </Grid>
              
           
            <StyledStepGroup vertical>
              <StyledStep>
                {/* <StepCircle 
                  color="#6BB700"
                  name="cart circle"
                  size="mini"
                  top="55"
/>*/}
                <StyledImg src={greencart} />
                <StepDescription>
                  {dashBoardState.formatedData &&
                  dashBoardState.formatedData.studyDetails ? (
                    <CartTable />
                  ) : null}
                </StepDescription>
              </StyledStep>
              <StyledStep>
                {showSDMessage && (
                  <SDMessage
                    onDismiss={() => handleSDMessage(!showSDMessage)}
                    warning={
                      dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isStudyDetailsValid ===
                        'amber'
                    }
                    content={formContentSD(
                      dashBoardState &&
                        dashBoardState.formatedData &&
                        dashBoardState.formatedData.isStudyDetailsValid
                    )}
                    error={
                      dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isStudyDetailsValid === 'red'
                    }
                  />
                )}
                <StepCircle
                  color={getColor(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isStudyDetailsValid
                  )}
                  name={getIconName(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isStudyDetailsValid
                  )}
                  size='tiny'
                  top='38'
                  onClick={validationPopup}
                />
                {validation === 'block' ? (
                  <ValidationModal
                    validationClose={validationClose}
                    validations={validationsChecking('study_details')}
                    color = {getColor(dashBoardState.formatedData.isStudyDetailsValid)}
                  />
                ) : (
                  ''
                )}
                <StepDescription>
                  <StudyDetails />
                </StepDescription>
              </StyledStep>
              <StyledStep>
                <StepCircle
                  color={getColor(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isCRFSectionValid
                  )}
                  name={getIconName(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isCRFSectionValid
                  )}
                  size='tiny'
                  top='41'
                  onClick={crfValidationPopup}
                />
                {crfvalidation === 'block' ? (
                  <ValidationModal
                    validationClose={crfValidationClose}
                    validations={validationsChecking('crf')}
                    color = {getColor(dashBoardState.formatedData.isCRFSectionValid)}
                  />
                ) : (
                  ''
                )}
                <StepDescription>
                  <DragDropContext />
                </StepDescription>
              </StyledStep>
              <StyledStep>
                <StepCircle
                  color={getColor(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isVisitSectionValid
                  )}
                  name={getIconName(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isVisitSectionValid
                  )}
                  size='tiny'
                  top='41'
                  onClick = {visitValidationPopup}
                />
                {visitvalidation === 'block' ? (
                  <ValidationModal
                    validationClose={visitValidationClose}
                    validations={validationsChecking('visits')}
                    color = {getColor(dashBoardState.formatedData.isVisitSectionValid)}
                  />
                ) : (
                  ''
                )}
                <StepDescription>
                  <Visits />
                </StepDescription>
              </StyledStep>
              <StyledStep>
                <StepCircle
                  color={getColor(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isAssessmentValid
                  )}
                  name={getIconName(
                    dashBoardState &&
                      dashBoardState.formatedData &&
                      dashBoardState.formatedData.isAssessmentValid
                  )}
                  size='tiny'
                  top='40'
                  onClick = {assessmentValidationPopup}
                />
                {assessmentValidation === 'block' ? (
                  <ValidationModal
                    validationClose={assessmentValidationClose}
                    validations={validationsChecking('assessments')}
                    color = {getColor(dashBoardState.formatedData.isAssessmentValid)}
                  />
                ) : (
                  ''
                )}
                <StepDescription>
                  <AssessmentSchedule />
                </StepDescription>
              </StyledStep>
              <StyledStep>
                <StepCircle
                  color={getColor('green')}
                  name={getIconName('green')}
                  size='tiny'
                  top='50'
                />
                <StepDescription>
                  <UserListings />
                </StepDescription>
              </StyledStep>
            </StyledStepGroup>
          </MainContainer>
        </StudyDashBoardWrapper>
      </StyledBlocker>
    </>
  )
}

export default StudyDashbaord
