import React, { useState, useEffect, useContext,useRef } from "react";
import styled from "styled-components";
import PopUp from './PopUp'
import {
  Card,
  Icon,
  Grid,
  Pagination,
  Dropdown,
  Search,
  Segment,
  GridColumn,
  Popup,
  GridRow,
  Container,
  Button
} from "semantic-ui-react";
import Post from "../../Store/CRFRecommendation.json";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  
} from "../../Components/Headings/headings";

import StyledIcon from "../../Components/Icons/StyledIcon";
import { SubHeadings,ComponentTitle } from "../../Components/Typography/Typography";
import { TopBorderedGrid } from "../../Components/Grids/Grids";
//import CRFPopup from "./CRFPopup";
import CustomFormModal from "./CustomFormModal";
//import MetaForm from "./MetaForm";
import { AppContext } from '../../Store/AppContext'
import { getCRFDetails,updateCRFRecommendations ,addCRFRecommendations,getCRFSelectedScreens ,deleteCRFSelectedScreens,getCRFPreviewDetails} from "../../Services/CRFServices"
import { getStudyDetails } from '../../Services/StudyDashBoardServices.js';
import { uniqBy } from 'lodash'
import ReactHtmlParser from 'react-html-parser'
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm'
import DuplicateMsgModal from './DuplicateMsgModal'
import {fetchCartLabel,getVersionUpdates} from "../../Services/StudyDashBoardServices";
import Roles from '../../Utils/Roles.json';
import ic_chat_bubble_outline_24 from "../../Assets/img/ic_chat_bubble_outline_24.svg"
import ic_shopping_cart_24 from "../../Assets/img/ic_shopping_cart_24.svg";
import DeleteFailureModal from './DeleteFailureModal';
import plus_outline from '../../Assets/img/plus_outline.svg'
import comment_outline from '../../Assets/img/comment_outline.svg'
import minus_outline from '../../Assets/img/minus_outline.svg'
import messages from '../../Utils/messages.json';
import { getIsstudydetailsVisitsValid } from '../../Utils/validationservice';
import {getcommentAndCartCount } from '../../Services/ECSServices';
import DraftFormNameEditModal from './DraftFormNameEditModal';
// import { getCRFCommentCount } from '../Services/CRFServices'
const StyledPagination = styled(Pagination)`
  &&&& {
    box-shadow:none;
    margin-top: 3%;
    border: 0px;
    float: right;
    border-radius: 0;
  }
  &.ui.pagination.menu .item {
    border: 1px solid #d2eafd;
    margin: 2px;
    border-radius: 0;
    min-width: 17px;
    max-height: 36px;
  }

  &.ui.menu .item::selection {
    background-color: #0460a9;
  }
  &.ui.pagination.menu .active.item {
    background: #0460a9;
    color: white;
  }
  &.ui.menu a.item {
    color: #0460a9;
  }
`;
const StyledHead = styled.span`
  font-size: 0.875rem;

  font-family:Segoe UI  Regular;

  color: #0460a9;
`;

const StyledAddIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;
  cursor : pointer;
  &:hover {
    background: #0460a9;
    color: white;
  }
`;

const H1 = styled.h1`
  /* width: 61.5px;
  height: 17.5px; */
  font-family: Segoe UI Regular;
  font-size: 20px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  // line-height: 0.46;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
  margin: 0px -2% 1% 0px;
  padding: 0% 0% 0% 2%;
`;
const CornerIcon= styled(Icon)`
width:1%;
height:1%;
`;

const StyledEyeIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;

  &:hover {
    background: #0460a9;
    color: white;
  }
`;

// const StyledDropdown = styled(Dropdown)`
//   &&&& {
//     border: 1px solid #acacac;
//     color: #0460a9;
//     border-radius: 0;
//   }
//   &.ui.fluid.selection.dropdown {
//     border: 1px solid #acacac;
//     min-height: 0;
//     height: ${props => props.newWidth?'inherit':'28px'};
//     line-height: ${props => props.newWidth?'normal':'1px'};
//     width : ${props => props.newWidth?'9em':''};
//   }
//   &.ui.fluid.dropdown > .dropdown.icon {
//     top: 4px;
//     color : #acacac
//   }
//   &.ui.selection.active.dropdown .menu {
//     border: 1px solid #acacac;
//   }
// `;
const StyledDropdown = styled(Dropdown)`
     &&&&{
            border: 1px solid #acacac;
            color: black;
            border-radius: 5px;
         }
     &.ui.fluid.selection.dropdown{
            word-break: break-word;
            border: 1px solid #acacac;
             min-height: 0;
             min-width: max-content;
             margin-right:5px;
             height: 28px;
             line-height: 1px;
             width:9em;
         }
     &.ui.fluid.dropdown>.dropdown.icon{
             top: 4px;
             color: #acacac;
    }
    &.ui.selection.active.dropdown .menu{
        border: 1px solid #acacac;
    }
    
`;

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    /* margin-left: 400px;
    padding-top: 10px;
    padding-right: 450px; */
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
`;

const StyledSearch = styled.div`
  & {
    margin-right: 0px;
  }
  .ui.search .prompt {
    border: 1px solid #acacac;
    height: 28px;
  }
  i.icon {
    color: #acacac;
    opacity: 0;
  }
  .ui.search .prompt {
    width : ${props => props.newWidth?'110px':'135px'};
  }
`;

const StyledPopUp = styled(Popup)`
  &:hover {
    background: #bce0fd;
    border-left: 5px solid #0460a9;
    border-top: 1px solid #5291dd;
    border-bottom: 1px solid #5291dd;
    border-right: 1px solid #5291dd;
  }
`;
const StyledBadge = styled.div`
// border-radius: 50%;
padding: 7px 3px;
// background: #fff;
// border: 1px solid #0460a9;
color: #0460a9;
font-size: 50%;
line-height: 0px;
position: absolute;
top: -3px;
right: 0px;
`;

const SDiv = styled.div`
  color: #0460a9;
`;
const AmberMessage = styled.div`
    color:#F5A623;
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
`;
const AngleWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Notification = styled.div`{
  //background-color: #555;
  color: #0460a9;
  text-decoration: none;
  //padding: 15px 26px;
  position: relative;
  display: inline-block;
  border-radius: 2px;
  cursor:pointer;
  padding: 0 10px;
}`

const Badge = styled.div`{
  position: absolute;
    top: -14px;
    right: 2px;
    border-radius: 50%;
    color: #0460a9;
    font-size: 1rem;
}
}`;
const StyledDiv = styled.div`
  margin: -5% 2% 4% 0%;
  width: 100%;
`;
const StyledSegment = styled(Segment)`
{
  &&&& {
  background: ${props=>props.isAmber? '#F5A623':props.isOpen?'#BCE0FD':props.cart_source==="custom"?'#c6c6c6':''} ;
  border-left: ${props=>props.isAmber? '#F5A623':props.isOpen?'3px solid #0460A9':props.cart_source=="custom"?'2px solid #9d9d9d':''};
  &:hover {
    background: ${props=>props.isAmber? '#F5A623':!props.nodata?'#BCE0FD':''} ;
    border-left: ${props=>props.isAmber? '#F5A623':!props.nodata?'3px solid #0460A9':''};
   }
  &:after{
    content:'';
    width:0px;
    height:0px;
    border-top:15px solid transparent;
    border-left: ${props=>props.isOpen?'15px solid #BCE0FD':'15px solid transparent'};
    border-right:15px solid transparent;
    border-bottom:15px solid transparent;
    position:absolute;
    left:100%;
    top:35%;
   // margin-top:-10px;

  }
  }
}`;
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
    text-align:center;
`;
 const iconStyle = {
  position: 'absolute',
  top: 0,
  bottom: 0,
  margin: 'auto',
  right: '2.5em',
  lineHeight: 1,
  zIndex: 1,
}

const containerStyle = {
  position: 'relative',
  display: 'inline-block',
}
const LabelSpan = styled.span`
  font-family : "Segoe UI Semibold";
    background-color: #0460a9;
    color: #fff;
    border-radius: none; 
    display: inline-block;
    padding: 5px;
    margin : 5px 5px 0 0 ;
`;

