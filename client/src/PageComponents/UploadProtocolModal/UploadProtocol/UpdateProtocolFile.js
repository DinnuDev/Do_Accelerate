import React, { useState, useEffect ,useContext} from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import { Icon, Grid, Button, GridRow } from "semantic-ui-react";
import {Donuts} from './ProgressDonut';
//import { BLOB_URI, SAS_TOKEN, STORAGE_CONNECTION_STRING, CONTAINER_NAME, STORAGE_PATH, STORAGE_ACCESS_KEY} from "./constants/dev.config";
import Proceeding from "./Proceeding";
import SimpleLoader from './SimpleLoader';
import { getProtocolDetails, getSASToken , updateProtocolVersioning} from "../../../Services/UploadProtocolServices";
import envVariable from '../../../appSettings.json'
import Environment from "../../../config";
import { AppContext } from "../../../Store/AppContext";
import appconfig from "../../../appConfig";
import { StudyDashbaordContext } from '../../../Store/StudyDashboardContext';
import { getStudyDetails } from "../../../Services/StudyDashBoardServices";
const {BlobServiceClient} = require("@azure/storage-blob");
const azure = require("azure-storage");
const env=envVariable[Environment.Env]

const getColor = (props) => {
  if (props.isDragAccept) {
    return "#00e676";
  }
  if (props.isDragReject) {
    return "#ff1744";
  }
  if (props.isDragActive) {
    return "#2196f3";
  }
  return "#eeeeee";
};

const getMessageColor = (props) => {
  if (props.isDragAccept) {
    return "#fafdff";
  }
  if (props.isDragReject) {
    return "#ff1744";
  }
  if (props.isDragActive) {
    return "#fafdff";
  }
  return "#fafdff";
};

const Container = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  margin: 28px 35px 22px 35px;
  border-width: 2px;
  border-radius: 2px;
  border-color: #eeeeee;
  //border-color: ${(props) => getColor(props)};
  border-style: dashed;
  background-color: #fafdff;
  //color: ${(props) => getMessageColor(props)};
  outline: none;
  transition: border 0.24s ease-in-out;
`;

const ErrorMessage = styled.div`
  font-size: 0.9rem;
`;

const UploadIcon = styled(Icon)`
  &&&&{
    padding-top: 15px;
    color: #0460a9;
  }
`;
const InfoIcon = styled(Icon)`
&&&&{
    color: #0460a9;
    font-size: 0.9rem;
  }
`;
const Infotext = styled.h5`
&&& {
  font-size: 0.8rem;
  font-family: Segoe UI;
  margin-top : 0px;
  color: #999;
}
`;
const Div = styled.div`
  line-height: 1px;
`;

const HeadingA = styled.h5`
  padding: 25px 0 0 0px;
  color: #43465a;
`;

const HeadingB = styled.h5`
  text-align: center;
  line-height: 0.1;
  color: #43465a;
  padding: 20px;
`;

const UploadButton = styled(Button)`
 &&&&{
  background: #0460a9;
  text-align: center;
  color: white;
 }
`;

const HeadingD = styled.h6`
  text-align: center;
  color: #43465a;
`;

const HeadingC = styled.span`
  text-align: center; 
  color: #0460a9; 
  font-weight: bolder; 
  padding-top: 20px;
  display:block;
`;

const HeadingE = styled.h5`
  text-align: center;
  color: #0460a9; 
