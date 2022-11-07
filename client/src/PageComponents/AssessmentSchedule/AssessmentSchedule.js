import React, {useState,useEffect,useRef,useContext,useLayoutEffect} from 'react'
import { Grid, Icon, Table,Pagination,Button } from "semantic-ui-react";
import styled from "styled-components";
import { StyledCheckBox } from '../../Components/Forms/FormFields'
import {Headers,Title} from '../../Components/Typography/TypographyCore'
import {ComponentSpan} from '../../Components/Typography/Typography'
import { PrimaryButton,StudyDetailsButton } from '../../Components/Button/ButtonCore'
import useFullscreenStatus from "../../Utils/UseFullScreenStatus";
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext';
import assessmentschedule from '../../Assets/img/assessmentschedule.svg';
import { editAssessmentSchedule,assessment_schedule_validation } from '../../Services/StudyDashBoardServices';
import BlockUi from 'react-block-ui';
import 'react-block-ui/style.css';
import Fullscreen from "react-full-screen";
import Roles from '../../Utils/Roles.json';
import messages from '../../Utils/messages.json';
import { AppContext } from '../../Store/AppContext';
const MaximizableContainer=styled.div`
    display: flex;
    flex-direction: ${props=> props.isfullscreen ==='true'?'column-reverse':'row'};
    ${props=>props.isfullscreen ==='true'?'justify-content: flex-end;':''};
    ${props=>props.isfullscreen ==='true'?'align-items: flex-end;':''};
    ${props=>props.isfullscreen ==='true'?'padding: 2rem;':''};
    ${props=>props.isfullscreen ==='true'?'background-color: #efefef':'#efefef'};
`;
const AssessmentScheduleTable = styled(Table)` {
    font-family:"Segoe UI Semibold";
  &.ui.table {
    border : none;
  }
  &.ui.table:last-child {
    border-bottom: 1px solid rgba(34,36,38,.1);
  }
  &.ui.table >tbody > tr:first-child td  {
    border-top:1px solid rgba(34,36,38,.1);
  }
//   &.ui.table tr th:first-child,td:first-child {
//       position:sticky;
//       left:0;
//       top:0;
//       background:#fff;
//   }
  &.ui.table thead th {
      border-bottom:none;
      background:none;
  }
//   tbody tr:nth-child(odd){
//     background-color: #4C8BF5;
//     color: #fff;
//   }
}
`;
const StyledText = styled.div`
font-size : 0.875rem;
font-family : "Segoe UI Semibold";
color : #F5A623;
`
const StyledBlocker =  styled(BlockUi)`{
    &&&& {
      .block-ui-overlay {
        background-color: #555;
        width:100%;
      }
      .block-ui-container{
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
        top:10%;
      }
    }
  }`;
const AssessmentScheduleGrid = styled(Grid)`
    &&&&&&&{
        border-top: ${props=>props.isfullscreen === 'true'?'':'4px solid #0460a9'};
        background: #fff;
        box-shadow: 0 3px 10px 0 rgba(10, 10, 10, 0.16);
        padding: 20px;
        margin-top:${props=>props.isfullscreen === 'true'? '':'30px'};
        // @media only screen and (min-width: 1200px) .ui.grid.container {
        //     ${props=>props.isFullscreen?'width:100%':''};
        // }
        width:100%!important ;
        ${props=>props.isfullscreen === 'true'?'overflow-y:auto;':''};
        // ${props=>props.isfullscreen ==='true' && props.loading?'background-color: #555;':''}
        // ${props=>props.isfullscreen ==='true' && props.loading?'cursor: wait;':''}
    }
   
`;

