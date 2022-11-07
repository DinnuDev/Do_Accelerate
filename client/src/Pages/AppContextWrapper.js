import React, { useReducer, useState } from 'react';
import { AppContext } from '../Store/AppContext';
import { arrowFunctionExpression } from '@babel/types';
import { authContext, adalGraphFetch } from '../adalConfig';
import axios from 'axios';
import { graphapi } from '../Services/graphapiService'
import ToastPopup from '../Components/ToastMessage/ToastPopup';
import ToastMessage from '../Components/ToastMessage/ToastMessage';
import ToastPopupAls from '../Components/ToastMessageAls/ToastPopupAls';
import ToastMessageAls from '../Components/ToastMessageAls/ToastMessageAls';
import { getIsstudydetailsVisitsValid } from '../Utils/validationservice'







const initialState = {
    crf: [],
    noncrf: [],
    mapProtocolData: [],
    studyCode: '',
    studyIndication: '',
    protocolversion: '',
    cart_label_id: '',
    cart_label: [],
    label_name: '',
    userdetails: '',
    unique_name: '',
    user_role: 'Data Manager',
    user_group: '',
    assessmentSchedule: [],
    visits: [],
    loading: false,
    cart_crf: [],
    crf_count: [],
    ecsPageCmtCount: {
        page_cart_count: 0,
        page_cmt_count: 0
    },
    ecsCheckCmtCount: 0,
    ecscountdata: [],
    ecsCart:[],
    protUploadStatus: {},
    ecscumulativeCount: 0,
    isactivepage:'',
    user_groups : [],
    showCrfdeletemodel:{
        status:false,
        message:''
    },
    users: [],
    ecsdefaultcrfcart:[],
    ecscreationinfo:{},
    toastMessage: {status: false, message: '', class: '', type : ''},
    toastMessageAls: {status: false, message: '', class: '', type : ''},
    isStudyDetailsVisitValid:true,
    pdMethod: '',
    alsStatus:{},
    manageidentity:[],
    als_info:{},
    tsklst_info:{},
    ssd_info: {},
    ecs_info: {},
    eccg_info: {},
    alsspclog_info: {},
    dqpm_info: {}
}
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOAD_CRF":
            state.crf = [...action.payload.assessment_details];
            state.noncrf = [...action.payload.assessment_details];
            state.mapProtocolData = [...action.payload.assessment_description[0].mapProtocolData];
            state.studyCode = action.payload.study_details[0].study_code;
            state.studyIndication = action.payload.study_details[0].study_indication;
            state.protocolversion = action.payload.study_details[0].protocol_version;
            state.assessmentSchedule = action.payload.assessment_schedule;
            state.visits = action.payload.visit_details;
            state.isStudyDetailsVisitValid = getIsstudydetailsVisitsValid(action.payload.visit_details,action.payload.study_details[0])
            return {
                ...state,
            }
             case "SHOWCRFDELETEMODAL":{
   
            state.showCrfdeletemodel={
                status:action.payload.status,
                message:[...action.payload.message]
            }
            console.log("state",state)
            return {
                ...state,
            }
        }
        case "CRF_EDIT":
            state.crf = [...action.payload];
            return {
                ...state,
            }
        case "NONCRF_EDIT":
            state.noncrf = [...action.payload];
            return {
                ...state,
            }
        case "LOADING":
            state.loading = action.payload;
            return {
                ...state,
            };
        case "CART_CRF":
            state.cart_crf = [...action.payload]
            return {
                ...state,
            }
        case "ecs_data":
            state.ecs_data = action.payload
            return {
                ...state,
            };
        case "currentCRF":
            state.currentCRF = action.payload
            return {
                ...state,
            };
        case "CRF_COUNT":
            state.crf_count = [...action.payload]
            return {
                ...state,
            }
        case "CRF_FORMNAMES":
            state.crf_formnames = [...action.payload]
            return {
                ...state,
            }
        case "CART_CRF_COUNT":
            state.cart_crf_count = action.payload
            return {
                ...state,
            }
        case "CART_ECS_COUNT":
            state.cart_ecs_count = action.payload
            return {
                ...state,
            }
        case "CART_CRF_PAGES":
            state.cart_crf_pages = action.payload
            return {
                ...state,
            }
        case "CART_ECS_PAGES":
            state.cart_ecs_pages = action.payload
            return {
                ...state,
            }
         case "CART_CRF_PAGES_COUNT":
            state.cart_crf_pages_count = action.payload
            return {
                ...state,
            }
        case "CART_ECS_PAGES_COUNT":
            state.cart_ecs_pages_count = action.payload
            return {
                ...state,
            }
        case "LABEL_ID":
            state.cart_label_id = action.payload
            return {
                ...state,
            }
        case "LABEL_NAME":
            state.label_name = action.payload
            return {
                ...state,
            }
        case "CART_LABEL":
            state.cart_label = action.payload
            return {
                ...state
            }
        case "USER_GRP":
            state.user_group = action.payload
            return {
                ...state,
            }
        case "USER_521":
            state.unique_name = action.payload
            return {
                ...state,
            }
        case "USER_DETAILS":
            state.userdetails = action.payload
            return {
                ...state,
            }
        case "STUDY_CODE":
            state.studyCode = action.payload
            return {
                ...state,
            }
        case "ACTIVEPAGE":
           state.isactivepage = action.payload
           return {
              ...state,
           }
        case "ECSPageCountAdd":
            if (Object.keys(state.ecsPageCmtCount).length > 0) {
                state.ecsPageCmtCount.page_cart_count += action.payload.page_cart_count;
                state.ecsPageCmtCount.page_cmt_count += action.payload.page_cmt_count;
            } else {
                state.ecsPageCmtCount = action.payload
            }

            return {
                ...state,
            }
            case "ECSPageCountAddPage":
            if (Object.keys(state.ecsPageCmtCount).length > 0) {
                state.ecsPageCmtCount.page_cart_count = action.payload.page_cart_count;
                state.ecsPageCmtCount.page_cmt_count = action.payload.page_cmt_count;
            } else {
                state.ecsPageCmtCount = action.payload
            }

            return {
                ...state,
            }
        case "ECSCheckCommentAdd":
            state.ecsCheckCmtCount += action.payload.check_cmt_count;
            return {
                ...state,
            }
        case "ECSCartcountRemove":
            if (Object.keys(state.ecsPageCmtCount).length > 0) {
                state.ecsPageCmtCount.page_cart_count = (state.ecsPageCmtCount.page_cart_count > 0) ?  state.ecsPageCmtCount.page_cart_count - action.payload.cart_removed : 0
                state.ecsPageCmtCount.page_cmt_count = (state.ecsPageCmtCount.page_cmt_count > 0 ) ? state.ecsPageCmtCount.page_cmt_count - action.payload.cmnt_removed : 0;
            }
            return {
                ...state,
            }
        case "ECS_Count_data":
            state.ecscountdata = action.payload
            return {
                ...state,
            }
        case 'ECSCart':
            state.ecsCart = action.payload
            return {
                ...state,
            }
        case 'PROTOCOL_UPLOAD_STATUS':
            console.log('kkkk', action.payload);
            state.protUploadStatus = action.payload
            return {
                ...state,
            }
        case 'ECSAllCartCount':
            state.ecscumulativeCount = action.payload
            return {
                ...state,
            }
        case 'ECSAllCartCountRemove':
            state.ecscumulativeCount = state.ecscumulativeCount - action.payload
            return {
                ...state,
            }
            case 'USER_GROUPS':
            state.user_groups = [...state.user_groups, action.payload]
            return {
                ...state,
            }
            case "MEMBERS_DATA" : {
                let duplicateData = [...state.users,...action.payload]
                let finalDuplicateData = RemoveDuplicates(duplicateData, 'user_521')
                return {
                    ...state,
                    users: finalDuplicateData 
                }
            }
        case "ECSDefaultCRFCart" :{
            state.ecsdefaultcrfcart = action.payload
            return {
                ...state,
            }
        }
        case "ECSCreatedInfo" :{
            state.ecscreationinfo = action.payload
            return {
                ...state,
            }
        }
        case "TOASTMESSAGE" :{
            state.toastMessage = action.payload
            // setTimeout(() => {
            //     state.toastMessage = {status:false, message: '', class: '', type : ''}
            //   },5000)
            return {
                ...state,
            }
        }
        case "TOASTMESSAGEALS" :{
            state.toastMessageAls = action.payload
         
            return {
                ...state,
            }
        }
        case "ISSTUDYDETAILSVISITVALID" : {
            state.isStudyDetailsVisitValid = action.payload
            return {
                ...state
            }
        }
        case "QueryFields" : {
            state.queryfields = action.payload
            return {
                ...state
            }
        }
        case "PDIDENTMETHOD" : {
            state.pdMethod = action.payload
            return {
                ...state
            }
        }
        case "versionUpdates" : {
            state.versionUpdates = action.payload
            return {
                ...state
            }
        }
        case "triggerVUModal" : {
            state.triggerVUModal = action.payload
            return {
                ...state
            }
        }
        case "userLastLoggedOn" : {
            state.userLastLoggedOn = action.payload
            return {
                ...state
            }
        }
        case "ALSSTATUS" :{
            state.alsStatus = action.payload
             return {
                ...state
            }
        }

        case "MANAGE":{
            state.manageidentity = action.payload
            return {
                ...state
            }
        }
        case "ALS_INFO":{
            state.als_info = action.payload
            return {
                ...state
            }
        }
        case "TSKLST_INFO":{
            state.tsklst_info = action.payload
            return {
                ...state
            }
        }
        case "SSD_INFO":{
            state.ssd_info = action.payload
            return {
                ...state
            }
        }
        case "ECS_INFO":{
            state.ecs_info = action.payload
            return {
                ...state
            }
        }
        case "ECCG_INFO":{
            state.eccg_info = action.payload
            return {
                ...state
            }
        }
        case "ALSSPCLOG_INFO":{
            state.alsspclog_info = action.payload
            return {
                ...state
            }
        }
        case "DQPM_INFO":{
            state.dqpm_info = action.payload
            return {
                ...state
            }
        }
        default:
            return state;

    }
}
const RemoveDuplicates = (array, key) => {
    return array.reduce((arr, item) => {
      const removed = arr.filter(i => i[key] !== item[key]);
      return [...removed, item];
    }, []);
  };

function AppContextWrapper(props) {
    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <AppContext.Provider value={{ appState: state, appDispatch: dispatch }}>
            <React.Fragment>
            {/* {state.toastMessage.status? <ToastMessage  description = {state.toastMessage.message} class = "toastMessage" type = {state.toastMessage.type}/>: ''} */}
            {state.toastMessage.status?<ToastMessage toastData = {state.toastMessage}/>: ''}
            {state.toastMessageAls.status?<ToastMessageAls toastData = {state.toastMessageAls}/>: ''}
            {props.children}
            </React.Fragment>
        </AppContext.Provider>
    )
}

export default AppContextWrapper
