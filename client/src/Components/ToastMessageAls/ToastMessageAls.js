import React, { useEffect,useState, useContext }  from 'react'
import { SemanticToastContainer, toast } from 'react-semantic-toasts'
import styled from "styled-components";
import history from '../../Utils/history';
import messages from '../../Utils/messages.json'
import {Icon} from 'semantic-ui-react';
import {getalsstatus} from '../../Services/UploadProtocolServices';
import { AppContext } from "../../Store/AppContext";


const StyledSemanticToastContainer=styled(SemanticToastContainer)`
&.ui-alerts{
  position: absolute;
}`

const ToastMessageAls = (props) => {
  const { appState, appDispatch } = useContext(AppContext);

  let classData = 'toastMessage alsToast';
  const navigateAls = () => {
    history.push("/upload/ALS");
  }
  const refreshAls = () => {
    let closepopup=document.getElementsByClassName("close");
    if(closepopup.length){
      closepopup[0].click();
    }
    let data={"study_code":"ALS_UPLOAD_ACTIVITY_FEED","doc_types":["als_upload"],"user_521":appState.unique_name}

    getalsstatus(data).then(response=>{
             if(response.data.status==="SUCCESS"){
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
  useEffect(() => {
    setTimeout(() => {
      toast({
        type: props.toastData.type,
        description:<div style = {{color:'#ffffff'}}><p style = {{float:'left',width:'90%'}} onClick = {navigateAls}>{props.toastData.message}</p><Icon name = 'refresh' onClick = {refreshAls}/></div>,
        // title: <Icon name = 'refresh' onClick = {() => {alert()}}/>,
        animation: 'bounce',
        time: null,
        size:'small',
        
      })
    }, 500)
  }, [props.toastData.time])
 
  return (<StyledSemanticToastContainer position='top-right' className = {classData}  />)
}

export default ToastMessageAls;