const AssessmentSchedulePaginator = styled(Pagination)`
  &&&& {
    &.ui.menu {
        border:none;
        box-shadow:none;
    }
    [type="firstItem"] {
        display : none;
    }
    [type="pageItem"] {
        display : none;
    }
    [type="ellipsisItem"] {
        display : none;
    }
    [type="lastItem"] {
        display : none;
    }
    &.ui.menu .item:before {
        background : none;
    }
  }
`;
function AssessmentSchedule() {
    const { appState, appDispatch } = useContext(AppContext);
    const { dashBoardState,dashBoardDispatch } =  useContext(StudyDashbaordContext);
    const [assessmentVisbility,toggleAssessment] = useState(false);
    const [isEdit,toggleEdit ] = useState(false);
    const [assessmentSchedule,setState]=useState({visitAssesments :dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.assessmentSchedule ?dashBoardState.formatedData.assessmentSchedule:[]});
    const [rowData,handleRowData] = useState([]);
    const [crfAssessments,handleCRFAssessments] = useState(dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf ? dashBoardState.formatedData.assesments.crf.sort((a,b)=>{ 
        if(a["ordinal"] && b["ordinal"]) {
           return a["ordinal"] - b["ordinal"]
        }
      }):[]);
    const [visits,handleVisitsCount] = useState(JSON.parse(JSON.stringify(dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.visitsData?dashBoardState.formatedData.visitsData:[])));
    const [paginationRows,handlePaginationRows]= useState([]);
    const [paginationColumns,handlePaginatonColumns] = useState([]);
    const [isFirstPage,handleFirstPage] = useState(false);
    const [isLastPage,handleLastPage] = useState(false);
    const [fs,handleFS] = useState(false);
    const[backEndArray,handleBackEndArray] = useState([]);
    const [assessment_validation,setAsv] = useState([])
    //const[rowdateDuplicate,handlerowdataDuplicate] = useState([]);
    //const [dataPerPage,handleDataPerPage] = useState(7);
    const maximizableElement = useRef(null);
    const rowPaginationData = useRef(null);
    let isFullscreen, setIsFullscreen;
    let errorMessage;
    let currentPage = useRef(1);
    let dataPerPage = useRef(7);
    try {
        [isFullscreen, setIsFullscreen] = useFullscreenStatus(maximizableElement);
    } catch (e) {
        errorMessage = "Fullscreen not supported";
        isFullscreen = false;
        setIsFullscreen = undefined;
    }
    useEffect(() => {
        if(dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf) {
            if(dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf !== crfAssessments) {
                handleCRFAssessments(dashBoardState.formatedData.assesments.crf);
                
            }
        }
        createCRFRows();
        handlePageChange();

        return () => {
            
        }
    }, [dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf])
    useEffect(() => {
        if(dashBoardState.formatedData.visitsData) {
            if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData !== visits) {
                handleVisitsCount(dashBoardState.formatedData.visitsData);
                
            }
        }
       // document.addEventListener("msfullscreenchange",handleMSEscExitFullscreen)
        createCRFRows();
        handlePageChange();
        return () => {
           // document.removeEventListener("msfullscreenchange",handleMSEscExitFullscreen)
        }
    }, [dashBoardState.formatedData.visitsData])
    useEffect((e,data)=>{
        if(dashBoardState.formatedData.assessmentSchedule){
            if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.assessmentSchedule !== assessmentSchedule.visitAssesments){
                setState({visitAssesments:dashBoardState.formatedData.assessmentSchedule});
                
            }
        }
        createCRFRows(); 
        handlePageChange();
        // if(dashBoardState && dashBoardState.visitsData !== visits) {
        //     handleVisitsCount(dashBoardState.visitsData);
            //handleCRFAssessments(dashBoardState.assesments.crf);
            //createCRFRows(); 
           // handlePageChange();
            document.addEventListener("fullscreenchange",handleEscExitFullscreen)
        // }
        return()=>{
           document.removeEventListener("fullscreenchange",handleEscExitFullscreen)
        }
    },[dashBoardState.formatedData.assessmentSchedule])
    
    /*
    Function name: handleEscExitFullscreen
    Author:  Harsha Peddula
    Last Updated: 26/05/2020
    Description: Method to handle full screen exit on esc click
    Parameters: None
    */
    const handleEscExitFullscreen = (e) => {
        if (!document.fullscreenElement) {
            handleFS(false);
            dataPerPage.current = 7;
            handlePageChange();
            maximizableElement.current.node.scrollIntoView({behavior: "smooth"});
        }
    }
    /*
    Function name: handleMSEscExitFullscreen
    Author:  Harsha Peddula
    Last Updated: 30/05/2020
    Description: Method to handle full screen exit on esc click IE
    Parameters: None
    */
    const handleMSEscExitFullscreen = () => {
        if(!document.msFullscreenElement) {
            handleFS(false);
            dataPerPage.current = 7;
            handlePageChange();
        }
    }

    /*
    Function name: handleFullscreen
    Author:  Harsha Peddula
    Last Updated: 26/05/2020
    Description: Method to set and exit from full screen
    Parameters: None
    */
    const handleFullscreen = (e) => {
        if(!document.msFullscreenElement && !fs) {
            if(!maximizableElement.current) return;
            if(maximizableElement.current.msRequestFulScreen){
                maximizableElement.current.msRequestFulScreen();
                dataPerPage.current = 11;
                if(Math.ceil(visits.length/dataPerPage.current) < currentPage.current) {
                    currentPage.current = Math.ceil(visits.length/dataPerPage.current);
                }
                handlePageChange();
            }
        }
        if (!document.fullscreenElement && !fs) {
            if(!maximizableElement.current) return;
            if(maximizableElement.current.requestFullscreen) {
                maximizableElement.current.requestFullscreen()
                .then(()=>{
                    handleFS(true);
                    dataPerPage.current = 11;
                    if(Math.ceil(visits.length/dataPerPage.current) < currentPage.current) {
                        currentPage.current = Math.ceil(visits.length/dataPerPage.current);
                    }
                    handlePageChange();
                })
                .catch(()=> handleFS(false))
            }
        } 
        else if (document.exitFullscreen){
            document.exitFullscreen();
            handleFS(false); 
            dataPerPage.current = 7;
        }
        else if (document.msExitFullscreen){
            document.msExitFullscreen();
            handleFS(false); 
            dataPerPage.current = 7;
            handlePageChange()
        }
    }
    /*
    Function name: handleSetFullScreen
    Author:  Harsha Peddula
    Last Updated: 07/05/2020
    Description: Method to set full screen
    Parameters: None
    */
    const handleSetFullScreen = () => {
        dataPerPage.current = 11;
        if(Math.ceil(visits.length/dataPerPage.current) < currentPage.current) {
            currentPage.current = Math.ceil(visits.length/dataPerPage.current);
        }
        handlePageChange();
        handleFS(true)
    }
    /*
    Function name: handleExitFullscreen
    Author:  Harsha Peddula
    Last Updated: 07/05/2020
    Description: Method to exit full screen
    Parameters: None
    */
    const handleExitFullscreen = () => 
    {
        //document.exitFullscreen();
        handleFS(false);
        dataPerPage.current = 7;
        handlePageChange();
        maximizableElement.current.node.scrollIntoView();
    }
    /*
    Function name: createCRFRows
    Author:  Harsha Peddula
    Last Updated: 06/05/2020
    Description: Creates the row data for the table
    Parameters: None
    */
    const createCRFRows = () => {
        let visitIds = visits.map(visit => (visit.id));
        let rowData = crfAssessments.map(crf => {
        let visits = assessmentSchedule.visitAssesments.filter(ele=>ele.assessment_id ===crf.id );
        return{
            assessment_id:crf.id,
            name:crf.name,
            assessmentVisits:visitIds.map(id=>{
                let filteredVisits = visits.find(ele=>ele.visit_id === id);
                if(filteredVisits) {
                    return {
                        visitId:id,
                        assessmentId:crf.id,
                        value:filteredVisits.is_checked,
                        };
                } else {
                    return {
                        visitId:id,
                        assessmentId:crf.id,
                        value:false,
                    }
                }
            })
        }});
        handleRowData(rowData);
        rowPaginationData.current = rowData;
        //return rowData;
    }
     /*
    Function name: handleCheckBoxChange
    Author:  Harsha Peddula
    Last Updated: 06/05/2020
    Description: handles the checkbox toggling
    Parameters: None
    */
   const handleCheckBoxChange = (e,{checked},visitId,assessmentId) =>{
        const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
       console.log("cc",e,{checked},visitId,assessmentId)
        let links =[];
        let dest ={};
        let originalAssessmentsSchedule = assessmentSchedule.visitAssesments;
        let originalRowData = rowData;
        let obj = assessmentSchedule.visitAssesments.find(assessment=>assessment.visit_id === visitId && assessment.assessment_id === assessmentId);
        if(obj) {
            links = assessmentSchedule.visitAssesments.map(ele=>{
            if(ele.visit_id === visitId && ele.assessment_id === assessmentId ) {
                ele.is_checked = checked;
            } 
            return ele;
            });
            setState({visitAssesments:links})
        } else {
            dest["visit_id"]=visitId;
            dest["assessment_id"]= assessmentId;
            dest["is_checked"] = checked;
            dest["doc_types"]="assessment_schedule";
            dest["study_code"]=study_code.toString();
            originalAssessmentsSchedule.push(dest);
            setState({visitAssesments:originalAssessmentsSchedule})
        }
        if(obj) {
            let data = backEndArray.find(el => el.assessment_id === obj.assessment_id && el.visit_id === obj.visit_id);
            let index = backEndArray.indexOf(data);
            if(data && index !== -1) {
                data.is_checked = obj.is_checked;
                backEndArray[index] = data;
            } else {
                data = obj;
                backEndArray.push(data)
            }
            
        } else {
            let data = backEndArray.find(el => el.assessment_id === dest.assessment_id && el.visit_id === dest.visit_id);
            let index = backEndArray.indexOf(data);
            if(data) {
                data.is_checked = obj.is_checked;
                backEndArray[index] = data;
            } else {
                data = dest;
                backEndArray.push(data)
            }
            
        }
        
        handleBackEndArray([...backEndArray])
        let modifiedRow = originalRowData.find(row => row.assessment_id === assessmentId);
        let res = modifiedRow.assessmentVisits.find(row=> row.visitId === visitId && row.assessmentId === assessmentId);
        res.value = checked;
        let resIndex = modifiedRow.assessmentVisits.indexOf(res);
        if(resIndex !== -1) {
            modifiedRow.assessmentVisits[resIndex] = res;
        }
        let modifiedIndex =originalRowData.indexOf(modifiedRow);
        if(modifiedIndex !== -1) {
            originalRowData[modifiedIndex] = modifiedRow;
        }
        rowPaginationData.current = originalRowData;
        handleRowData(originalRowData);
        handlePageChange();
   }
    /*
    Function name: handlePageChange
    Author:  Harsha Peddula
    Last Updated: 07/05/2020
    Description: Method to handle page change
    Parameters: None
    */
   const handlePageChange =(e,data)=> {
        if(data) {
            if(data.activePage !== currentPage.current) {
                currentPage.current = data.activePage
            }
        }
        let paginationRows = JSON.parse(JSON.stringify(rowPaginationData.current));
        const indexOfLastVisit = (currentPage.current) * dataPerPage.current;
        const indexOfFirstVisit = indexOfLastVisit - dataPerPage.current;
        const slicedData =paginationRows.map((row)=>{
            row.assessmentVisits =row.assessmentVisits.slice(indexOfFirstVisit,indexOfLastVisit);
            return row;
        });
        let paginatedColumns = JSON.parse(JSON.stringify(visits));
        const slicedColumnData =paginatedColumns.slice(indexOfFirstVisit,indexOfLastVisit);
        handlePaginationRows(slicedData);
        handlePaginatonColumns(slicedColumnData);
        if((currentPage.current === 1) && (Math.ceil(visits.length/dataPerPage.current) === 1)) {
            handleFirstPage(true);
            handleLastPage(true);
        } else if(currentPage.current === Math.ceil(visits.length/dataPerPage.current)) {
            handleFirstPage(false);
            handleLastPage(true);
        }else if(currentPage.current === 1){
            handleFirstPage(true);
            handleLastPage(false);
        } 
        else {
            handleFirstPage(false);
            handleLastPage(false);
        }
    }   
    if(dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf) {
        if(dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf !== crfAssessments) {
            handleCRFAssessments(dashBoardState.formatedData.assesments.crf);
            createCRFRows();
            handlePageChange();
        }
    }
    if(dashBoardState.formatedData.visitsData) {
        if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.visitsData !== visits) {
            handleVisitsCount(dashBoardState.formatedData.visitsData);
            createCRFRows();
            handlePageChange();
        }
    }
    
    if(dashBoardState.formatedData.assessmentSchedule){
        if(dashBoardState && dashBoardState.formatedData &&  dashBoardState.formatedData.assessmentSchedule !== assessmentSchedule.visitAssesments){
            setState({visitAssesments:dashBoardState.formatedData.assessmentSchedule});
            createCRFRows(); 
            handlePageChange();
        }
    }
    const handleCancel = ()=> {
        //const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
   //console.log("cc",e,{checked},visitId,assessmentId)
        // let links =[];
        // let dest ={};
        // let originalAssessmentsSchedule = assessmentSchedule.visitAssesments;
        // let originalRowData = rowData;
        // let obj = assessmentSchedule.visitAssesments
        //.find(assessment=>assessment.visit_id === visitId && assessment.assessment_id === assessmentId);
        //console.log("sd",obj)
        
        // let cancel = backEndArray.map(ee => (ee.assessment_id))
        // let cancel2 = backEndArray.map(ee => (ee.visit_id))
        // console.log("cancel",cancel,cancel2)
       
    //     console.log("df",checkboxData)
    //     if(checkboxData.length > 0){
    // let backendassesment = checkboxData.map(ele => handleCheckBoxChange("",{checked:!ele.checked},ele.visitId,ele.assessmentId))   
    // } 
    //         handlecheckboxData([])
        
    //     console.log("gh",checkboxData)

    let backendassesment = backEndArray.map(ele => handleCheckBoxChange("",{checked:!ele.is_checked},ele.visit_id,ele.assessment_id))
        handleBackEndArray([]);
        console.log("cancel data",backendassesment)
        
      toggleEdit(!isEdit);  
    }

    // const handleData = (e,{checked},visitId,assessmentId) => {
    //     handleCheckBoxChange(e,{checked},visitId,assessmentId)
    //     //dataarray.push({checked,visitId,assessmentId})
    //     //console.log("df",dataarray)
    //     dataarray = [...checkboxData,{checked,visitId,assessmentId}]
    //     handlecheckboxData(dataarray)
    //     //console.log("df",checkboxData)
    // }
    /*
    Function name: handleSubmit
    Author:  Harsha Peddula
    Last Updated: 18/05/2020
    Description: Method to handle Submit    
    Parameters: None
    */
    const handleSubmit =()=> {
        //dashBoardDispatch({type:'FETCHING',payload:true})
        let doesAssessmentMappingExist = true;
        let doesVisitMappingExisit = true;
        let visitIds = visits.map(visit => (visit.id));
        let results = crfAssessments.map(crf => {
            let visits = assessmentSchedule.visitAssesments.filter(ele=>ele.assessment_id ===crf.id );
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
            let assesments = assessmentSchedule.visitAssesments.filter(ele=>ele.visit_id ===visitID );
            return{
                    res1:crfAssessments.map(crf=>{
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
        toggleEdit(!isEdit);
        editAssessmentSchedule(backEndArray)
        .then(res=> {
            if(res.data.status === 'SUCCESS'){
            console.log("in assessment schedule", res.data.etag, backEndArray);
        let tempAssessments = assessmentSchedule.visitAssesments;
        let assessmentResponse = res.data.etag;
        assessmentResponse.map(assessment => {
            tempAssessments.map(TA => {
               if(assessment.id === TA.id) {
                   TA['_etag'] = assessment['_etag'];
               }
            })
        })
        console.log("AR",assessmentResponse);
            dashBoardDispatch({type:'VISITASSESSMENTS',payload:tempAssessments});
            if(doesAssessmentMappingExist && doesVisitMappingExisit) {
                dashBoardDispatch({type:'ISASSESSMENTVALID',payload:'green'})
            } else {
                dashBoardDispatch({type:'ISASSESSMENTVALID',payload:'amber'})
            }
            handleBackEndArray([])
            //dashBoardDispatch({type:'FETCHING',payload:false})
            appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.assessmentSchedule, type : "success", class: 'successType', time: new Date()}})
        } else if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      } 
      else {
            appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component', 'Assessment Schedule'), type : "error", time: new Date()}})

        }
        })
        .catch(err => {
            console.log(err);
            //dashBoardDispatch({type:'FETCHING',payload:false})
        })
        
    }
    const toggleEdit_validation=()=>{
        const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;
        assessment_schedule_validation(study_code).then(res=>{
            toggleEdit(!isEdit) 
            if(res.data.status==="SUCCESS"){
              setAsv(res.data.results)
            }

        }).catch(err=>{
            console.log(err);
        })
    }

    const validate_check=(astData)=>{
        let is_check_enable=false
        if(assessment_validation&&assessment_validation.length>0){
        let assesments_validation_filter_array=assessment_validation.filter(assesments_map=>assesments_map.assessment_id===astData.assessmentId&&assesments_map.visit_id===astData.visitId)
        if(assesments_validation_filter_array&&assesments_validation_filter_array.length>0){
          is_check_enable=true
        }
        }
        return is_check_enable
    }
    
    return (
        // <MaximizableContainer ref={maximizableElement}  isfullscreen={fs.toString()} >
        <Fullscreen enabled={fs} ref={maximizableElement}>
        <AssessmentScheduleGrid isfullscreen={fs.toString()} id="maximizableElement"  container columns={16} >
          <Grid.Row style={{alignItems:'center'}}>
            <Grid.Column width={5} textAlign="left">
            <span onClick={() => toggleAssessment(!assessmentVisbility)}>
                <Icon
                    //onClick={() => toggleAssessment(!assessmentVisbility)}
                    name={assessmentVisbility ? "angle up" : "angle down"}
                    size="large"
                    style={{ color: "#0460a9", cursor: "pointer" }}
                    data-cy="assessment-angle"
                />
                <ComponentSpan>Assessment Schedule</ComponentSpan>
                </span>
            </Grid.Column>
            
            {assessmentVisbility && ( 
            <>
                <Grid.Column width={5}  textAlign="center">
                    <AssessmentSchedulePaginator
                        totalPages={Math.ceil(visits.length/dataPerPage.current)}
                        ellipsisItem={null}
                        activePage={currentPage.current}
                        onPageChange={(e,data)=>handlePageChange(e,data)}
                        prevItem={{ content: <Icon name='arrow left' style={{ color: !isFirstPage?"#0460a9":'' }} />, icon: true, disabled:isFirstPage }}
                        nextItem={{ content: <Icon name='arrow right' style={{ color: !isLastPage?"#0460a9":'' }} />, icon: true ,disabled:isLastPage}}
                    />
                </Grid.Column>
                <Grid.Column width={6} textAlign="right">
                {
                    dashBoardState.role==Roles.RoleOptions[0].value && !isEdit && <Icon name="pencil" onClick={()=>toggleEdit_validation() }  style={{ color: "#0460a9", cursor: "pointer" }} data-cy="assessment-pencil"/>
                }
                    
                    {!fs && <Icon name="expand" size="large" style={{ color: "#0460a9", cursor: "pointer", marginLeft:'1em' }} onClick={handleSetFullScreen} data-cy="assessment-fullscreen"/>}
                    {fs && <Icon name="times" onClick={handleExitFullscreen} style={{ color: "#0460a9", cursor: "pointer", marginLeft:'1em'  }}  data-cy="assessment-fullscreen"/>} 
                </Grid.Column>
            </>
            )}
          </Grid.Row>
       { /*  { assessmentVisbility && isEdit && (
        
              <Grid.Row style={{justifyContent : 'center'}}>
               <StyledText>{messages.assesmmentslabelmessage}</StyledText>
              </Grid.Row>
            
) } */}
          {assessmentVisbility && (
              <>
                <Grid.Row>
                    <Grid.Column width={16}>
                    <StyledBlocker tag="div" blocking={dashBoardState.loading && fs}>
                        <div style={{position:"relative",overflowX:'auto'}}>
                        <AssessmentScheduleTable>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell style={{width:'18.5%'}}>
                                        <Icon style={{color:'#ffde80'}} name="folder"  size="small"/>  <Title>Assessment Name</Title>
                                    </Table.HeaderCell>
                                    {paginationColumns.map((visit,index) => {
                                        return (
                                            <Table.HeaderCell style={{fontFamily: "Segoe UI Regular"}} textAlign="center" key={index}>{visit.folderName}</Table.HeaderCell>
                                        );
                                    })}
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {paginationRows && paginationRows.length > 0 && paginationRows.map(
                                    (row,index) => {
                                        return(
                                            <Table.Row key={index}>
                                                <Table.Cell   >{row.name}</Table.Cell>
                                                {row.assessmentVisits.map((astData,i)=>{
                                                    return (
                                                        <Table.Cell  textAlign="center" key={i}>
                                                            <StyledCheckBox 
                                                            onChange={(e,data)=>handleCheckBoxChange(e,data,astData.visitId,astData.assessmentId)} 
                                                            disabled={!isEdit||validate_check(astData)} 
                                                            checked={astData.value === true } 
                                                            />
                                                        </Table.Cell>
                                                    )
                                                })}
                                            </Table.Row>
                                        );
                                    }
                                )}
                            </Table.Body>
                        </AssessmentScheduleTable>
                        </div>
                        </StyledBlocker>
                        </Grid.Column>
                </Grid.Row>
                <Grid.Row>
                    <Grid.Column width={15} textAlign="center">
                        <AssessmentSchedulePaginator
                            totalPages={Math.ceil(visits.length/dataPerPage.current)}
                            ellipsisItem={null}
                            activePage={currentPage.current}
                            onPageChange={(e,data)=>handlePageChange(e,data)}
                            prevItem={{ content: <Icon name='arrow left' data-cy="assessment-arrowleft" style={{ color: !isFirstPage?"#0460a9":'' }} />, icon: true, disabled:isFirstPage }}
                            nextItem={{ content: <Icon name='arrow right' data-cy="assessment-arrowright" style={{ color: !isLastPage?"#0460a9":'' }} />, icon: true ,disabled:isLastPage}}
                        />
                    </Grid.Column>
                </Grid.Row>
                <Grid.Row>
                    <Grid.Column width={16} textAlign="right">
                        <StudyDetailsButton onClick={handleSubmit} disabled={!isEdit} > Save </StudyDetailsButton>
                        <StudyDetailsButton onClick={handleCancel} disabled={!isEdit} style={{backgroundColor:'#fff',color:'#0460a9',border:'1px solid', marginLeft:'14px'}}> Cancel </StudyDetailsButton>
                    </Grid.Column>
                </Grid.Row>
            </>
            )}
        </AssessmentScheduleGrid>
    {/* </MaximizableContainer> */}
    </Fullscreen>
    )
}

export default AssessmentSchedule
