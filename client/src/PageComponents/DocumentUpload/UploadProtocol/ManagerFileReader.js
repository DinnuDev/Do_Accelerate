import React, { useState, useEffect ,useContext} from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import { Icon, Grid, Button, GridRow,Table } from "semantic-ui-react";
import {Donuts} from './ProgressDonut';
//import { BLOB_URI, SAS_TOKEN, STORAGE_CONNECTION_STRING, CONTAINER_NAME, STORAGE_PATH, STORAGE_ACCESS_KEY} from "./constants/dev.config";
import Proceeding from "./Proceeding";
import SimpleLoader from './SimpleLoader';
import { getProtocolDetails, getSASToken , updateProtocolVersioning,DtsDocUpload,getalsstatus} from "../../../Services/UploadProtocolServices";
import envVariable from '../../../appSettings.json'
import Environment from "../../../config";
import { AppContext } from "../../../Store/AppContext";
import appconfig from "../../../appConfig";
import { Link } from "react-router-dom";
import spinner from "../../../Assets/img/spinner.gif";
import messages from "../../../Utils/messages.json";
import ImpactDetails from './ImpactDetails';
import DFNMappings from './DFNMappings';
import demoresponse from './demoresponse.json';
import demoresponse1 from './demoresponse1.json';
import {updateAlsStudyDetails} from '../../../Services/StudyDashBoardServices' 
import _ from 'lodash'
const {BlobServiceClient} = require("@azure/storage-blob");
const azure = require("azure-storage");
const env=envVariable[Environment.Env]

