import React ,{useState,useEffect,useContext}from 'react';
import styled from "styled-components";
import BlockUi from 'react-block-ui';
import axios from 'axios';
import { AppContext } from "../Store/AppContext";
import messages from "./messages.json";
import manageidentity from './manageidentity'


const StyledBlocker =  styled(BlockUi)`{
  &&&& {
    .block-ui-overlay {
      background-color: #555;
    }
    .block-ui-container{
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(16, 16, 16, 0.5);
    }
    .block-ui-message-container {
      top:35%;
    }
  }
}`;

function Loader(){

      const { appState, appDispatch } = useContext(AppContext);
      const [loader,setLoader]= useState(false)
  
/**
 * Handle api request 
 */
  axios.interceptors.request.use((config)=>{
  //Add azure valut token 
  if(config.url==="/alsloader?clientId=default" || 
  config.url === "/als_validation?clientId=default" || 
  config.url === '/task_list?clientId=default'  || 
  config.url === '/ecs_export?clientId=default'  ||
  config.url === '/ssd_extraction?clientId=default' ||
  config.url === '/eccg?clientId=default' ||
  config.url === '/alsSpecLog?clientId=default' ||
  config.url === '/dqpm?clientId=default'
  ){
        setLoader(false)
   }else{
     setLoader(true)
   }
   let endpointurl=config.url
  if(appState.manageidentity.length>0 && config.url && config.url.includes("?") && config.url.split('?').length>0 && config.url.split('?')[0].split('/').length>=2){
    appState.manageidentity.map((mi,index)=>{
     for(let key in mi){
       if(key===manageidentity[config.url.split('?')[0].split('/')[1]]){
         let keyvalue=appState.manageidentity[index]
         //endpointurl=endpointurl.replace('clientId=default',keyvalue[key],key)
         config.headers["x-functions-key"]=keyvalue[key]
       }
     }
    })
  }
  config.headers.Authorization=`Bearer `+localStorage.getItem('userToken');

  let requestpayload=config.data
   requestpayload={...requestpayload,
    user_521 : appState.unique_name,
    }
   config.url=endpointurl
   config.data=requestpayload
  return config
},
(error)=>{
  appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.globalError, type : "error", class: 'errorType', time: new Date()}})
  return Promise.reject(error);
})


/**
 * Handle api response 
 */
axios.interceptors.response.use(function (response) {
   if(response !== undefined){
    let urlArray = response.config.url.split('/');
    let currentURL =  window.location.href.split('/');
    if((response.config.url === "https://graph.microsoft.com/v1.0/me"||  urlArray[urlArray.length-1] === "members") && (currentURL[currentURL.length-1] !== 'document-upload')){
     
      }else{
 setLoader(false)
      }
   }else{
      setLoader(false)
   }
    return response;
  }, err => {
    if(err.response !== undefined) {
    const error = err.response;
    if (error.status===500 && error.config && !error.config.__isRetryRequest) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.globalError, type : "error", class: 'errorType', time: new Date()}})

     } 
    }
  });
  
  // useEffect(()=>{
  //     console.log("loader......")



  // })

    return(
<div>

     {
        loader?<StyledBlocker tag="div" blocking={true}/>:null
      }

</div>
    )
}


export default Loader