`;

const styledRow = styled(GridRow)`
&&&&{
  width: 100%;
  margin: 5%;
  display: flex;
  justify-content: center;
}
`;
const ShowSpan = styled.span`
&&&& {
  font-size:13px
}`
const Styleddiv= styled.div`
&&{
  display : flex;
  justify-content : center;
}
`
function UpdateProtocol(props) {
  const { appState, appDispatch } = useContext(AppContext);
  const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
  const [percent, setPercent] = useState(0);
  const [items, setItems] = useState([]);
  const [loadedBytes, setLoadedBytes] = useState(0);
  const [flag, setFlag] = useState(0);
  const [sastoken, setsastoken] = useState();
  let blobService = "";
  
  useEffect( () => {
    getSASToken().then( res => {
      setsastoken(res.data.QA);
    })
		//Create blobService for file upload blob opeartions
	//	blobService = azure.createBlobServiceWithSas(BLOB_URI, SAS_TOKEN);
  }, []);


  const [files, setfiles] = useState([]);
  const [filesName, setFileName] = useState("");
  const [studyCode, setStudyCode] = useState("");
  const [message, setmessage] = useState("");
  const [fileValid,setFileValid] = useState(false);

  const showfiles = files.map((file) => (
    <ShowSpan key={file.path}>
      {file.path}
       {(validateFile(file) !== "") ? <span style={{ 'fontSize': '12px','margin-top':'20px', 'color': 'red', 'display': 'block' }}>{(validateFile(file))}</span> : null}
    </ShowSpan>
  ));
  function validateFile(file) {

    let fileErr;
    let file_size_limit = appconfig.File_upload_size;
    let fileNameSplit = file.name.split(".");
    console.log("file name split",fileNameSplit);
    if(fileNameSplit.indexOf("exe") !== -1 ||
      fileNameSplit.indexOf("dll") !== -1 ||
      fileNameSplit.indexOf("xlsx") !== -1 || 
      fileNameSplit.indexOf("pdf") !== -1) {
      fileErr = "Please upload file in docx format";
     // setFileValid(true);
    }else if (file.size/1000000 > 10) {
      fileErr = "Please upload file within 10MB";
     // setFileValid(true);
    } else {
      fileErr = "";
     // setFileValid(false);
    }
    return fileErr;
  }
  function roundToTwo(num) {    
    return +(Math.round(num + "e+2")  + "e-2");
}
  const showDetails = files.map((file) => (
    <span key={file.path}>
       File Name: {file.path} <br />
       {roundToTwo(loadedBytes)} MB of {roundToTwo(file.size/1000000)} MB
    </span>
  ));
    const assessments = (data,input) => {
    return data.filter(ele => ele.assessment_type === input);
    }
     const formContextObject = (data) => {
  
        if(Object.keys(data).length > 0) {
            return {
                visitsData:data.visit_details.sort((a,b)=>{ 
                    if(a["ordinal"] && b["ordinal"]) {
                       return a["ordinal"] - b["ordinal"]
                    }
                }).map((vd)=>{
                    
                    if(!vd.hasOwnProperty('epoch')){
                        vd["epoch"]=""
                    }
                    if(!vd.hasOwnProperty('visitName')){
                        vd["visitName"]=""
                    }
                    if(!vd.hasOwnProperty('visitNumber')){
                        vd["visitNumber"]=""
                    }
                    if(!vd.hasOwnProperty('day')){
                        vd["day"]=""
                    }
                    if(!vd.hasOwnProperty('folderName')){
                        vd["folderName"]=""
                    }
                    if(!vd.hasOwnProperty('folderOID')){
                        vd["folderOID"]=""
                    }
                    if(!vd.hasOwnProperty('folderLevelDynamic')){
                        vd["folderLevelDynamic"]=""
                    }
                    return {
                        ...vd
                    }
                }),
                assesments:{
                    crf:assessments(data.assessment_details,"CRF"),
                    non_crf:assessments(data.assessment_details,"NCRF"),
                    idontknow:assessments(data.assessment_details,"IDK")
                },
                accessData:data.assessment_description[0].mapProtocolData,
                assessmentSchedule:data.assessment_schedule,
                studyDetails:{ 
                    project_code:data.study_details[0].project_code,
                    study_indication:data.study_details[0].study_indication,
                    study_code:data.study_details[0].study_code,
                    study_phase:data.study_details[0].study_phase,
                    title:data.study_details[0].title,
                    protocol_version:data.study_details[0].protocol_version,
                    planned_fpfv:data.study_details[0].planned_fpfv,
                    pediatric_study:data.study_details[0].pediatric_study,
                    interventional_study:data.study_details[0].interventional_study,
                    healthy_volunteer:data.study_details[0].healthy_volunteer,
                    //protocolTitle:StudyDashBoardJSON.protocolTitle,
                    last_upload:data.study_details[0].last_upload,
                    created_on:data.study_details[0].created_on,
                    id:data.study_details[0].id,
                    _rid:data.study_details[0]._rid,
                    _self:data.study_details[0]._self,
                    _etag:data.study_details[0]._etag,
                    _attachments:data.study_details[0]._attachments,
                    _ts:data.study_details[0]._ts,
            },
                label_list:data.label_list,
                noncrf_label_list:data.noncrf_label_list,
                // users:StudyDashBoardJSON.results.users_listings,
                isStudyDetailsValid: dashBoardState.formatedData.isStudyDetailsValid,
                isVisitSectionValid : dashBoardState.formatedData.isVisitSectionValid,
                isAssessmentValid:dashBoardState.formatedData.isAssessmentValid,
                isCRFSectionValid:dashBoardState.formatedData.isCRFSectionValid
            }
        }
    }


  const update = () => {
    let flagg=1;
    setFlag(flagg)
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      env.STORAGE_CONNECTION_STRING + sastoken
    );
     const containerClient = blobServiceClient.getContainerClient(
      env.CONTAINER_NAME
    );
    let itemss = items; 
        files.forEach((file) => {
      let blobName = file.name;
      let blockBlobClient = containerClient.getBlockBlobClient(blobName);
      //Upload to container
      blockBlobClient.uploadBrowserData(file, {
        blockSize: 4 * 1024 * 1024,
        onProgress: (ev) => {
          //To get the uploading process
          setLoadedBytes(ev.loadedBytes/1000000);
          var percentage = (ev.loadedBytes / file.size) * 100;
          itemss[file.name] = percentage.toFixed(2);
          setItems(itemss);
          setPercent(percentage);
          let filename = file.name;
          setFileName(filename);
        },
      })
      .then( response => 
        {
        let flagg = 2;
        setFlag(flagg);
        updateProtocolVersioning(file.name,appState.unique_name,appState.studyCode)
        .then(response =>
          {
          if(response.data.status === "SUCCESS"){
            let flagg2 = 3;
            setFlag(flagg2);
            let study_Code = response.data.study_code;
            setStudyCode(study_Code);
            appDispatch({ type : 'PROTOCOL_UPLOAD_STATUS', payload: {...response.data, uploadStatus: true}})
             getStudyDetails(appState.studyCode)
                .then((res)=> {
                    const formatedData = formContextObject(res.data.result)
                    dashBoardDispatch({type:'FORMATED',payload:formatedData})
                    dashBoardDispatch({type:'FETCH_SUCCESS',payload:res.data.result})
                    appDispatch({type:'LOAD_CRF',payload:res.data.result})
                    appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details});
                    dashBoardDispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles})
                    dashBoardDispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles});
                }).catch(err=>{console.log(err);

                    //dispatch({type:'FETCHING',payload:false})
                })
          }
          if(response.data.status === "FAILURE"){
            let flagg3 = 4;
            setFlag(flagg3);
            setmessage(response.data.message);
            appDispatch({ type : 'PROTOCOL_UPLOAD_STATUS', payload: {...response.data, uploadStatus: false}})
          }
          })
        .catch(err => {
          let flagg3 = 4;
          setFlag(flagg3);
          setmessage("Internal Server Error");
        });   
        }
      )
      .catch(error => {
        let flagg3 = 4;
        setFlag(flagg3);
        setmessage("Internal Server Error");
      });
    });
  }

  const submit = () => {
    let flagg=1;
    setFlag(flagg);
    console.log("sastoken", sastoken)
     //Authenticate using conencting string for browser. Other authentication methods are not available for browser.
     const blobServiceClient = BlobServiceClient.fromConnectionString(
   
      env.STORAGE_CONNECTION_STRING + sastoken
    );
     //Select the container to upload blob
     const containerClient = blobServiceClient.getContainerClient(
      env.CONTAINER_NAME
    );
    let itemss = items;
    files.forEach((file) => {
      let blobName = file.name;
      let blockBlobClient = containerClient.getBlockBlobClient(blobName);
      //Upload to container
      blockBlobClient.uploadBrowserData(file, {
        blockSize: 4 * 1024 * 1024,
        onProgress: (ev) => {
          //To get the uploading process
          setLoadedBytes(ev.loadedBytes/1000000);
          var percentage = (ev.loadedBytes / file.size) * 100;
          itemss[file.name] = percentage.toFixed(2);
          setItems(itemss);
          setPercent(percentage);
          let filename = file.name;
          setFileName(filename);
        },
      })
      .then( response => 
        {
        let flagg = 2;
        setFlag(flagg);
        getProtocolDetails(file.name,appState.unique_name,appState.userdetails.displayName,appState.userdetails.jobTitle,appState.user_role)
        .then(response =>
          {
          if(response.data.status === "SUCCESS"){
            let flagg2 = 3;
            setFlag(flagg2);
            let study_Code = response.data.study_code;
            setStudyCode(study_Code);
            appDispatch({ type : 'PROTOCOL_UPLOAD_STATUS', payload: {...response.data, uploadStatus: true}})
          }
          if(response.data.status === "FAILURE"){
            let flagg3 = 4;
            setFlag(flagg3);
            setmessage(response.data.message);
            appDispatch({ type : 'PROTOCOL_UPLOAD_STATUS', payload: {...response.data, uploadStatus: false}})
          }
          })
        .catch(err => {
          let flagg3 = 4;
          setFlag(flagg3);
          setmessage("Internal Server Error");
        });   
        }
      )
      .catch(error => {
        let flagg3 = 4;
        setFlag(flagg3);
        setmessage("Internal Server Error");
      });
    });
  }

 const onDrop = (acceptedFiles) => {
   setfiles(acceptedFiles)
 }
 const onClose = () =>{
   props.onClose()
 }
 
  const {
    acceptedFiles,
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
  } = useDropzone({ onDrop, accept: ".docx" });
  return (
     <section >
      {(flag === 0) ?
      <div className="container">
      <Container
        {...getRootProps({ isDragActive, isDragAccept, isDragReject })}>
        <input {...getInputProps()} />
          <Grid.Row>
            <UploadIcon name='upload' size='big' style={{paddingBottom: "3%"}}/>
          </Grid.Row>
            <Div>
              <Grid.Row style={{paddingBottom: "3%", width: "100%", marginLeft: "7%"}}>
                <HeadingA>Drag and drop protocol here</HeadingA>
              </Grid.Row> 
              <Grid.Row>
                <HeadingB>Or</HeadingB>
              </Grid.Row> 
              <Grid.Row style={{paddingBottom: "3%"}}>
                <HeadingC style={{cursor: 'pointer'}}>Browse</HeadingC>
              </Grid.Row>
              <Grid.Row style={{paddingBottom: "3%"}}>
                <HeadingD>{showfiles}</HeadingD>
              </Grid.Row>
            </Div>
            {/* <ErrorMessage>Please choose appropriate file</ErrorMessage> */}
        </Container> 
        <Styleddiv>
          <InfoIcon name="info circle" size="large" />
          <Infotext>Allowed Document types: DOCX.</Infotext>
        </Styleddiv>
      <Grid.Row style={{position: 'relative', textAlign: 'center', top: '20px'}}>
  { files.length !== 0 ?
        <UploadButton size='large' onClick={()=>props.isEdit?update():submit()}>
          Upload Protocol
        </UploadButton> : <UploadButton disabled size='large' onClick={()=>props.isEdit?update():submit() }>
          Upload Protocol
        </UploadButton>  }
      </Grid.Row>
    </div> : ""}
      
    {(flag === 1) ? 
      <div style={{borderTop: "1px solid lightgrey", borderBottom: "1px solid lightgrey", margin: "60px 40px", padding: "30px"}}>
        <Grid.Row style={{display: "flex", justifyContent: "space-between", width: "100%", height: "100%"}}>
          <Icon name='file word outline' color='grey' size='huge'/>
          <HeadingE>{showDetails}</HeadingE>
          <Donuts progress={percent} renderText={"Uploading"}/>
        </Grid.Row> 
      </div>
    : "" }
    {(flag === 2) ? 
      <div style={{borderTop: "1px solid lightgrey", borderBottom: "1px solid lightgrey", margin: "60px 40px", padding: "30px"}}>
        <Grid.Row style={{display: "flex", justifyContent: "space-between", width: "100%", height: "100%"}}>
          <Icon name='file word outline' color='grey' size='huge'  />
          <HeadingE>{showDetails}</HeadingE>
          <SimpleLoader renderText={""}/>
        </Grid.Row> 
      </div>
    : "" }
    {(flag === 3) ? 
      <Proceeding renderCode={studyCode} renderfile={filesName} warningMessage = {appState.protUploadStatus} isEdit={props.isEdit} onClose={onClose}/>
      : ""
    }
    {(flag === 4) ? 
       <div style={{display: "grid", justifyContent: "center", marginTop: "6%"}}>
       <Grid.Row style={{width: "100%", margin: "5% 0", display: "flex", justifyContent: "center"}}>
                <Icon
                    size="large"
                    circular
                    inverted
                    color="red"
                    name="warning"
                ></Icon>
       </Grid.Row>
       <Grid.Row style={{width: "100%", margin: "5.5% 0", display: "flex", justifyContent: "center",fontSize: "16px"}}>
            {message}
       </Grid.Row>
    </div>
      : ""
    }
    </section>
  );
};

export default UpdateProtocol;