const ClipDiv = styled.div`
   &&&{
    text-align: center;
    margin: 0;
    -ms-transform: translateY(-50%);
    transform: translateY(-50%); 
    margin-top: 51px;
   } 

`
const StyledButton = styled(Button)`
&&& {

}
`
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
  // margin: 28px 35px 22px 13px;
  margin: 15px 10px;
  border-width: 2px;
  border-radius: 2px;
  border-color: ${(props) =>props.border?props.border:'#0460a9'};
  //border-color: ${(props) => getColor(props)};
  border-style: dashed;
  background-color: #fafdff;
  //color: ${(props) => getMessageColor(props)};
  outline: none;
  transition: border 0.24s ease-in-out;
  background: ${(props) =>props.background};
  height: 270px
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
const ErrorIcon = styled(Icon)`
  &&&&{
    padding-top: 15px;
    color: #ffffff;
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
const LinkButton = styled(Button)`
 &&&&{
    color: white;
    background-color: #0460A9;
    padding: 11px 36px;
    margin-left: 117px;
    margin-top: 27px;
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

const HeadingFail = styled.div`
  text-align: center; 
  color: #ffffff; 
  padding-top: 20px;
  display:block;
  font-size: 20px;
  margin-top: 7px;
`;
const HeadingBrose = styled.div`
  text-align: center; 
  color: #0460a9; 
  padding-top: 20px;
  display:block;
  font-size: 20px;
  margin-top: 37px;
`;
const HeadingE = styled.h5`
  text-align: center;
  color: #0460a9; 
`;
const HeadingFileName = styled.h5`
  text-align: center;
  color: #ffffff; 
  margin-top: 35px !important;
  font-size: 17px;
`;
;
const HeadingDrag = styled.h5`
  text-align: center;
  color: #0460a9; 
  margin-top: 35px !important;
  font-size: 17px;
`;
;
const HeadingFile = styled.h5`
  text-align: center;
  color: #ffffff; 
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
const ErrorTable = styled(Table)`
  margin-left: 20px;

  thead > tr > th {
    color: #0460a9;
  }
  thead {
    border-bottom: 2px solid #0460a9 !important;
  }

  tbody {
    display: block;
    max-height: 400px;
    overflow: auto;
  }
  thead,
  tbody tr {
    display: table;
    width: 100%;
    table-layout: fixed;
  }
`
function PreviewFile(props) {
  const { appState, appDispatch } = useContext(AppContext);
  const [percent, setPercent] = useState(0);
  const [items, setItems] = useState([]);
  const [loadedBytes, setLoadedBytes] = useState(0);
  const [flag, setFlag] = useState(0);
  const [sastoken, setsastoken] = useState();
  const [oppModule, setOppModule] = useState('');
  const [files, setfiles] = useState([]);
  const [filesName, setFileName] = useState("");
  const [studyCode, setStudyCode] = useState("");
  const [message, setmessage] = useState("");
  const [fileValid,setFileValid] = useState(false);
  const [apiResponse,setApiResponse] = useState({});
  const [impactdetails,setimpactdetails] = useState({});
  const [dFNMappings,setDFNMappings] = useState([]);
  let blobService = "";
  // useEffect( () => {

  //   getSASToken().then( res => {
  //     setsastoken(res.data.QA);
  //   })
	// 	//Create blobService for file upload blob opeartions
	// //	blobService = azure.createBlobServiceWithSas(BLOB_URI, SAS_TOKEN);
  // }, []);

  useEffect(()=>{


    //    if(props&&props.module==='ALS' &&  demoresponse1.status==="Processing" ){
    //      setFlag(7);
    //      setApiResponse(demoresponse1)
    //    }else if(props&&props.module==='ALS' &&  demoresponse1.status==="Pending" ){
    //      let flag=0;
    //  if(demoresponse1.payload[0].hasOwnProperty("impactDetails") && !_.isEmpty(demoresponse1.payload[0].impactDetails)){
    //               flag=1
    //                setimpactdetails(demoresponse1.payload[0].impactDetails)
    //                setApiResponse(demoresponse1.payload[0])
    //  }
    //  if(demoresponse1.payload[0].hasOwnProperty("DFNMappings") && demoresponse1.payload[0].DFNMappings.length>0){
    //        if(flag===0){
    //                flag=2
    //        }
    //        setDFNMappings(demoresponse1.payload[0].DFNMappings)  
    //  }
    //  flag===0?setFlag(3):flag===1?setFlag(5):setFlag(6)
    //    }else if(props&&props.module==='ALS' &&  demoresponse1.status==="Success" ){
    //       setFlag(3);
    //      setApiResponse(demoresponse1)
    //    }
    //     else if(props&&props.module==='ALS' &&  demoresponse1.status==="Error" ){
    //       setFlag(4);
    //      setmessage(demoresponse1.message);
    //    }
    if(props&&props.module === 'ALS'&&appState&&appState.alsStatus&&appState.alsStatus.als_upload&&appState.alsStatus.als_upload.length>0&&appState.alsStatus.als_upload[0].status==='Processing'){
    setFlag(7);
    }else if(props&&props.module === 'ALS'&&appState&&appState.alsStatus&&appState.alsStatus.als_upload&&appState.alsStatus.als_upload.length>0&&appState.alsStatus.als_upload[0].status==='Pending'){
     let flag=0;
     if(appState.alsStatus.als_upload[0].payload[0].hasOwnProperty("impactDetails") && !_.isEmpty(appState.alsStatus.als_upload[0].payload[0].impactDetails) && !appState.alsStatus.als_upload[0].hasOwnProperty("isImpactDetails")){
                  flag=1
                   setimpactdetails(appState.alsStatus.als_upload[0].payload[0].impactDetails)
                   setApiResponse(appState.alsStatus.als_upload[0])
     }
     if(appState.alsStatus.als_upload[0].payload[0].hasOwnProperty("DFNMappings") && appState.alsStatus.als_upload[0].payload[0].DFNMappings.length>0){
           if(flag===0){
                   flag=2
           }
           setApiResponse(appState.alsStatus.als_upload[0])
           setDFNMappings(appState.alsStatus.als_upload[0].payload[0].DFNMappings)  
     }
     flag===0?setFlag(3):flag===1?setFlag(5):setFlag(6)
    }else if(props&&props.module === 'ALS'&&appState&&appState.alsStatus&&appState.alsStatus.als_upload&&appState.alsStatus.als_upload.length>0&&appState.alsStatus.als_upload[0].status==='Success'){
      setFlag(8);
     setApiResponse(appState.alsStatus.als_upload[0])
    }else if(props&&props.module === 'ALS'&&appState&&appState.alsStatus&&appState.alsStatus.als_upload&&appState.alsStatus.als_upload.length>0&&appState.alsStatus.als_upload[0].status==='Error'){
        setFlag(4);
        setmessage(appState.alsStatus.als_upload[0].payload[0].message);
        setApiResponse(appState.alsStatus.als_upload[0].payload[0])
    }else if(props&&props.module === 'ALS'&&appState&&appState.alsStatus&&appState.alsStatus.als_upload&&appState.alsStatus.als_upload.length===0){
    setFlag(0)
    }
    if(props.module === 'ALS') {
      setOppModule('ECS') 
    }
  },[appState.alsStatus])


 
  console.log(apiResponse, 'kerr');
  const uploadLink = () => {
    setFlag(0);
    setmessage('');
    setApiResponse({});
    setfiles([]);
  }
const CloseLink = () => {
   
    let closepopup=document.getElementsByClassName("close");
    
    let mapClosedAr = [];
    let closedStatus = appState.alsStatus;
       mapClosedAr = closedStatus.als_upload.map((alsArray,ind) => {
        let changedArray = {...alsArray, status: 'Closed'}
        return changedArray;
      })
    
   let closedStatus2 = {...closedStatus, als_upload:  mapClosedAr}
    appDispatch({type: "ALSSTATUS",payload: closedStatus2});
   let alsRequestBody = appState.alsStatus.als_upload[0];
    alsRequestBody['status'] = 'Closed';
    updateAlsStudyDetails(alsRequestBody).then(resp => {
      if(resp.data.status === 'SUCCESS') {
      alsRequestBody['_etag'] = resp.data.etag[0]['_etag'];
      console.log("in managerfilereader.js etag",alsRequestBody['_etag'],resp.data.etag[0]['_etag']);
      setFlag(0);
      setmessage('');
      setApiResponse({});
      setfiles([]);
      if(closepopup.length){
        closepopup[0].click()
      }
      }
    }).catch(error => {
      console.log('error');
    });
    
}
  const CopytoClipboard = (e) => {
    const range = document.createRange()
       const selection = window.getSelection()
       range.selectNode(document.getElementById("EcsTable"))
       selection.empty()
       selection.addRange(range)
   
       if (document.execCommand('copy')){
         selection.empty()
       } else {
         console.log('Copy failed');
       }
       
     }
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
      fileNameSplit.indexOf("docx") !== -1 || 
      fileNameSplit.indexOf("pdf") !== -1) {
      fileErr = "Please upload file in xls , xlsx or xlsm format";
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
    let uploadPath = '';
    let requestBody = {};
    let failObject = {
      status: "FAILURE",
      status_code: 500,
      message: "",
      Warning: "",
      Error: "File not uploaded. Please try again"
    }
    let inValidFileObject = {
      status: "FAILURE",
      status_code: 500,
      message: "",
      Warning: "",
      Error: "File name is not as per seed file name format.Please update file name & upload."
    }
    let blobName = "";
    files.forEach((file) => {
       blobName = file.name;
      setFileName(file.name);
    });
    if(props.module === 'DTS') {
      uploadPath = env.BLOB_CONTAINER_DTS_UPLOAD;
    } else if(props.module == 'ECS') {
      uploadPath = env.BLOB_CONTAINER_ECS_UPLOAD;
    } else if(props.module === 'Impact') {
      uploadPath = env.BLOB_CONTAINER_IMPACT_UPLOAD;
    } else if(props.module === 'ALS') {
      uploadPath = env.BLOB_CONTAINER_ALS_UPLOAD;
    } else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("bo4_reports_data_seed") === 0) {
      uploadPath =  env.BLOB_CONTAINER_DQPM_B04_UPLOAD;
    } else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("jreview_reports_data_seed") === 0) {
      uploadPath =  env.BLOB_CONTAINER_DQPM_JREVIEW_UPLOAD;
    }else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("dqpm_manual_checks_repository_file_seed") === 0) {
      uploadPath =  env.BLOB_CONTAINER_DQPM_MANUAL_CHECKS_UPLOAD;
    }
   if(uploadPath.trim() !== "") {
    getSASToken().then( res => {
      setsastoken(res.data.QA);
      //Authenticate using conencting string for browser. Other authentication methods are not available for browser.
     const blobServiceClient = BlobServiceClient.fromConnectionString(
   
      env.STORAGE_CONNECTION_STRING + res.data.QA
    );
     //Select the container to upload blob
     const containerClient = blobServiceClient.getContainerClient(
      uploadPath
    );
    let itemss = items;
    files.forEach((file) => {
      let blobName = file.name;
      setFileName(file.name);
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
        // let flagg = 2;
        // setFlag(flagg);
        if(response._response.status === 201) { 
        let UploadUrl = '';
        let requestUploadBody = {};
        if(props.module === 'DTS') {
          UploadUrl = '/dtsloader?clientId=default';
          requestUploadBody = {
            "fileName" : file.name,
            "user_521" : appState.unique_name,
             "type": 'single'
        };
        } else if(props.module === 'ECS') {
          UploadUrl = '/ecsloader?clientId=default';
          requestUploadBody = {
            "fileName" : file.name,
            "user_521" : appState.unique_name,
             "type": 'single'
        };
        } else if(props.module === 'Impact') {
          UploadUrl = '/impactloader?clientId=default';
          requestUploadBody = {
            "filename" : file.name,
        } 
      
        }
          else if(props.module === 'ALS') {
          UploadUrl = '/alsloader?clientId=default';
          requestUploadBody = {
            "file_name" : file.name,
        };  
         setFlag(3)
         setOppModule('ECS') 
        }
        else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("bo4") !== -1) {
          UploadUrl = env.BO4_endpoint;
          requestUploadBody = {
            "blob_name" : file.name,
            "user_521" : appState.unique_name
        };
        }
        else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("jreview") !== -1) {
          UploadUrl = env.Jreview_endpoint;
          requestUploadBody = {
            "blob_name" : file.name,
            "user_521" : appState.unique_name
        };
        }
        else if(props.module === 'DQPM' && blobName.toLowerCase().indexOf("manual_checks") !== -1) {
          UploadUrl = env.manual_checks_endpoint;
          requestUploadBody = {
            "blob_name" : file.name,
            "user_521" : appState.unique_name
        };
        } 
        if(props.module === 'ALS') {
          appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: 'ALS Upload Processing', type : "success",  time: new Date()}}) 
        }
        DtsDocUpload(UploadUrl,requestUploadBody)
        .then(response =>
          {
            if(props.module === 'ECS') {
              setOppModule('ALS')
            }else if(props.module === "ALS"){
              setOppModule('ECS')
            }
            if(props.module !== "ALS"){
              if(response.data.status === "FAILURE") {
              let errMsg = response.data.message;
            if(props.module === 'DQPM' && errMsg.toLowerCase().indexOf("no sheet named <'jreview_reports'>") !== -1) {
             errMsg = "File does not have required tabs JReview_Reports. Please update & upload.";
              setmessage("File does not have required tabs JReview_Reports. Please update & upload.");
            } else if(props.module === 'DQPM' && errMsg.toLowerCase().indexOf("no sheet named <'bo4_reports'>") !== -1) {
              errMsg = "File does not have required tabs BO4_Reports. Please update & upload.";
              setmessage("File does not have required tabs BO4_Reports. Please update & upload.");
            } else if(props.module === 'DQPM' && errMsg.toLowerCase().indexOf("no sheet named <'manual_checks'>") !== -1) {
              errMsg = "File does not have required tabs Manual_Checks. Please update & upload.";
              setmessage("File does not have required tabs Manual_Checks. Please update & upload.");
            } else {
            setmessage(response.data.message);
            }
            response.data.message = errMsg;
            console.log(response.data,"failure resp");
              setApiResponse(response.data); 
              } else {
                 setApiResponse(response.data); 
              }
            }           
          if(response.data.status === "SUCCESS"){
            if(props.module === 'ALS'){
              //  let flag=0;
              //  if(response.data.hasOwnProperty("impactDetails") && !_.isEmpty(response.data.impactDetails)){
              //     flag=1
              //      setimpactdetails(response.data.impactDetails)
              //      setApiResponse(response.data)
              //  }
              // if(response.data.hasOwnProperty("DFNMappings") && response.data.DFNMappings.length>0){
              //     if(flag===0){
              //      flag=2
              //     }
              //     setDFNMappings(response.data.DFNMappings)  
              // }
              // flag===0?setFlag(3):flag===1?setFlag(5):setFlag(6)
               return 
            }else{
                  let flagg2 = 3;
                 setFlag(flagg2);
            }
          }
          if(response.data.status === "FAILURE"){
            if(props.module !== 'ALS'){
            let flagg3 = 4;
            setFlag(flagg3);
            setmessage(response.data.message);
            }
          }
          })
        .catch(err => {
          if(props.module !== 'ALS'){
          let flagg3 = 4;
          setFlag(flagg3);
          setApiResponse(failObject);
          setmessage("Internal Server Error");
          }
        }).then(()=>{
          if(props.module === 'ALS') {
           let data={"study_code":"ALS_UPLOAD_ACTIVITY_FEED","doc_types":["als_upload"],"user_521":appState.unique_name}
           getalsstatus(data).then(response=>{
                   if(response.data.status==="SUCCESS"){
                    let closepopup=document.getElementsByClassName("close");
                    if(closepopup.length){
                      closepopup[0].click()
                    }
                    appDispatch({type: "ALSSTATUS",payload: response.data.result});
                    if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Processing'){
                      appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alsprocessing+" "+response.data.result.als_upload[0].als_study_code, type : "success",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Pending'){
                       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alspending+" "+response.data.result.als_upload[0].als_study_code, type : "warning",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Success'){
                       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alssuccess+" "+response.data.result.als_upload[0].als_study_code, type : "success",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Error'){
                      appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alsfailed+" "+response.data.result.als_upload[0].als_study_code, type : "error",  time: new Date()}}) 
                     }
                   }
            })
          }
        });

        setTimeout(()=>{
         if(props.module === 'ALS') {
           let data={"study_code":"ALS_UPLOAD_ACTIVITY_FEED","doc_types":["als_upload"],"user_521":appState.unique_name}
           getalsstatus(data).then(response=>{
                   if(response.data.status==="SUCCESS"){
                    let closepopup=document.getElementsByClassName("close");
                    if(closepopup.length){
                      closepopup[0].click()
                    }
                    if(response.data.result.als_upload&&response.data.result.als_upload.length>0){
                    appDispatch({type: "ALSSTATUS",payload: response.data.result});
                    }
                      if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Processing'){
                      appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alsprocessing+" "+response.data.result.als_upload[0].als_study_code, type : "success",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Pending'){
                       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alspending+" "+response.data.result.als_upload[0].als_study_code, type : "warning",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Success'){
                       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alssuccess+" "+response.data.result.als_upload[0].als_study_code, type : "success",  time: new Date()}}) 
                     }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Error'){
                      appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: messages.alsfailed+" "+response.data.result.als_upload[0].als_study_code, type : "error",  time: new Date()}}) 
                     }
                   }
            })
          }
        },30000)  
      } else {
            let flagg3 = 4;
            setFlag(flagg3);
            setApiResponse(failObject); 
      } 
        }
      )
      .catch(error => {
        let flagg3 = 4;
        setFlag(flagg3);
        setmessage("Internal Server Error");
        setApiResponse(failObject);
      });
    });

    })
   } else {
      let flagg3 = 4;
      setFlag(flagg3);
      setApiResponse(inValidFileObject);
      setmessage("Please upload proper file");
   }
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
  } = useDropzone({ onDrop, accept: ".xlsx, .xls , .xlsm" });
  return (
     <section >
      {(flag === 0) ?
      <div className="container">
      <Container
        {...getRootProps({ isDragActive, isDragAccept, isDragReject })}>
        <input {...getInputProps()} />
         
            <Div>
              <Grid.Row style={{paddingBottom: "3%", width: "100%", marginLeft: "7%"}}>
      <HeadingDrag>Drag and drop the {props.module} document here</HeadingDrag>
              </Grid.Row> 
              <Grid.Row style = {{textAlign:'center'}}>
            <UploadIcon name='upload' size='big' style={{paddingBottom: "3%"}}/>
           </Grid.Row>
              <Grid.Row style={{paddingBottom: "3%"}}>
              <HeadingBrose style={{cursor: 'pointer'}}>Browse</HeadingBrose>
            </Grid.Row>
              <Grid.Row style={{paddingBottom: "3%"}}>
                <HeadingD>{showfiles}</HeadingD>
              </Grid.Row>
              <Grid.Row style={{paddingBottom: "3%"}}>
              <Styleddiv>
          <InfoIcon name="file outline" size="large" />
            <Infotext>{messages.uploadHelpText}</Infotext>
        </Styleddiv>
              </Grid.Row>
            </Div>
            {/* <ErrorMessage>Please choose appropriate file</ErrorMessage> */}
        </Container> 
        
      <Grid.Row style={{position: 'relative', textAlign: 'center', top: '20px'}}>
  { files.length !== 0 ?
        <UploadButton size='large' onClick={()=>submit()}>
          Upload Document
        </UploadButton> : <UploadButton disabled size='large' onClick={()=>submit() }>
          Upload Document
        </UploadButton>  }
      </Grid.Row>
    </div> 
     
    : ""}
      
    {(flag === 1) ? 
      // <div style={{borderTop: "1px solid lightgrey", borderBottom: "1px solid lightgrey", margin: "60px 40px", padding: "30px"}}>
      //   <Grid.Row style={{display: "flex", justifyContent: "space-between", width: "100%", height: "100%"}}>
      //     <Icon name='file word outline' color='grey' size='huge'/>
      //     <HeadingE>{showDetails}</HeadingE>
      //     <Donuts progress={percent} renderText={"Uploading"}/>
      //   </Grid.Row> 
      // </div>

      <Container background = '#17179C' border = '#17179C' >
      <Grid.Row>
      <HeadingFileName>{filesName}</HeadingFileName>
        </Grid.Row>
        <Grid.Row>
          {/* <ErrorIcon loading name='spinner' size='large' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '50px'}}/> */}
        {/* <img src = {spinner} style = {{width: '59px', marginTop: '10px'}} /> */}
        <Donuts progress={percent} renderText={''}/>
        </Grid.Row>
          <Div>
            <Grid.Row style={{paddingBottom: "3%"}}>
              <HeadingFail style={{cursor: 'pointer'}}>Uploading...</HeadingFail>
            </Grid.Row>
            <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
    <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/> {messages.uploadProcessText}</span>
            </Grid.Row>
          </Div>
      </Container>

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
    <React.Fragment>
     <Container background = '#0460A9' border = '#0460A9' >
     <Grid.Row>
     <HeadingFileName>{filesName}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='checkmark' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '50px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
        <HeadingFail style={{cursor: 'pointer'}}>{props.module === 'ALS'?"ALS successfully uploaded. Processing is in progress...":apiResponse.message}</HeadingFail>
           </Grid.Row>
          {(apiResponse.Warning && apiResponse.Warning !== '')?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px',textAlign: 'center'}}>
            <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>{props.module === 'ALS'?" You will get a notification once the extraction is completed.":messages.sucessHelpText}</span>
           </Grid.Row>
         </Div>
     </Container>
    {props.module == 'ECS' || props.module === 'ALS'? <Container background = '#B6CB1D' border = '#B6CB1D' >
     <Grid.Row>
    <HeadingFileName>Do you want upload {oppModule}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='info circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '40px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
          <Link to = {`/upload/${oppModule}`}><LinkButton onClick={uploadLink}>Upload {oppModule}</LinkButton></Link>
           </Grid.Row>
          {(apiResponse.Warning && apiResponse.Warning !== '')?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
    <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>Upload the {oppModule} File to see checks in the recommendations</span>
           </Grid.Row>
         </Div>
     </Container>: ''} 
</React.Fragment>
      // <Proceeding renderCode={studyCode} renderfile={filesName} warningMessage = {appState.protUploadStatus} isEdit={props.isEdit} onClose={onClose}/>
      : ""
    }
    {(flag === 4) ? 
    <React.Fragment>
     <Container background = '#E74A21' border = '#E74A21' >
     <Grid.Row>
     <HeadingFileName>{filesName}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon name='warning circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '50px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%",display:"inline-flex"}}>
           <HeadingFail style={{cursor: 'pointer'}}>
           <p style={{width:"auto",marginLeft:"auto"}}>
           {apiResponse.message === ''? props.module+ ' Upload Failed':apiResponse.message} </p>
           </HeadingFail>
           </Grid.Row>
           {apiResponse.Error !== '' && typeof apiResponse.Error === 'string' ?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Error}</span>
           </Grid.Row>:''}
           <Grid.Row style={{paddingBottom: "3%"}}>
    <p style = {{color: '#ffffff',width:"auto",position:"absolute",left:"40%"}}><Icon name = 'info circle' size = 'small'/>{messages.errorHelpText}</p>
           </Grid.Row>
         </Div>
     </Container> 
      {typeof apiResponse.Error === 'object'? <React.Fragment><div id = 'EcsTable' style = {{marginLeft: '29px', marginRight: '26px'}}>
       <ErrorTable basic='very'>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell style={{ color: '#0460a9',paddingLeft:'25px' }}>
              Source
            </Table.HeaderCell>
            <Table.HeaderCell style={{ color: '#0460a9',paddingLeft:'0px' }}>
              Message
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {(apiResponse.Error.length > 0) && (typeof apiResponse.Error === 'object')
            ? apiResponse.Error.map((err, key) => (
                <Table.Row>
                  <Table.Cell style={{ color: '#0460a9',paddingLeft:'25px', wordBreak: "break-all" }}>
                   {Object.keys(err)[0]}
                  </Table.Cell>
                  <Table.Cell style={{paddingLeft:'0px', wordBreak: "break-all"}}>{Object.values(err)[0]}</Table.Cell>
                </Table.Row>
              ))
            : ''}
        </Table.Body>
      </ErrorTable>
      </div>
      <ClipDiv><StyledButton onClick={CopytoClipboard}><Icon name = 'copy' />Copy to Clipboard</StyledButton>
      
      </ClipDiv>
      {props.module === 'ALS'? <Link to = '/upload/ALS' style = {{display: 'block',
    textAlign: 'center',
    marginRight: '115px'
}}><LinkButton onClick={CloseLink}>Close</LinkButton></Link>: ''}
      </React.Fragment>:''}
      
         
       </React.Fragment>
      : ""
    }
    {
      flag===5 && <ImpactDetails  apiresponse={apiResponse} impactdetails={impactdetails} filesName={filesName} setflagvalue={(f)=>setFlag(f)}/>
    }
    {
      flag===6 && <DFNMappings apiresponse={apiResponse} dFNMappings={dFNMappings} filesName={filesName} setflagvalue={(f)=>setFlag(f)}/>
    }
    {(flag === 7) ? 
    <React.Fragment>
     <Container  background = '#e6a157' border = '#e6a157' >
     <Grid.Row>
     <HeadingFileName>{filesName}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='checkmark' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '50px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
        <HeadingFail style={{cursor: 'pointer'}}>{props.module === 'ALS'?"Upload Successfully. Extraction is in progress...":apiResponse.payload[0].message}</HeadingFail>
           </Grid.Row>
          {/* {apiResponse.Warning !== '' ?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''} */}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px',textAlign: 'center'}}>
            <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>{props.module === 'ALS'? messages.alsinfotext:messages.sucessHelpText}</span>
           </Grid.Row>
         </Div>
     </Container>
    {props.module == 'ECS' || props.module === 'ALS'? <Container background = '#B6CB1D' border = '#B6CB1D' >
     <Grid.Row>
    <HeadingFileName>Do you want upload {oppModule}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='info circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '40px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
          <Link to = {`/upload/${oppModule}`}><LinkButton onClick={uploadLink}>Upload {oppModule}</LinkButton></Link>
           </Grid.Row>
          {/* {apiResponse.Warning !== '' ?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''} */}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
    <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>Upload the {oppModule} File to see checks in the recommendations</span>
           </Grid.Row>
         </Div>
     </Container>: ''}
     </React.Fragment>:''
    } 
         {(flag === 8) ? 
    <React.Fragment>
     <Container background = '#0460A9' border = '#0460A9' >
     <Grid.Row>
     <HeadingFileName>{filesName}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='checkmark' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '50px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
        <HeadingFail style={{cursor: 'pointer'}}>{props.module === 'ALS'?"Successfully uploaded & processed":apiResponse.message}</HeadingFail>
           </Grid.Row>
          {(apiResponse.Warning && apiResponse.Warning !== '' )?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px',textAlign: 'center'}}>
            <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>{props.module === 'ALS'?"You will see the latest version in the recommendations":messages.sucessHelpText}</span>
           </Grid.Row>
         </Div>
     </Container>
    {props.module == 'ECS' || props.module === 'ALS'? <Container background = '#B6CB1D' border = '#B6CB1D' >
     <Grid.Row>
    <HeadingFileName>Do you want upload {oppModule}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
         <ErrorIcon  name='info circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '40px'}}/>
       </Grid.Row>
         <Div>
           <Grid.Row style={{paddingBottom: "3%"}}>
          <Link to = {`/upload/${oppModule}`}><LinkButton onClick={uploadLink}>Upload {oppModule}</LinkButton></Link>
           </Grid.Row>
          {apiResponse.Warning !== '' ?<Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
          <span style = {{color: '#ffffff'}}><Icon name = 'warning sign' size = 'small'/>{apiResponse.Warning}</span>
           </Grid.Row>:''}
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
    <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>Upload the {oppModule} File to see checks in the recommendations</span>
           </Grid.Row>
         </Div>
     </Container>: ''}
 <Link to = '/upload/ALS' style = {{display: 'block',
    textAlign: 'center',
    marginRight: '115px'
}}><LinkButton onClick={CloseLink}>Close</LinkButton></Link> 
</React.Fragment>
      // <Proceeding renderCode={studyCode} renderfile={filesName} warningMessage = {appState.protUploadStatus} isEdit={props.isEdit} onClose={onClose}/>
      : ""
    }

    </section>
  );
};

export default PreviewFile;