function Recommendations(props) {
  const {appState,appDispatch} = useContext(AppContext);
  const [crf,handleCRF] = useState();
  const [description,handleDescription] = useState([]);
  const [closePopup, setClosePopup] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const [newWidth, setNewWidth] = useState(false);
  const [SRCurrentArray, setSRCurrentArray] = useState([]);
  const [constSRCurrentArray,setConstSRCurrentArray]=useState([]);
  const [filteredArray, setFilteredArray] = useState([]);
  const [studyDetailsVisibility, toggleVisibility] = useState(false);
  const [selectStudiesArray, setSelectStudiesArray] = useState([]);
  console.log("selectStudiesArray",selectStudiesArray)
  const [filter,handleSearchFilter] = useState({genericFilter:'',specificFilter:'',searchText:''});
  const [prevValue,handlePrevValue] = useState('');
  const [genericFilterRequest,handleGenericFilterRequest] = useState({})
  const [specificFilterRequest,handleSpecificFilterRequest] = useState({})
  const [paginatedData,handlePaginationData] = useState([])
  const [flag, setFlag] = useState(0);
  const [crfVisits,handleCRFVisits] = useState([]);
  const [crfLabels,handleCRFLabels] = useState([]);
  const [searchErrorMessage,handleSearchError] = useState('');
  const [GCloseonChange,handleGCloseonChange] = useState(true)
  const [SCloseonChange,handleSGCloseonChange] = useState(true)
  const dataPerPage = 10;
  const currentPage =  useRef(1);
  const formOIDFilter = useRef(null);
  const [totalPages,handleTotalPages] = useState(1);
  const [displaymsg,setDisplaymsg]= useState("");
  const [ssOidArray,setSsOidArray]=useState([])
  const [duplicateOIDSS,SetDuplicateOIDSS]=useState(false)
  const [countObj,handleCountObj ] = useState({cartCount:0,cmntCount:0});
  const [uniqueoids,setuniqueoids] =useState([])
  const [total_results,settotalresult] = useState(0)
  const childRef = useRef();
  const [showlabelmsg,setshowlabelmsg] = useState(false)
  const [nodescription,setnodescription] = useState(false)
  const [disable, setDisable] = useState(true);
  const [nextDisable, setNextDisable] = useState(false);
  const [useeffectflag,setuseeffectflag]=useState(false);
  const [duplicatedraftname,setDuplicatedraftname]=useState(false)
  const [editselecteditem,setEditselecteditem]=useState({})
  const [updatedrecommendation,setupdatedrecommendation]=useState([])

  useEffect(() => {
     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
    currentPage.current = 1;
    if (appState && appState.crf && appState.mapProtocolData &&appState.mapProtocolData.length>0 && appState.mapProtocolData !== crf) {
      let data = appState.crf.find((assessment) => assessment.id === props.id);
      handleCRF(data);
      console.log("data",data)
      if(data.labels){
        handleCRFLabels([...data.labels])
      }else{
          data["labels"]=[]
        handleCRFLabels([])
      }
       if(data.labels && data.labels.length===0){
            setshowlabelmsg(true)
        }else{
          setshowlabelmsg(false)
        }
      
      let descData = appState.mapProtocolData.map(desc => {
        let obj = appState.crf.find((assessment) => assessment.id === props.id)
        .map_protocol_sections.find(section => section.id === desc.id && section.ischecked === true);
        return {
          crfTitle: obj !== undefined ? idtitle(desc.id,desc.title): '',
          crfDesc : obj !== undefined ? desc.description : '',
          isChecked: obj !== undefined ? true:false
        }
      });
      // let counts = appState.crf_count.find(cc => cc.id === props.id);
      // if(counts){
      //   handleCountObj({cartCount:counts.crf_cart_count,cmntCount:counts.cmt_count})
      // } else {
      //   handleCountObj({cartCount:0,cmntCount:0})
      // }
        let { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
      appState.crf.map((m,index)=>crf[index].isSelected=false)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
      cartData.isSelected =true
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
      console.log("crf.....",crf)
      appDispatch({type:'CRF_EDIT',payload:crf})
     // const { crf } = appState;
      //  let crf_selected=appState.crf.map((m)=>{
      //    if(m.id==props.id){
      //      m["isSelected"]=true
      //    }else{
      //      m["isSelected"]=false
      //    }
      //    return {
      //    ...m}
        
      //  })
    
      // console.log("crf_selected",crf_selected)
      // if(crf_selected!=undefined){
      //  appDispatch({type:'CRF_MENU',crf_selected})
      // }
       
      let visitNames = appState.assessmentSchedule.filter(assessment => assessment.assessment_id === props.id && assessment.is_checked === true)
      .map(visit=>
        { 
          let existingVisit = appState.visits.find(v => v.id === visit.visit_id);
          if(existingVisit) return {name:existingVisit.folderName,id:existingVisit.id}
        })
      handleCRFVisits([...visitNames])
      if(descData.filter(obj => obj.isChecked === true).length){
            handleDescription(descData.filter(obj => obj.isChecked === true))
            setnodescription(false)
          }else{
            setnodescription(true)
            handleDescription([])
      }
      let ssArray=[]
      let srArray=[]
      
      /**
       * Retrive selected screens from crf-cart api
       */
      if(useeffectflag){


              getCRFSelectedScreens(appState.studyCode,props.id).then((response)=>{
        if(response.data.status==="SUCCESS"){
        console.log("resposne for Ss ",response.data.result.cart_items)
        if(response.data.result.cart_items.length===undefined){ 
            ssArray  =[response.data.result.cart_items]
            let ssArrayValidation=ssArray.filter(ss=>
                props.id===ss.assessment_id
            )
            .map( ss => {
              ss["isOpen"] = false;
              return ss;
            } )        
       setSelectStudiesArray([ssArrayValidation])
      //setSelectStudiesArray([response.data.result.cart_items])
        }else{   
           ssArray  =[...response.data.result.cart_items] 
           let ssArrayValidation=ssArray.filter(ss=>
                props.id===ss.assessment_id
            )
            .map( ss => {
              ss["isOpen"] = false;
              return ss;
            } )    
       setSelectStudiesArray([...ssArrayValidation])  
     // setSelectStudiesArray([...response.data.result.cart_items])
      appDispatch({type:'CART_CRF',payload:response.data.result.cart_items})
        }
        }
        else{
          setSelectStudiesArray([])
        }
      getCRFDetails(appState.studyCode,data.labels,[],"",1)
      .then(res=> {
        console.log("data...",res)
          if(res.data.status=="FAILURE"){
            settotalresult(0)
            handleTotalPages(0)
            setConstSRCurrentArray([])
            setSRCurrentArray([])
 setDisplaymsg(messages.crfMessage)
            }else{
 if(res.data.results.length===0){
          settotalresult(0)
            handleTotalPages(0)
       setDisplaymsg(messages.crfMessage)
       setuniqueoids([])
          setConstSRCurrentArray([])
            setSRCurrentArray([])
        }else{
          setuniqueoids(['',...res.data.unique_formoid])
        setConstSRCurrentArray([...res.data.results])
        setSRCurrentArray([...res.data.results])
        settotalresult(res.data.total_count)
          srArray=[...res.data.results]
             var onlyInA =  srArray.filter((sr)=>{
               if(ssArray && ssArray.length && ssArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
        //   var onlyInA = srArray.filter(comparer(ssArray))
        //  .map( ss => {
        //    ss["isOpen"] = false;
        //    return ss;
        //  } );
         setSRCurrentArray([...onlyInA])
        handleTotalPages(res.data.total_results)
        }   
      
            }
       
      })
      .catch(err => console.log(err)) 
      })

      }




      handleSearchFilter({genericFilter:'',specificFilter:'',searchText:''})
      setFilteredArray([])
      handleSearchError("")

       
      // var onlyInA = srArray.filter(comparer(ssArray));
      // console.log("onlyInA",onlyInA)
    }
   // console.log("..",ssArray,srArray)
    return () => {
      
    }
  }, [props.id])
const closemsg=()=>{
  console.log("closemsg")
}
   function comparer(otherArray){
                  return function(current){
                      return otherArray.filter(function(other){
                           return other.form_identifier === current.form_identifier && other.assessment_id ===props.id
                  }).length == 0;
                  }
        }
  const [openCustomModal, toggleCustomModal] = useState(false);

  const closeCustomModal = () => {
    toggleCustomModal(false);
  };

//   const [openCRFModal, toggleCRFModal] = useState(false);

//   const closeCRFModal = () => {
//     toggleCRFModal(false);
//   };

const crfData = () => {
    setIsClose();
    setNewWidth(false);
    let flagNew = 0;
    setFlag(flagNew);
};
const crfData1 = () => {
 setIsOpen()
  setNewWidth(true);
  let flagNew = 1;
  setFlag(flagNew);
};
const colortoggle=(form_identifier)=>{
  console.log("colortoggle",form_identifier)
  let ss = selectStudiesArray.map((m)=>{
   if(m.form_identifier===form_identifier){
     console.log("m.isopen",m)
     m.isOpen=false
   }
   return m
 });
 if(form_identifier===undefined){

 }else{
let sr = SRCurrentArray.map((m)=>{
   if(m.form_identifier===form_identifier){
     console.log("m.isopen",m)
     m.isOpen=false
   }
   return m
 });
 console.log("sr",sr)
 setSRCurrentArray([...sr])
 }
   
   

  // setIsClose();
   //setIsOpen()
}
const setIsClose =() => {
  if(!childRef.current.isSelected) {
    let ss = SRCurrentArray;
    ss[childRef.current.index]["isOpen"] = false;
    setSRCurrentArray([...ss])
  } else {
    let ss = selectStudiesArray;
    ss[childRef.current.index]["isOpen"] = false;
    setSelectStudiesArray([...ss])
  }
}
const setIsOpen =() => {
  if(!childRef.current.isSelected) {
    let ss = SRCurrentArray;
    ss[childRef.current.index]["isOpen"] = true;
    setSRCurrentArray([...ss])
  } else {
    let ss = selectStudiesArray;
    ss[childRef.current.index]["isOpen"] = true;
    setSelectStudiesArray([...ss])
  }
}
  formOIDFilter.current = uniqueoids && uniqueoids.length >0 && uniqueoids
  .map((item,i)=>({key:item,text:item,value:item,type:'specific'})).sort(function(a, b) {
  return sortoids(a.text, b.text);
})
function sortoids(a, b) {
  a = a.toLowerCase();
  b = b.toLowerCase();
  return (a < b) ? -1 : (a > b) ? 1 : 0;
}

console.log("formOIDFilter",formOIDFilter)

  let studyTypeData = [];
  studyTypeData.push({key:'',text:'',value:'',type:'generic'})
  studyTypeData.push({key:'all',text:'All',value:'All',type:'generic'})
  studyTypeData.push({key:'global',text:'Global',value:'Global',type:'generic'})
  studyTypeData.push({key:'study_specific',text:'Study CRFs',value:'study_specific',type:'generic'})
  studyTypeData.push({key:'study_indication',text:appState && appState.studyIndication,value:appState && appState.studyIndication,type:'generic'})
  //for study recomm

  const handleAddCF=(value)=>{
    if(value){
      //    let closepopup=document.getElementsByClassName("closepopup")
      // if(closepopup.length){
      //   closepopup[0].click()
      // }
      var selectedCrf={
        //...value,
        "DraftFormName":value["DraftFormName"].trim(),
        "OID":typeof value["OID"]==="object"?"":value["OID"].trim(),
        "study_code": appState.studyCode,
        "doc_types": "cart_items",
         "cart_type":"CRF",
         "DraftName":"Custom",
         "cart_source":"custom",
        "parent_study_code":"",
        "protocolversion":appState.protocolversion,
        "cart_label_id":appState.cart_label_id,
        "cart_label_name":appState.label_name,
        "assessment_id": props.id,
        "form_identifier":value["DraftFormName"].trim()+value["OID"],
         "sourceDraftFormName":value["DraftFormName"].trim(),
         "HelpText":"",
        "form_preview_data": {
          EntryRestrictions:value["Entry Restrictions"],
          ViewRestrictions:value["View Restrictions"],
          CoderConfiguration:''
        },
        "form_dynamics": [],
        "global_comment_count":0,
        "cumulative_comment_count":0       
      }
      const { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
      cartData["crf_cart_count"] =cartData.crf_cart_count+1
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
       appDispatch({type:'CRF_EDIT',payload:crf})
       addCRFRecommendations(selectedCrf).then((resposne)=>{
         //console.log('res',resposne.data.id)
         if(resposne.data.status === 'SUCCESS' &&  resposne.data.status_code === "200") {
         selectedCrf["id"]=resposne.data.id
         selectedCrf["created_by"]=resposne.data.created_by
         selectedCrf["created_on"]=resposne.data.created_on
         selectedCrf["_etag"]=resposne.data.etag[0]['_etag']
         var ecscountobject={
         DraftFormName: selectedCrf["DraftFormName"],
         FormOID: selectedCrf["OID"],
         Form_study_code: selectedCrf["study_code"],
         assessment_id: props.id,
         cart_item_id: resposne.data.id,
         cart_source: "custom",
         ecs_cart_count: 0,
         ecs_cmt_count: 0
       }
       let newecscountarray=[...appState.ecscountdata,ecscountobject]
       appDispatch({ type: "ECS_Count_data", payload: newecscountarray })
        let newArray = [...selectStudiesArray];
        // console.log("value",value)
   
         let cartCRFStore=[...newArray,selectedCrf]
         appDispatch({type:'CART_CRF',payload:cartCRFStore})
         //console.log("newArray",selectedCrf)
         setSelectStudiesArray([...newArray, selectedCrf]);
         toggleCustomModal(false);
         appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.customCrfAdd, type : "success", class: 'successType', time: new Date()}})
         }
         else if(resposne.data.status  === 'FAILURE' && typeof resposne.data.status_code !== 'undefined' && resposne.data.status_code === "201"){
           SetDuplicateOIDSS(true)
         }
         else if(typeof resposne.data.status_code !== 'undefined' && resposne.data.status_code === "202"){
         setDuplicatedraftname(true)
         //setEditselecteditem(value)
        }else {
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Custom CRF'), type : "error", time: new Date()}})

         }
        // let selectedStudyCodes = [...newArray, value].map(ss =>{ return ss.study_code})
 })
    }
  }

const handleAddCustomCRF=(customcrf)=>{
  console.log("custom crf in recomm",customcrf)
         let newArray = [...selectStudiesArray];
         let cartCRFStore=[...newArray,customcrf]
         appDispatch({type:'CART_CRF',payload:cartCRFStore})
         setSelectStudiesArray([...newArray, customcrf]);
         toggleCustomModal(false);
}

const crfdraftformnameedit=(selectedrecommendation,cartid)=>{
      let ssdetails=selectStudiesArray
      let  edititemidindex=selectStudiesArray.findIndex( crf => crf.id === cartid)
      let edititem = selectStudiesArray && selectStudiesArray.length >0 && selectStudiesArray.find( crf => crf.id === cartid)
      edititem["DraftFormName"] = selectedrecommendation["DraftFormName"].trim()
      ssdetails[edititemidindex] = edititem
      setSelectStudiesArray([...ssdetails])
}
const cfedit=(customevalues,cartid) =>{
      let ssdetails=selectStudiesArray
      let  edititemidindex=selectStudiesArray.findIndex( crf => crf.id === cartid)
      let edititem = selectStudiesArray && selectStudiesArray.length >0 && selectStudiesArray.find( crf => crf.id === cartid)
      edititem["DraftFormName"] = customevalues["DraftFormName"].trim()
      edititem["OID"] = customevalues["OID"].trim()
      edititem.form_preview_data["EntryRestrictions"] = customevalues["Entry Restrictions"]
      edititem.form_preview_data["ViewRestrictions"] = customevalues["View Restrictions"]
      edititem["_etag"] = customevalues["_etag"];
      ssdetails["edititemidindex"] = edititem
      setSelectStudiesArray([...ssdetails])      
}
  const handleAdd = (value, index) => {
    if (value !== "") {
      // if(filteredArray.length){
      // let tempArray = filteredArray.filter((item,id) => id !== index);

      // console.log("temparray",tempArray)
      // setFilteredArray(tempArray); 
      // }
      // else{
      //  let tempArray = SRCurrentArray.filter((item,id) => id !== index);
      // setSRCurrentArray(tempArray); 
      // }
      if(appState.ecscountdata == undefined){ appState.ecscountdata = [] }
      let oidarray=appState.ecscountdata.map((SS)=>{
       return SS.FormOID.toLowerCase()
      })
      let draftFormName=appState.ecscountdata.map((SS)=>{
       return SS.DraftFormName.toLowerCase()
      })
      //  let oidarray=selectStudiesArray.map((SS)=>{
      //  return SS.OID.toLowerCase()
      // })
      // let draftFormName=selectStudiesArray.map((SS)=>{
      //  return SS.DraftFormName
      // })
      let include=oidarray.includes(value.OID.toLowerCase())
      let draftnameInclude=draftFormName.includes(value.DraftFormName.toLowerCase())
      if(include===false){
      //let tempArray = SRCurrentArray.filter((item,id) => id !== index);
     if(draftnameInclude===false){
      let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
      if(value.hasOwnProperty("isOpen")) delete value["isOpen"]
      var selectedCrf={
        ...value,
       "study_code": appState.studyCode,
       "doc_types": "cart_items",
       "cart_type":"CRF",
       "cart_source":"manual",
       "protocolversion":appState.protocolversion,
       "cart_label_id":appState.cart_label_id,
       "cart_label_name":appState.label_name,
       "parent_study_code":value.study_code,
       "assessment_id": props.id,
       "form_preview_data": [],
       "form_dynamics": [], 
       "global_comment_count":0,
       "cumulative_comment_count":0    
       // "comments": []          
      }
      if(!value.hasOwnProperty("sourceDraftFormName")) selectedCrf["sourceDraftFormName"] = selectedCrf["DraftFormName"]
       getCRFPreviewDetails(value.study_code,value.OID).then((res)=>{
       selectedCrf.form_preview_data=res.data.results  
       addCRFRecommendations(selectedCrf).then((response)=>{
       if(response.data.status  === 'SUCCESS' && response.data.status_code==="200" ) {
         if (response.data.cart_object.data !== "undefined") {
          selectedCrf = response.data.cart_object.data;
           selectedCrf["id"] = response.data.id;
           selectedCrf["created_by"] = response.data.created_by;
           selectedCrf["created_on"] = response.data.created_on;
           selectedCrf['_etag'] = response.data.etag[0]["_etag"];
           selectedCrf["id"] = response.data.id;
           selectedCrf["created_by"] = response.data.created_by;
           selectedCrf["created_on"] = response.data.created_on;
         }
         if(selectedCrf["sourceDraftFormName"]!==selectedCrf["DraftFormName"]){
          var commentadd={
            cart_item_id: selectedCrf["id"],
            comment_description:"FormName has been changed from "+selectedCrf["sourceDraftFormName"] +" to "+selectedCrf["DraftFormName"] ,
            comment_type: "CRF",
            //display_date: today+", "+hours+":"+minutes+" "+AmorPm,
            user_role:appState.user_role,
            doc_types: "comments",
            fieldOID: 'Comments' ,
            is_task: true,
            label_name:appState.label_name,
            cart_label_id:appState.cart_label_id,
            study_code: appState.studyCode,
            user_id: appState.userdetails.displayName,
           }
           addCRFRecommendations(commentadd).then((res)=>{
             if(res.data.status === 'SUCCESS') {
                
             }else{

             }
           })
         }
       
       var ecscountobject={
         DraftFormName: selectedCrf["DraftFormName"],
         FormOID: selectedCrf["OID"],
         Form_study_code: selectedCrf["study_code"],
         assessment_id: props.id,
         cart_item_id: response.data.id,
         cart_source: "default",
         ecs_cart_count: 0,
         ecs_cmt_count: 0
       }
       let newecscountarray=[...appState.ecscountdata,ecscountobject]
       appDispatch({ type: "ECS_Count_data", payload: newecscountarray })
       const { crf } = appState;
       let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
       let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
       cartData["crf_cart_count"] =cartData.crf_cart_count+1
       cartData["cmt_count"] = selectedCrf["sourceDraftFormName"]!==selectedCrf["DraftFormName"] ?  cartData["cmt_count"]+1: cartData["cmt_count"]
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
       }
       appDispatch({type:'CRF_EDIT',payload:crf})
       if(selectedCrf["sourceDraftFormName"]!==selectedCrf["DraftFormName"]){
          selectedCrf["cumulative_comment_count"]=1
       }
       let newArray = [...selectStudiesArray];
       let cartCRFStore=[...newArray,selectedCrf]
       appDispatch({type:'CART_CRF',payload:cartCRFStore})
       setSelectStudiesArray([...newArray,selectedCrf]);
       let tempArray = SRCurrentArray.map((item)=>{
       if(item.form_identifier===value.form_identifier){
          item["isAdded"] = true
          item["DraftFormName"]=typeof selectedCrf["sourceDraftFormName"] !=='undefined'?selectedCrf["sourceDraftFormName"]:selectedCrf["DraftFormName"]
        }
        return item
       })
      setSRCurrentArray(tempArray); 
      setDuplicatedraftname(false)
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.formOIDAddCart.replace('FormOID',selectedCrf['OID']), type : "success", time: new Date()}})
      }
      else if(response.data.status  === 'FAILURE' && typeof response.data.status_code !== 'undefined' && response.data.status_code === "201"){
       SetDuplicateOIDSS(true)
      }
      else if(response.data.status  === 'FAILURE' && typeof response.data.status_code !== 'undefined' && response.data.status_code === "202"){
         setDuplicatedraftname(true)
         setEditselecteditem(value)
      }
      else if(response.data.status  === 'FAILURE' && typeof response.data.status_code !== 'undefined' && response.data.status_code === "203"){
         SetDuplicateOIDSS(true)
      }
      else {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkAddFailed.replace('CheckName',selectedCrf['OID']), type : "error", time: new Date()}})
      }
      })
      }) 
     }
      else{
         setDuplicatedraftname(true)
         setEditselecteditem(value)
      }
      }else{
       SetDuplicateOIDSS(true)
      }
    }
  };
  
  //for selected studies
  const handleRemove = (value, index) => {

     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
   
    if(value.hasOwnProperty("isOpen")) delete value["isOpen"]
    //let arrayOne = selectStudiesArray.filter((item,id) => id !== index);
    let arrayOne = selectStudiesArray;
    let poppedData = selectStudiesArray.find((i,id) => id === index);
    let selectedStudyCodes = arrayOne.map(ss =>{ return ss.study_code})
     if(filteredArray.length){
       let data=filteredArray
      //let tempArray = filteredArray.filter((item,id) => id !== index);
      setFilteredArray([...data,poppedData]); 
      }

    appDispatch({type:'CART_CRF',payload:arrayOne})
    setSelectStudiesArray([...arrayOne]);
    
    constSRCurrentArray.map(constSRCurrentobj=>{
      if(constSRCurrentobj.form_identifier==poppedData.form_identifier && props.id==poppedData.assessment_id){
        //setSRCurrentArray([...data,poppedData])
      }
    })
  
    //setSRCurrentArray([...data,poppedData])
        var selectedCrf={
    "study_code": appState.studyCode,
    "doc_type": "cart_items",
    "parent_study_code":[...selectedStudyCodes],
    "crf_id": props.id,
    "fields": [],
    "form_dynamics": [],    
    "comments": []          
}
   


deleteCRFSelectedScreens(appState.studyCode,value.id)
.then(res => {
  if(res.data.status === "FAILURE"){
    appDispatch({type:"SHOWCRFDELETEMODAL",payload:{status:true,message:res.data.message}})
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkFailed.replace('Check',value['OID']), type : "error", time: new Date()}})
  } else{
    let arrayOne = selectStudiesArray.filter((item,id) => id !== index);
    setSelectStudiesArray([...arrayOne]);
    if(appState.ecscountdata == undefined){
      appState.ecscountdata = []
    }
    let ecscountobjectArray=appState.ecscountdata.filter((item)=>item.cart_item_id !== value.id)
    appDispatch({ type: "ECS_Count_data", payload: ecscountobjectArray })
    let data=[]
     data = SRCurrentArray && SRCurrentArray.length && SRCurrentArray.map((sr)=>{
      if(sr.form_identifier===value.form_identifier){
        sr["isAdded"] = false
      }
      return sr
    });
    if(data && data.length>0){
   setSRCurrentArray([...data])
    }else{
   setSRCurrentArray([])
    }
    
       const { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
      cartData["crf_cart_count"] =cartData.crf_cart_count-1
      cartData["cmt_count"] = cartData["cmt_count"]-(value["cumulative_comment_count"]+value["global_comment_count"])
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
       appDispatch({type:'CRF_EDIT',payload:crf})
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.formOIDRemoveCart.replace('FormOID',value['OID']), type : "success", class: 'successType', time: new Date()}})

  }
})
// addCRFRecommendations(selectedCrf)

    // if (filteredArray.length === 0) {
    //   let arrayTwo = [...SRCurrentArray];
    //   arrayTwo.splice(0, 0, value);
    //   setSRCurrentArray([...arrayTwo]);
    // } else {
    //   let arrayThree = [...filteredArray];
    //   arrayThree.splice(0, 0, value);
    //   setSRCurrentArray([...arrayThree]);
    // }
  };
  const renderHtml = (html) => {
    if (html === undefined || html === "") return;
    return html.replace(/<[^>]*>/g, "");
  };
  const idtitle=(id,title)=>{
    return '<h2 style="font-family: Segoe UI Semibold; font-weight:bold;">'+id+'-'+renderHtml(title)+'</h2>'
   // return '<h2 style="padding-right:5px;line-height: 37px;">'+id +'</h2>'+'<span>'+title+'</span>'
  }
  const closeduplicatedraftnamemodal = () => {
    setDuplicatedraftname(false)
  }
  const addcartitemwithdraftname = (selectedrecommendation,updateddraftformname) =>{
  selectedrecommendation["sourceDraftFormName"] = selectedrecommendation["DraftFormName"]
  selectedrecommendation["DraftFormName"] = updateddraftformname.trim()
  handleAdd(selectedrecommendation)
  }
  //for pagination
  useEffect((e, pageInfo) => {
        //appDispatch({type:'LOADING',payload:true})
        setuseeffectflag(true)
         let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
        getStudyDetails(props.studyCode)
        .then((res)=> {
            appDispatch({type:'LOADING',payload:false})
            appDispatch({type:'LOAD_CRF',payload:res.data.result})
            appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details})
        if(props.role===Roles.RoleOptions[0].value && typeof res.data.result !== 'undefined' && typeof res.data.result.visit_details !== 'undefined' && typeof res.data.result.study_details !== 'undefined' &&  res.data.result.study_details.length>0 && !getIsstudydetailsVisitsValid(res.data.result.visit_details,res.data.result.study_details[0]) ){
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
          window.open('#/dashboard/'+props.studyCode,'_self');
          }
             if(appState.cart_label_id.length==0){
                 fetchCartLabel(props.studyCode).then((res)=>{
               let cartlabelid=res.data.cart_count_details.filter((cd)=>{
                 return cd.label_status=="Shopping"
                })
                 appDispatch({type:'CART_LABEL',payload:res.data.cart_count_details})
              if(cartlabelid.length){

              appDispatch({type:'LABEL_ID',payload:cartlabelid[0].label_id})
              appDispatch({type:'LABEL_NAME',payload:cartlabelid[0].label_name})
              }else{
              appDispatch({type:'LABEL_ID',payload:''}) 
              appDispatch({type:'LABEL_NAME',payload:''})
             }  
                })
             }
          
            //paginate(e, pageInfo);
            // let counts = res.data.result.cart_count_details.find(cc => cc.id === props.id);
            // if(counts){
            //   handleCountObj({cartCount:counts.crf_cart_count,cmntCount:counts.cmt_count})
            // } else {
            //   handleCountObj({cartCount:0,cmntCount:0})
            // }
            let crfdata = res.data.result.assessment_details.filter((assessment) => assessment.assessment_type === "CRF")
            let data = res.data.result.assessment_details.find((assessment) => assessment.id === props.id);
            console.log("data",data)
            handleCRF(data);
            //debugger
            if(data.labels){
                        handleCRFLabels([...data.labels])

            }else{
            
              data["labels"]=[]
              handleCRFLabels([])
            }
            if(data.labels && data.labels.length===0){
            setshowlabelmsg(true)
            }else{
          setshowlabelmsg(false)
        }
            let descData = res.data.result.assessment_description[0].mapProtocolData.map(desc => {
            let obj = crfdata.find((assessment) => assessment.id === props.id)
            .map_protocol_sections.find(section => section.id === desc.id && section.ischecked === true);
            return {
              crfTitle: obj !== undefined ? idtitle(desc.id,desc.title): '',
              crfDesc : obj !== undefined ? desc.description : '',
              isChecked: obj !== undefined ? true:false
            }
          });
            let crf  = res.data.result.assessment_details;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
      appState.crf.map((m,index)=>crf[index].isSelected=false)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
      cartData.isSelected =true
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
      console.log("crf.....",crf)
      //appDispatch({type:'CRF_EDIT',payload:crf})
          //   let  crf  = res.data.result.assessment_details;
          //   let cart_count_index=appState.crf.findIndex(crf=>crf.id==props.id)
          //   appState.crf.map((m,index)=>crf[index].isSelected=false)
          //   let cartData = crf && crf.length >0 && crf.find( crf => crf.id === props.id)
          //   cartData.isSelected =true
          //   if(cart_count_index !== -1) {
          //     crf[cart_count_index] = cartData
          //   }
     
          //  appDispatch({type:'CRF_EDIT',payload:crf})
          let visitNames = res.data.result.assessment_schedule.filter(assessment => assessment.assessment_id === props.id && assessment.is_checked === true)
          .map(visit=>
            { 
              let existingVisit = res.data.result.visit_details.find(v => v.id === visit.visit_id);
              if(existingVisit) return {name:existingVisit.folderName,id:existingVisit.id}
            })
          handleCRFVisits([...visitNames])
          if(descData.filter(obj => obj.isChecked === true).length){
            handleDescription(descData.filter(obj => obj.isChecked === true))
            setnodescription(false)
          }else{
             handleDescription([])
            setnodescription(true)
          }
          
           let ssArray=[]
           let srArray=[]
      
      /**
       * Retrive selected screens from crf-cart api
       */
      console.log("appstae",res.data.result.study_details.study_code)
      getCRFSelectedScreens(res.data.result.study_details[0].study_code,props.id).then((response)=>{
        console.log("get crfss")
        if(response.data.status==="SUCCESS"){
        console.log("resposne for Ss ",response.data.result.cart_items)
        if(response.data.result.cart_items.length===undefined){
          ssArray  =[response.data.result.cart_items] 
          let ssArrayValidation=ssArray.filter(ss=>props.id===ss.assessment_id)
          .map( ss => {
            ss["isOpen"] = false;
            return ss;
          } )        
       setSelectStudiesArray([ssArrayValidation])    
     // setSelectStudiesArray([response.data.result.cart_items])
        }else{   
           ssArray  =[...response.data.result.cart_items]  
           let ssArrayValidation=ssArray.filter(ss=>
                props.id===ss.assessment_id
            )
            .map( ss => {
              ss["isOpen"] = false;
              return ss;
            } )
       setSelectStudiesArray([...ssArrayValidation]) 
     //setSelectStudiesArray([...response.data.result.cart_items])
      appDispatch({type:'CART_CRF',payload:response.data.result.cart_items})
        }
        }
        else{
           setSelectStudiesArray([]) 
        } 
               getCRFDetails(res.data.result.study_details[0].study_code,data.labels,[],"",1)
          .then(res=> {
            if(res.data.status=="FAILURE"){
              settotalresult(0)
            handleTotalPages(0)
              setConstSRCurrentArray([])
            setSRCurrentArray([])
            setDisplaymsg(messages.crfMessage)
            }else{
      if(res.data.results.length===0){
        settotalresult(0)
            handleTotalPages(0)
       setDisplaymsg(messages.crfMessage)
         setuniqueoids([])
          setConstSRCurrentArray([])
            setSRCurrentArray([])
        }
        else{
            setuniqueoids(['',...res.data.unique_formoid])
          setConstSRCurrentArray([...res.data.results])
            setSRCurrentArray([...res.data.results])
             srArray=[...res.data.results]
             var onlyInA =  srArray.filter((sr)=>{
               if(ssArray && ssArray.length && ssArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
        settotalresult(res.data.total_count)
        setSRCurrentArray([...onlyInA])
            handleTotalPages(res.data.total_results)
        }
       
            }

        const _data = {
            "data": {
            "study_code": props.studyCode,
            "doc_types": ["cart_items"],
           "cart_type": ["ecs"]
          }
        }
        getcommentAndCartCount(_data).then(response=>{
            if(response.data.status==="SUCCESS"){
              appDispatch({ type: "ECS_Count_data", payload: response.data.result })
            }else{

            }
        })
      
      
           // appDispatch({type:'LOADING',payload:false})
            //paginate();
          }).then(()=>{
            // getVersionUpdates(props.studyCode).then(res=>{
            //   if(res.data.status==="SUCCESS" && res.data.updates && res.data.updates.length>0){
            //     let updatearray=[]
            //     res.data.updates.map((updateobj,index)=>{
            //      if(updateobj["CRF"].length>0 && updateobj.message === "A new ALS version is available."){
            //        updateobj["CRF"].map((obj,index)=>{
            //          updatearray.push(updateobj["source_study"]+'_'+obj["FormOID"])
            //        })
            //      }
            //     })
            //     setupdatedrecommendation(updatearray)
            //   }
            // })
          })
          .catch(err => console.log(err)) 
      })
         // appDispatch({type:'LOADING',payload:true})
   
          handleSearchFilter({genericFilter:'',specificFilter:'',searchText:''})
          setFilteredArray([])
         // handleSearchError("")
        }).catch(err=>{console.log(err);
         // appDispatch({type:'LOADING',payload:false})
        })
  }, []);
  const paginate = (e, pageInfo) => {
    console.log("pageInfo",pageInfo)
       let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
    // let pageination =[]
    if (pageInfo) {
      const activePg = pageInfo.activePage;
      if (activePg !== currentPage.current ) {
        currentPage.current = activePg;
      }
    }
    let genericFilter =  {}
    let specificFilter =  {}
    let filterArray = []
    if(filter.specificFilter !== "") {
      specificFilter["filter_name"]="specific"
      specificFilter["filter_property"]= "OID"
      specificFilter["filter_value"] = filter.specificFilter;
      filterArray.push({...specificFilter})
    }
    if(filter.genericFilter !== "") {
        genericFilter["filter_name"]="generic"
        genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
        genericFilter["filter_value"]= filter.genericFilter ;
        filterArray.push({...genericFilter})
    }
    //appDispatch({type:'LOADING',payload:true})
    let serachtext=filter.searchText.length>=2?filter.searchText:''
    getCRFDetails(appState.studyCode,crfLabels,filterArray,serachtext,currentPage.current)
      .then(res=> {
        if(res.data.status === "SUCCESS"){
          if(res.data.results.length >0 && filterArray.length === 0 && filter.searchText === "") {
            setConstSRCurrentArray([...res.data.results])
            let responseArray=[...res.data.results]
           // var onlyInA = responseArray.filter(comparer(selectStudiesArray));
           var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
           // setSRCurrentArray([...res.data.results])
            handleTotalPages(res.data.total_results)
            settotalresult(res.data.total_count)
            setuniqueoids(['',...res.data.unique_formoid])
            handleSearchError("")
            var elmnt = document.getElementById("crfRecomm");
            elmnt.scrollIntoView();
          } else {
            if(res.data.results.length >0){
         // setFilteredArray([...res.data.results])
            setConstSRCurrentArray([...res.data.results])
            let responseArray=[...res.data.results]
            //var onlyInA = responseArray.filter(comparer(selectStudiesArray));
             var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
          handleTotalPages(res.data.total_results)
          settotalresult(res.data.total_count)
          setuniqueoids(['',...res.data.unique_formoid])
          handleSearchError("")
          
          } else {
            setFilteredArray([])
            setDisplaymsg((res.data.message))
            handleSearchError(res.data.message)
            handleTotalPages(currentPage.current)
          }
        }
        //appDispatch({type:'LOADING',payload:false})
        //paginate();
      }})
      .catch(err => console.log(err))
    // pageination = JSON.parse(JSON.stringify(SRCurrentArray));
    // const indexOfLastAssessment = (currentPage.current) * dataPerPage;
    // const indexOfFirstAssessment  = indexOfLastAssessment - dataPerPage;
    // const slicedData = pageination.slice(indexOfFirstAssessment,indexOfLastAssessment);
    // console.log(slicedData)
    // handlePaginationData(slicedData)
    // console.log("!filteredArray.length ", filteredArray.length);
    // if (filteredArray.length === 0) {
    //   slicedData = [...Post];
    // } else {
    //   slicedData = [...filteredArray];
    // }
    // // slicedData = [...Post];
    // currentPost = slicedData.slice(indexOfFirstPost, indexOfLastPost);
    // setSRCurrentArray(currentPost);
  };
  //filter and search
  const handleFilter = (e, result) => {
    let genericFilter =  {}
    let specificFilter =  {}
    let reqSOption = {};
    let reqGOption = {};
    let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
    if (result["data-filter"] === "generic-filter") {
      reqGOption = result.options.find(option=>option.value === result.value)
      handleGenericFilterRequest({...reqGOption})
      handleSearchFilter({...filter,genericFilter:result.value})
      if(reqGOption) {
      genericFilter["filter_name"]="generic"
      genericFilter["filter_property"]=reqGOption.key;
      genericFilter["filter_value"]= reqGOption.value;
      }
    }
    if (result["data-filter"] === "specific-filter") {
      reqSOption = result.options.find(option=>option.value === result.value)
      handleSpecificFilterRequest({...reqSOption})
      handleSearchFilter({...filter,specificFilter:result.value})
      if(reqSOption) {
        specificFilter["filter_name"]="specific"
        specificFilter["filter_property"]= "OID"
        specificFilter["filter_value"] = reqSOption.value;
      }
    }
    
    let filterArray = []
    if(result["data-filter"] === "specific-filter" && result.value === "" ) {
      if(specificFilter["filter_value"] === undefined )
      {
        specificFilter["filter_name"]="specific"
        specificFilter["filter_property"]= "OID"
        specificFilter["filter_value"] =  result.value ;
      }
    } else if( result["data-filter"] === "specific-filter" && filter.specificFilter !== "" && result.value === filter.specificFilter) {
      specificFilter["filter_name"]="specific"
      specificFilter["filter_property"]= "OID"
      specificFilter["filter_value"] =  filter.specificFilter ;
    } else if(filter.specificFilter !== "" &&(specificFilter["filter_value"] === "" || specificFilter["filter_value"] === undefined)) {
      specificFilter["filter_name"]="specific"
      specificFilter["filter_property"]= "OID"
      specificFilter["filter_value"] =  filter.specificFilter ;
    }
    if(result["data-filter"] === "generic-filter" && result.value === "") {
      if(genericFilter["filter_value"] === undefined)
      {
        genericFilter["filter_name"]="generic"
        genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
        genericFilter["filter_value"]= result.value ;
      }
    } else if(result["data-filter"] === "generic-filter" && filter.genericFilter !== "" && result.value === filter.genericFilter ) {
      genericFilter["filter_name"]="generic"
      genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
      genericFilter["filter_value"] =  filter.genericFilter ;
    } else if(filter.genericFilter !== "" &&(genericFilter["filter_value"] === "" || genericFilter["filter_value"] === undefined)) {
      genericFilter["filter_name"]="generic"
      genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
      genericFilter["filter_value"] =  filter.genericFilter ;
    }
    if(specificFilter["filter_value"] !== "" && specificFilter["filter_value"] !== undefined) {
      filterArray.push({...specificFilter})
    }
    if( genericFilter["filter_value"] !== "" && genericFilter["filter_value"] !== undefined) {
      filterArray.push({...genericFilter})
    }
    console.log("serach strings",filter)
    //appDispatch({type:'LOADING',payload:true})
    let serachtext=filter.searchText.length>=2?filter.searchText:''
    
    getCRFDetails(appState.studyCode,crfLabels,filterArray,serachtext,1)
    .then(res=> {
      if(res.data.status === "SUCCESS"){
        currentPage.current = 1;
        if(res.data.results.length >0 && filterArray.length === 0 && filter.searchText === "")
        { 
          console.log("filter...")
          let responseArray=[...res.data.results]
         // var onlyInA = responseArray.filter(comparer(selectStudiesArray));
          var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
           settotalresult(res.data.total_count)
          setSRCurrentArray([...onlyInA])
         // setSRCurrentArray([...res.data.results])
          handleTotalPages(res.data.total_results)
          settotalresult(res.data.total_count)
          setuniqueoids(['',...res.data.unique_formoid])
          handleSearchError("")
        } else {
        if(res.data.results.length >0){
          console.log("filter2....")
          let filteredArray=[...res.data.results]
          console.log("filtered array",res.data.results)
          settotalresult(res.data.total_count)
         // var onlyInA = filteredArray.filter(comparer(selectStudiesArray));
          var onlyInA =  filteredArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })

      //     onlyInA=onlyInA.map(onlyIn=>{
      //       onlyIn["form_identifier"]=onlyIn.study_code+'_'+onlyIn.OID
           
      //     })
      // console.log("onlyInA.....",onlyInA)
         // setFilteredArray([...res.data.results])
        // setFilteredArray([...onlyInA])
         setSRCurrentArray([...onlyInA])
          handleTotalPages(res.data.total_results)
          settotalresult(res.data.total_count)
         setuniqueoids(['',...res.data.unique_formoid])
          handleSearchError("")
        }
        else {
          setSRCurrentArray([])
          setFilteredArray([])
          setDisplaymsg(res.data.message)
        handleSearchError(res.data.message)
        handleTotalPages(currentPage.current)
        }
      }
      if(result["data-filter"] === "specific-filter" && result.value === "" ) {
        handleSearchFilter({...filter,specificFilter:result.value})
        handleSGCloseonChange(true)
      }if(result["data-filter"] === "generic-filter" && result.value === "" ) {
        handleSearchFilter({...filter,genericFilter:result.value})
        handleGCloseonChange(true)
      }
      
      } else {
        setSRCurrentArray([])
        setFilteredArray([])
        handleSearchError(res.data.message)
        handleTotalPages(currentPage.current)
      }
     // appDispatch({type:'LOADING',payload:false})
      //paginate();
    })
    .catch(err => console.log(err))
  };
  const handleSearchTextChange = (e,result) => {
    if (result["data-filter"] === "search") {
      // if(prevValue !== result.value) {
      //   handlePrevValue(filter.searchText)
        handleSearchFilter({...filter,searchText:result.value})
     // }
    }
  }
  const handleKeyDown = (e) => {
    if(e.keyCode === 13) {
      let genericFilter =  {}
    let specificFilter =  {}
    let filterArray = []
    if(filter.specificFilter !== "") {
      specificFilter["filter_name"]="specific"
      specificFilter["filter_property"]= "OID"
      specificFilter["filter_value"] = filter.specificFilter;
      filterArray.push({...specificFilter})
    }
    if(filter.genericFilter !== "") {
        genericFilter["filter_name"]="generic"
        genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
        genericFilter["filter_value"]= filter.genericFilter ;
        filterArray.push({...genericFilter})
    }
      handlePrevValue(filter.searchText )
      console.log(filterArray)
      //appDispatch({type:'LOADING',payload:true})
      //console.log("filter.searchText.length",filter.searchText && (filter.searchText.length>=2||filter.searchText.length==0))

      if(filter.searchText.length>=2||filter.searchText.length==0){
        getCRFDetails(appState.studyCode,crfLabels,filterArray,filter.searchText,1)
      .then(res=> {
        if(res.data.status === "SUCCESS"){
          currentPage.current = 1;
          if(res.data.results.length >0 && filterArray.length === 0 && filter.searchText === "") {
             let responseArray=[...res.data.results]
            //var onlyInA = responseArray.filter(comparer(selectStudiesArray));
             var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
             settotalresult(res.data.total_count)
            //setSRCurrentArray([...res.data.results])
            handleTotalPages(res.data.total_results)  
            settotalresult(res.data.total_count)
            setuniqueoids(['',...res.data.unique_formoid])
            handleSearchError("")
          } else {
            if(res.data.results.length >0) {
               let responseArray=[...res.data.results]
            //var onlyInA = responseArray.filter(comparer(selectStudiesArray));
             var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
              //setFilteredArray([...res.data.results])    
              settotalresult(res.data.total_count)
              setuniqueoids(['',...res.data.unique_formoid])
              handleTotalPages(res.data.total_results)
              handleSearchError("")
            }          
           else {
              setSRCurrentArray([])
            setFilteredArray([])
            handleSearchError(res.data.message)
            setDisplaymsg(res.data.message)
            handleTotalPages(currentPage.current)
          }
        }
        //appDispatch({type:'LOADING',payload:false})
        //paginate();
      }})
      .catch(err => console.log(err))
    }

      }
      
  }
  const handleIconClick = () => {
    let genericFilter =  {}
    let specificFilter =  {}
    let filterArray = []
    if(filter.specificFilter !== "") {
      specificFilter["filter_name"]="specific"
      specificFilter["filter_property"]= "OID"
      specificFilter["filter_value"] = filter.specificFilter;
      filterArray.push({...specificFilter})
    }
    if(filter.genericFilter !== "") {
        genericFilter["filter_name"]="generic"
        genericFilter["filter_property"]= (filter.genericFilter === 'all' || filter.genericFilter === 'global' ||filter.genericFilter === 'study_specific' )?filter.genericFilter:'study_indication';
        genericFilter["filter_value"]= filter.genericFilter ;
        filterArray.push({...genericFilter})
    }
      //appDispatch({type:'LOADING',payload:true})
      if(filter.searchText.length>=2 || filter.searchText.length==0){
     getCRFDetails(appState.studyCode,crfLabels,filterArray,filter.searchText,1)
      .then(res=> {
        if(res.data.status === "SUCCESS"){
          currentPage.current = 1;
          if(res.data.results.length >0 && filterArray.length === 0 && filter.searchText === "") {
             let responseArray=[...res.data.results]
           // var onlyInA = responseArray.filter(comparer(selectStudiesArray));
            var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
             settotalresult(res.data.total_count)
           // setSRCurrentArray([...res.data.results])  
           settotalresult(res.data.total_count)
           setuniqueoids(['',...res.data.unique_formoid])
            handleTotalPages(res.data.total_results)
            handleSearchError("")
          } else{
            if(res.data.results.length >0) {
              console.log('555555555')
               let responseArray=[...res.data.results]
            //var onlyInA = responseArray.filter(comparer(selectStudiesArray));
             var onlyInA =  responseArray.filter((sr)=>{
               if(selectStudiesArray && selectStudiesArray.length && selectStudiesArray.some(item => item.form_identifier === sr.form_identifier) ){
                sr["isAdded"] = true
               }else{
                 sr["isAdded"] = false
               }
               sr["isOpen"] = false;
               return sr
             })
            setSRCurrentArray([...onlyInA])
             // setFilteredArray([...res.data.results])
              handleTotalPages(res.data.total_results)
              settotalresult(res.data.total_count)
              setuniqueoids(['',...res.data.unique_formoid])
              handleSearchError("")
            }
            else {
               setSRCurrentArray([])
              setFilteredArray([])
              setDisplaymsg(res.data.message)
              handleSearchError(res.data.message)
              handleTotalPages(currentPage.current)
            }
          } 
        //appDispatch({type:'LOADING',payload:false})
        //paginate();
      }})
      .catch(err => console.log(err))
      }
      
  }
  const openPopUp = () => {
    setNewWidth(true);
  };

  const closeForm = () => {
    setClosePopup(!closePopup);
    setNewWidth(false);
  };
  const handleFilterAPI = (filterArray) => {
    appDispatch({type:'LOADING',payload:true})
      getCRFDetails(appState.studyCode,crfLabels,filterArray,filter.searchText)
      .then(res=> {
        if(res.data.status === "SUCCESS"){
        setFilteredArray([...res.data.results])
        } else {
          setSRCurrentArray([])
          setFilteredArray([])
          setDisplaymsg(res.data.message)
          handleSearchError(res.data.message)
        }
        appDispatch({type:'LOADING',payload:false})
        //paginate();
      })
      .catch(err => console.log(err))
  }
  const handleClear= (e,data)=>{
    console.log('Data',data)
  }
  const isAlsUpdted = (draftname,form_identifier)=>{
    let islasreturn = false
   let  ssArray =[...selectStudiesArray]
   if(ssArray && ssArray.length){
     let recommendation= ssArray.filter((ss)=>ss.form_identifier===form_identifier)
     if(recommendation && recommendation.length>0 && recommendation[0].DraftName !== draftname){
      islasreturn = true
     }
   }
   return islasreturn
  }
  return (
    <div
      style={
        newWidth === true
          ? { width: "50%"}
          : { width: "100%" }
      }
    >
   <DraftFormNameEditModal open={duplicatedraftname} closeduplicatedraftnamemodal={closeduplicatedraftnamemodal} editselecteditem={editselecteditem} addcartitemwithdraftname={addcartitemwithdraftname} isEdit={false}></DraftFormNameEditModal>
       <CustomFormModal open={openCustomModal}
                            onClose={closeCustomModal}
                            handleAddCF={handleAddCF}
                            handleAddCustomCRF={handleAddCustomCRF}
                            closeOnDimmerClick
                            selectStudiesArray={selectStudiesArray}
                            crfid={props.id}
                          ></CustomFormModal>
  <Container fluid>
    <Segment basic style={{padding:'0'}}>
    <h2 style={{padding:'0',fontFamily : "Segoe UI Semibold"}}>{crf && crf.name}
      <Notification style={{marginLeft:'10px',cursor: 'auto'}}>
        <img src = {ic_chat_bubble_outline_24} width = "14px" alt = "comment"/>
        <StyledBadge>{crf !== undefined ? crf.cmt_count === "" ? 0 :crf.cmt_count : 0}</StyledBadge>
      </Notification>
      <Notification style={{cursor: 'auto'}}>
        <img src = {ic_shopping_cart_24} width = "14px" alt = "cart" />
        <StyledBadge>{crf !== undefined ?  crf.crf_cart_count === "" ? 0 :crf.crf_cart_count : 0}</StyledBadge>
      </Notification>
      </h2>
      { crf && crf.labels && crf.labels.length >0 && crf.labels.map(label => { return <LabelSpan>{label}</LabelSpan>})
}
      {showlabelmsg && <ErrorMsg style={{textAlign:"left"}}>
{messages.noCRFRecommendationMessage}
</ErrorMsg>}
    </Segment>
        
  </Container>
      
        <TopBorderedGrid>
        {
            appState.cart_label_id.length==0 ?
            <div style={{height:!studyDetailsVisibility?'50px':'auto',overflow:!studyDetailsVisibility?'hidden':'',padding: '1px',width:'100%',overflowWrap:'break-word'}}>
            <Grid.Row style={{paddingLeft:'14px',paddingBottom:'25px'}}>
            <Grid.Column >
                <ErrorMsg>Please create a new label to be able to perform any actions</ErrorMsg>
              </Grid.Column>
            </Grid.Row>
            </div>:null
        }
        {
          nodescription&& <div style={{height:!studyDetailsVisibility?'50px':'auto',overflow:!studyDetailsVisibility?'hidden':'',padding: '1px',width:'100%',overflowWrap:'break-word'}}>
            <Grid.Row style={{paddingLeft:'14px',paddingBottom:'25px'}}>
            <Grid.Column style={{textAlign:"center"}} >
                <div>No protocol section has been mapped for this assessment</div>
              </Grid.Column>
            </Grid.Row>
            </div>
        }
              
          
            <div style={{height:!studyDetailsVisibility?'273px':'auto',overflow:!studyDetailsVisibility?'hidden':'',padding: '0273',width:'100%',overflowWrap:'break-word'}}>
            
            {description && description.length > 0 && description.map((details, index) => (
            <>
              <Grid.Row style={{paddingBottom:'10px',display:'flex'}} key={index +100 }>{ReactHtmlParser(details.crfTitle)}</Grid.Row>
              <Grid.Row style={{paddingBottom:'10px',overflowX:'auto',fontFamily :'Segoe UI Regular'}} key={index +200}>{ReactHtmlParser(details.crfDesc)}</Grid.Row>
            </>
            ))}
            </div>
            {!studyDetailsVisibility && (
              <Grid.Row>
                <Grid.Column width={16}>
                  <AngleWrapper
                    onClick={() => {
                      toggleVisibility(!studyDetailsVisibility);
                    }}
                  >
                    <StyledIcon
                      name="angle double down"
                      data-cy="angledoubledown"
                    />
                  </AngleWrapper>
                </Grid.Column>
              </Grid.Row>
            )}
            {studyDetailsVisibility && (
              <>
                <Grid.Row>
                  <Grid.Column width={16}>
                    <AngleWrapper onClick={() => toggleVisibility(false)}>
                      <StyledIcon name="angle double up" />
                    </AngleWrapper>
                  </Grid.Column>
                </Grid.Row>
              </>
            )}
        </TopBorderedGrid>
      <Card fluid style={{ borderRadius: "0px", padding: "30px",marginTop: "30px" }}>
        <Card.Content style={{padding: "0"}}>
          <Grid>
            <Grid.Row>
              <Grid.Column width={8}>
                <ComponentTitle>Selected Screens</ComponentTitle>
              </Grid.Column>
              <Grid.Column width={8} style={{textAlign:"right"}}>
              {
               props.role==Roles.RoleOptions[0].value && appState.cart_label_id.length>0?
                     <Icon style={{width:"100px", cursor: "pointer"}} name="file alternate outline" color="blue"
              onClick={() => toggleCustomModal(true)}
              >  &nbsp; <StyledHead>Custom CRF</StyledHead></Icon>
              :null
              }
          
               
              </Grid.Column>
               
            </Grid.Row>
          </Grid>


          {selectStudiesArray.length > 0 &&
            selectStudiesArray.map((details, index) => (
                // 
              <StyledSegment isOpen={details.isOpen} cart_source={details.cart_source} >
                <div>
                  <Grid padded>
                    <Grid.Row>
                    <Grid.Column width={ flag === 0 ? 3 : 6} style={{justifyContent:"space-around",wordBreak: "break-word"}}>
                     <SRHeadingOne>{details.OID}</SRHeadingOne>
                    <SRHeadingDesc>Protocol Version : {details.protocolversion} | {details.cart_label_name}</SRHeadingDesc> 
                     {/* <SRDescription>{details.Text}</SRDescription> */}
                    </Grid.Column>
                    <Grid.Column width={flag === 0 ? 3 : 6} style={{wordBreak: "break-word"}}>
                    <SRHeadingTwo >{details.DraftName}</SRHeadingTwo>
   
                    </Grid.Column>
                    {
                      newWidth===false?<Grid.Column width={ flag === 0 ? 3 : 3}  style={{justifyContent:"space-around",wordBreak: "break-word"}}>
                    {
                    typeof details.DraftFormName !== 'undefined' &&  typeof details.sourceDraftFormName !== 'undefined'  &&  details.DraftFormName !== details.sourceDraftFormName ?
                       <Popup
                       trigger={<div style={{display:'flex'}}>{details.DraftFormName}<SRHeadingOne>*</SRHeadingOne></div>}
                       content={<SRHeadingTwo>{details.sourceDraftFormName}</SRHeadingTwo>}                     
                       />
                       : <SRHeadingTwo>{details.DraftFormName}</SRHeadingTwo>
                    }
                    </Grid.Column>:null
                    }
                    {
                      newWidth===false?<Grid.Column width={ flag === 0 ? 4 : 2}  >
                      <SRHeadingTwo>{details.study_indication}</SRHeadingTwo>
                    </Grid.Column>:null
                    }
                    
                      

                      {!closePopup && (
                        <Grid.Column
                         width={flag === 0 ? 3:4}
                          floated="right"
                          style={{

                            display: "inline-block",

                          }}
                        >
                             {/* <StyledAddIcon
                            name="comment outline"
                            size="small"
                            circular
                            onClick={()=>childRef.current.fetchPreviewDataCommentClick(details.study_code,details.OID,details.DraftFormName)}
                        /> */}
                        {
                          /*
                            <CustomFormModal
                            open={openCustomModal}
                            onClose={closeCustomModal}
                            handleAddCF={handleAddCF}
                            closeOnDimmerClick
                            selectStudiesArray={selectStudiesArray}
                          ></CustomFormModal>
                           */
                        }
                        
                         <div style={{float:'right',display:'flex'}}>
                          <PopUp ref={childRef} role={props.role} cart_label_id={details.cart_label_id} colortoggle={colortoggle} index={index} crfId={props.id} protocolversionno={details.protocolversion} crfData={crfData} crfData1={crfData1} isSelected={true} protocolStudyCode={appState.studyCode} cartsource={details.cart_source} etag={details._etag} formOID={details.OID} draftFormName={details.DraftFormName} studyCode={details.parent_study_code} visits={crfVisits} cartId={details.id} form_preview_data={details.form_preview_data} form_dynamics={details.form_dynamics} comments={details.comments && details.comments.length >0 ? details.comments : []} {...details} newWidth={newWidth} selectStudiesArray={selectStudiesArray} cart_source={details.cart_source} cfedit={cfedit} created_by={details.created_by} created_on={details.created_on} formHelpText={details.HelpText} formsourceDraftFormName={details.sourceDraftFormName} crfdraftformnameedit={crfdraftformnameedit} cartdetails={details}></PopUp>
                           {/* <StyledAddIcon
                          name="minus"
                          size="small"
                          circular
                          onClick={() => handleRemove(details, index)}
                        /> */}
                        {
                           props.role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0? <Icondelete 
                          content="Confirm Delete?"
                          name="minus"
                          handleDeleteCB={() => handleRemove(details, index)}
                          width = {newWidth}
                        />:null
                        }
                 
                       </div>
                 
                        </Grid.Column>
                              
                      )}

                      {closePopup && (
                        <Grid.Column
                          width={flag === 0 ? 3:4}
                          floated="right"
                          style={{
                            marginRight: "-35px",

                            display: "flex",

                            justifyContent: "space-evenly",
                          }}
                        >
                            <StyledAddIcon
                            name="comment outline"
                            size="small"
                            circular
                        />
                          <PopUp colortoggle={colortoggle} crfData={crfData} crfData1={crfData1} newWidth={newWidth} ></PopUp>
                           <StyledAddIcon
                          name="minus"
                          size="small"
                          circular
                          onClick={() => handleRemove(details, index)}
                        />
                   
                        
                        </Grid.Column>
                      )}
                    </Grid.Row>
                    {details.form_dynamics && details.form_dynamics.length === 0  && <Grid.Row style={{paddingBottom:'0px'}}>
                      <Grid.Column width={16} textAlign="left">
                        <AmberMessage>CRF screen is recommended to be mapped to at least one Folder Name. Please do the needful</AmberMessage>
                      </Grid.Column>
                    </Grid.Row>}
                  </Grid>
                </div>
              </StyledSegment>
            ))}
            <div id = "crfRecomm"></div>
        </Card.Content>
      </Card>
      <Card fluid style={{ borderRadius: "0px", padding: "30px",marginTop: "30px" }} >
        <Card.Content style={{padding: "0"}} >
          <Grid>
            <Grid.Row >
              <Grid.Column width={newWidth?1: 5}>
                <ComponentTitle>Recommendations</ComponentTitle>
              </Grid.Column>
              <Grid.Column
                width={newWidth?2:3}
                textAlign="center"
               style={{ display: "flex", justifyContent: "space-evenly",fontFamily : "Segoe UI Regular"  }}
              >
                {!newWidth  && filteredArray.length === 0 && searchErrorMessage === '' ? (
                  <span>
                    Showing {SRCurrentArray.length} of {total_results} results
                  </span>
                ) :null}
              </Grid.Column>
              {
                !newWidth?<Grid.Column width={8} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch>   <StyledDropdown
                      data-filter="generic-filter"
                      placeholder="Study"
                      selection
                      options={studyTypeData}
                     
                     value={filter.genericFilter}
                     // value={filter.genericFilter === "" ?"":filter.genericFilter}
                      onChange={handleFilter}
                      disabled={showlabelmsg}
                      //disabled={SRCurrentArray&& SRCurrentArray.length === 0  && searchErrorMessage === ''}
                      clearable={true}
                      fluid
                      closeOnChange={GCloseonChange}
                      newWidth={newWidth}
                    /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch>                  <StyledDropdown
                      data-filter="specific-filter"
                      placeholder="Form OID"
                      fluid
                      selection
                      options={formOIDFilter.current}
                     // value={formOIDFilter.current}
                  value={filter.specificFilter === ""?"":filter.specificFilter}
                      onChange={handleFilter}
                      disabled={showlabelmsg}
                 //disabled={(SRCurrentArray&& SRCurrentArray.length === 0 && searchErrorMessage === '')}
                      clearable={true}
                      closeOnChange={SCloseonChange}
                      newWidth={newWidth}
                    /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={4}>
                                    <StyledSearch> <Search
                      data-filter="search"
                      showNoResults={false}
                      placeholder="Search"
                      onSearchChange={handleSearchTextChange}
                      onKeyDown={handleKeyDown}
                    //  disabled={showlabelmsg}
                      value={filter.searchText}
                      icon={<Icon name="search" style={{cursor:'pointer',pointerEvents:'all'}}  onClick={handleIconClick}  />}
                    /></StyledSearch>
                                </Grid.Column>
                </Grid.Column>:null
              }
                
              
                
            </Grid.Row>
          </Grid>

        
           {SRCurrentArray.length > 0 &&
            SRCurrentArray.map((details, index) => (
                // 
              <StyledSegment isOpen={details.isOpen}>
                <div>
                  <Grid padded>
                    <Grid.Row>
                    <Grid.Column width={ flag === 0 ? 3 : 5} style={{justifyContent:"space-around",wordBreak: "break-word"}}>
                     <SRHeadingOne>{details.OID}</SRHeadingOne>
                     {/* <SRHeadingDesc>{details.SourceType}</SRHeadingDesc> */}
                     {/* <SRDescription>{details.Text}</SRDescription> */}
                    
                    </Grid.Column>
                    <Grid.Column width={flag === 0 ? 3 : 7} style={{wordBreak: "break-word"}}>
                    <SRHeadingTwo >{details.DraftName}</SRHeadingTwo>
                    </Grid.Column>
                    {
                      newWidth===false?<Grid.Column width={ flag === 0 ? 3 : 3} style={{justifyContent:"space-around",wordBreak: "break-word"}}>
                   
                    <SRHeadingTwo>{details.DraftFormName}</SRHeadingTwo>
                    </Grid.Column>:null
                    }
                    {
                      newWidth===false? <Grid.Column width={ flag === 0 ? 4 : 2} >
                      <SRHeadingTwo>{details.study_indication}</SRHeadingTwo>
                    </Grid.Column>:null
                    }
                    {
                      details.isAdded?isAlsUpdted(details.DraftName,details.form_identifier)?<Grid.Column width={ flag === 0 ? 3 : 4} style={{textAlign:'right'}} >
                      <div style={{color: '#F5A623',fontFamily : "Segoe UI Semibold",textAlign :"end",marginBottom:'15px' }}>&#10003; Old Version added to cart</div>
                        <PopUp ref={childRef} etag={details._etag} protocolStudyCode={appState.studyCode} form_identifier={details.form_identifier} colortoggle={colortoggle} crfData={crfData} index={index} crfData1={crfData1} studyCode={details.study_code} isSelected={false} formOID={details.OID} draftFormName={details.DraftFormName} value={details} handleAdd={handleAdd} newWidth={newWidth} isupdateals={true}></PopUp>
                    </Grid.Column>:
                      <Grid.Column width={ flag === 0 ? 3 : 4} style={{textAlign:'right'}} >
                      <span style={{color: '#0460A9',fontFamily : "Segoe UI Semibold" }}>&#10003; Added to cart</span>
                     
                    </Grid.Column>:null

                    }
                   
                   


                      {!details.isAdded && !closePopup && (
                        <Grid.Column
                          width={flag === 0 ? 3:4}
                          floated="right"
                          style={{

                            display: "inline-block",

                          }}
                        >
                         
                        
                          <div style={{float:'right',display:'flex'}}>
                          <PopUp ref={childRef} protocolStudyCode={appState.studyCode} etag={details._etag} form_identifier={details.form_identifier} colortoggle={colortoggle} crfData={crfData} index={index} crfData1={crfData1} studyCode={details.study_code} isSelected={false} formOID={details.OID} draftFormName={details.DraftFormName} value={details} handleAdd={handleAdd} newWidth={newWidth} isupdateals={false}></PopUp>
                   
                          {
                           props.role==Roles.RoleOptions[0].value &&  appState.cart_label_id.length!=0?
                           <div><img src = {plus_outline} width = {newWidth? "20px": "30px"} onClick = {() => handleAdd(details, index)} alt = "add" style = {{cursor: "pointer"}}/></div>
                            :null
                          }
              
                        </div>
                        </Grid.Column>
                      )}

                      {closePopup && (
                        <Grid.Column
                          width={flag === 0 ? 3:4}
                          floated="right"
                          style={{
                            marginRight: "-35px",

                            display: "flex",

                            justifyContent: "space-evenly",
                          }}
                        >
                          
                          <PopUp colortoggle={colortoggle} form_identifier={details.form_identifier} crfData={crfData} crfData1={crfData1} newWidth={newWidth}></PopUp>
                          {
                            appState.cart_label_id.length!=0? <StyledAddIcon
                name="plus"
                size="small"
                circular
                onClick={() => handleAdd(details, index)}
              />:null
                          }
                          
               
                        
                        </Grid.Column>
                      )}
                    </Grid.Row>
                  </Grid>
                </div>
              </StyledSegment>
            ))}
            {

                duplicateOIDSS==true? <DuplicateMsgModal closeDuplicateMsgModal={()=>{
                  SetDuplicateOIDSS(false)
                setNewWidth(newWidth)}}/>:null

            }
          
            {
              SRCurrentArray.length==0 ?
              <Grid>
                <Grid.Row >
                                 <Grid.Column width={16} textAlign="center">
                        <b>{displaymsg}</b>
                      </Grid.Column>

                                
                        
                            </Grid.Row></Grid>:null
            }
          
          
             
       <Grid.Row style={{display:'flex',justifyContent:'flex-end',marginTop:'3%'}}>
          <Grid.Column
                width={newWidth?2:3}
                textAlign="center"
                style={{textAlign:newWidth?'left':'center',marginTop:'1em',marginRight:'1em',fontFamily : "Segoe UI Regular" }}
              >
                { filteredArray.length === 0 && searchErrorMessage === '' ? (
                  <span>
                    Showing {SRCurrentArray.length} of {total_results} results
                  </span>
                ) :null}
              </Grid.Column>
       <Grid.Column style={{textAlign:newWidth?'left':'center',marginBottom:'2em'}}>
       {SRCurrentArray && SRCurrentArray.length >0 &&
              filteredArray.length === 0 ? (
                <StyledPagination
                  onPageChange={paginate}
                  totalPages={totalPages}
                  prevItem={{ content: <Icon name='angle left' />, icon: true }}
                  nextItem={{ content: <Icon name='angle right' />, icon: true }}
                  activePage={currentPage.current}
                  ellipsisItem={{
                    content: <Icon name='ellipsis horizontal' />,
                    icon: true
                  }}
                  defaultActivePage={1}
                  siblingRange = {1}
                  boundaryRange = {2}
                />
              ) : (
                ""
              )}
              {filteredArray.length !== 0 && selectStudiesArray.length === 0 ? (
                <StyledPagination
                  onPageChange={paginate}
                  totalPages={totalPages}
                  prevItem={{ content: <Icon name="angle left" />, icon: true }}
                  nextItem={{
                    content: <Icon name="angle right" />,
                    icon: true,
                  }}
                  activePage={currentPage.current}
                  ellipsisItem={{
                    content: <Icon name='ellipsis horizontal' />,
                    icon: true
                  }}
                  defaultActivePage={1}
                  siblingRange = {1}
                  boundaryRange = {2}
                />
              ) : (
                ""
              )}

              {filteredArray.length !== 0 && selectStudiesArray.length !== 0 ? (
                <StyledPagination
                  onPageChange={paginate}
               totalPages={totalPages}
                  prevItem={{ content: <Icon name="angle left" />, icon: true }}
                  nextItem={{
                    content: <Icon name="angle right" />,
                    icon: true,
                  }}
                  activePage={currentPage.current}
                  ellipsisItem={{
                    content: <Icon name='ellipsis horizontal' />,
                    icon: true
                  }}
                  defaultActivePage={1}
                  siblingRange = {1}
                  boundaryRange = {2}

              />):null
              }


       </Grid.Column>
       </Grid.Row>
          
          
        </Card.Content>
        </Card>
        <DeleteFailureModal status={appState.showCrfdeletemodel.status} message={appState.showCrfdeletemodel.message}/>
    </div>
  );
}

export { Recommendations };
