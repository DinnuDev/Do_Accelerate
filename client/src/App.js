import React, { useState, useReducer, useEffect, useContext } from 'react'
import './App.css'
import Layout from './PageComponents/Layout/Layout'
import LandingPage from './Pages/LandingPage'
import StudyDashboard from './Pages/StudyDashbaord'
import InitialLanding from './Pages/InitialLanding'
import StudyDashBoardContextWrapper from './Pages/StudyDashBoardContextWrapper'
import StudyRecommendation from './Pages/StudyRecommendation'
import CRF from './Pages/CRF'
import Cart from './Pages/Cart'
import DTS from './Pages/DTS'
import ECS from './Pages/EditChecks'
import ECSForm from './PageComponents/EditChecks/ECSForm'
import PopUpView from './PageComponents/CRF/PopUpView'
import AppContextWrapper from './Pages/AppContextWrapper'
import BlockUi from 'react-block-ui'
import axios from 'axios'
import styled from 'styled-components'
import Loader from './Utils/Loader'
import envVariable from './appSettings.json'
import Environment from './config';
import DocumentUpload from  './Pages/DocumentUpload';
import DocumentUploadProcess from  './Pages/DocumentUploadProcess';
//import * as Msal from "msal";
import { authContext } from './adalConfig'
import {
  graphapi,
  graphapiGroups,
  getMembers,
  getmanageindentity
} from './Services/graphapiService'
import qs from 'qs'
import { AppContext } from './Store/AppContext'
import { StudyDashbaordContext } from './Store/StudyDashboardContext';
import { HashRouter, Switch, Route } from 'react-router-dom';
import history from './Utils/history';
import {getalsstatus} from './Services/UploadProtocolServices.js';
// import useInterval from './Utils/UseInterval';
import manageidentityconfig from './Utils/manageidentity.json'
import messages from './Utils/messages.json'



function App () {
  const env = envVariable[Environment.Env]
  const [usertoken, setUserToken] = useState('')
  const { appState, appDispatch } = useContext(AppContext)
  const [ismanageidentity,setismanageidentity] = useState(false)


  // useInterval(() => {
  //   // Your custom logic here
  //  console.log("useInterval")
  //  if(appState && appState.toastMessageAls && appState.toastMessageAls.status && appState.toastMessageAls.message==="ALS Upload Processing"){
  //  let closepopup=document.getElementsByClassName("close");
  //                   if(closepopup.length){
  //                     closepopup[0].click()
  //                   }
  //  let data={"study_code":"ALS_UPLOAD_ACTIVITY_FEED","doc_types":["als_upload"],"user_521":appState.unique_name}
  //   getalsstatus(data).then(response=>{
  //       if(response.data.status==="SUCCESS"){
  //       appDispatch({type: "ALSSTATUS",payload: response.data.result});
  //        if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Processing'){
  //       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: 'ALS Upload Processing', type : "success",  time: new Date()}}) 
  //       }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Pending'){
  //        appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: 'Please enter the missing study details/Please confirm the CRF label mappings  for your recent ALS upload ', type : "warning",  time: new Date()}}) 
  //       }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Success'){
  //       appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: 'Upload Successfully', type : "success",  time: new Date()}}) 
  //        }else if(response.data.result.als_upload&&response.data.result.als_upload.length>0&&response.data.result.als_upload[0]&&response.data.result.als_upload[0].status==='Error'){
  //        appDispatch({type: "TOASTMESSAGEALS", payload: {status: true, message: 'ALS Extraction Failed please click here to  view the errors for your recent ALS upload', type : "error",  time: new Date()}}) 
  //        }
  //     }
  //      })
  //  }
 
  // }, (appState.toastMessageAls.status)?180000:null);

  useEffect(() => {
        const userInfo = authContext.getCachedUser()
    // const userToken=authContext.getCachedToken(userInfo.profile.aud);
    //console.log("name",userInfo.profile.unique_name,authContext.RESPONSE_TYPE,extractIdToken)
    localStorage.setItem('Name', userInfo.profile.name)
    let uer521id = userInfo.profile.unique_name.split('@')
    localStorage.setItem('user_521_id', uer521id[0])
    appDispatch({ type: 'USER_521', payload: uer521id[0] })
    let usergroup = 'DM_GROUP'

    authContext.acquireToken('https://graph.microsoft.com', (error, token) => {
      localStorage.setItem('userToken', token)
      setUserToken(token)
      const userAccessToken = localStorage.getItem('userToken')
      //if(!localStorage.getItem('user_details')){
      graphapi(token).then(res => {
        localStorage.setItem('user_details', true)
        appDispatch({ type: 'USER_DETAILS', payload: res.data })
      })
        let functionkey=[]
        for(let key in manageidentityconfig){
        functionkey.push(manageidentityconfig[key])
        }
        
        getmanageindentity(functionkey).then(respones=>{
        if(respones&& respones.data && respones.data.data){
          appDispatch({type:'MANAGE',payload:  respones.data.data});
        }
        let alsapicount=0
              env.USER_GROUP_IDS.map((group,i) => {
        getMembers(group.group_id).then(res => {
          const memberData = userDataFromat(res);
          if(memberData) {
            appDispatch({type:'MEMBERS_DATA',payload:  memberData});
          }

             if (res.length > 0) {
            res.map((usr,k) => {
              let userID = usr.userPrincipalName.split('@');
              if(userID[0] === appState.unique_name) {
                appDispatch({type: "USER_GROUPS",payload: group});
                 if(alsapicount===0){
                 alsapicount++
                let data={"study_code":"ALS_UPLOAD_ACTIVITY_FEED","doc_types":["als_upload"],"user_521":appState.unique_name}
                 getalsstatus(data).then(response=>{
                   setismanageidentity(true)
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
              }
            })
          }
    
        })
      })

       })

    })
    

  }, [])

  const userDataFromat = (data) => {
    let finalInfo = [];
    if(data.length > 0 ) {
         finalInfo = data.map((user,index) => {
            let userName =user.userPrincipalName.split("@");
            if(appState.unique_name !== userName[0]) {
            return {
                "doc_types": "user_roles",
                "user_521" :userName[0],
                "user_name" : user.displayName,
                "user_designation" : user.jobTitle,
                "user_role" : "",
                "title": user.displayName
            }
        }
        });
        finalInfo = finalInfo.filter(function( element ) {
            return element !== undefined;
         });
        return finalInfo;
    }
}
  return (
    <>
      <HashRouter history={history}>
      <Layout>
      {
        ismanageidentity && 
            <Switch>
            <Route path='/' exact component={InitialLanding} />
            <Route
              path='/dashboard/:studyCode'
              component={StudyDashBoardContextWrapper}
            />
            <Route
              path='/study-recommendation/:studyCode'
              component={StudyRecommendation}
            />
            <Route path='/crf/:studyCode/:crfId' component={CRF} />
            <Route path='/cart/:studyCode' component={Cart} />
            <Route path='/ecs/:studyCode/:parentStudy/:cartid' component={ECS} />
            <Route path='/viewpopup/:studyCode/:cartid/:oid/:parentstudycode' component={PopUpView} />
            <Route path='/dts/:studyCode/:dtsdomain' component={DTS} />
            <Route path='/document-upload' component={DocumentUpload} />
            <Route path='/upload/:flag' component={DocumentUploadProcess} />
          </Switch>
      }
  
        </Layout>
      </HashRouter>
    </>
  )
}

export default App
