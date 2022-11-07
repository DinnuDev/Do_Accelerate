import React, { useState, useEffect, useLayoutEffect, useRef, useContext } from "react";
import styled from "styled-components";
import DropDownData from '../../Utils/EcsConfig.json'
import axios from 'axios';
import {
  Card,
  Icon,
  Grid,
  Pagination,
  Dropdown,
  Search,
  Segment,
  GridColumn,
  GridRow,
  Button,
  Modal,
  Popup
} from "semantic-ui-react";
import { AppContext } from '../../Store/AppContext'
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  SRHeadingOneError,
  SRErrorHeadingDesc,
  SRErrorHeadingTwo,
  SRHeadingOneWarning,
  SRWarningHeadingDesc,
  SRWarningHeadingTwo,
  SRWarnings, SRErrors
} from "../../Components/Headings/headings";
import SelectedStudyCRFPopup from './SelectedStudyCRFPopup';
import RecommendedStudyCRFPopup from './RecommendedStudyCRFPopup';
import {loadECSRecommendation,getECSRecomendation,getCheckNamesforCFs, getFilteredResults, getPreview, addECSRecommendations, retiveCartDetails, deleteECSSelectedScreens, copyallToCart, getcommentAndCartCount, getQueryFieldsData } from "../../Services/ECSServices";
import CustomFormModal from "./CustomFormModal";
import StudyRecommPaginate from '../StudyRecommendationPage/StudyRecommPaginate'
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm'
import ReactHtmlParser from 'react-html-parser';
import { fetchCartLabel } from "../../Services/StudyDashBoardServices";
import Roles from '../../Utils/Roles.json';
import plus_outline from '../../Assets/img/plus_outline.svg';
import _ from "lodash";
import messages from "../../Utils/messages.json";

const CCBtn = styled(Button)`
   &&&& {
        width:160px;
        margin-top:5px;
        margin-left:-20px;
        padding:5px;
        position:relative;
        background-color : #0460A9;
        color : white;
        font-size: 0.875rem;
        font-family: Segoe UI Regular;
        border : 1px solid #0460A9;
        border-radius : 2px;
   }

&.selected:after {
  content: '';
  position: absolute;
  top: 100%;
  left: calc(50% - 10px);
  background: #0460A9;
  width: 10px;
  height: 10px;
  
  /* The points are: (left top: x y, right top: x y, center bottom: x y) */
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  
}
`
const SRSegment = styled(Segment)`
    &&&&{
        border-radius: 0px;
        box-shadow: none;
    }
   &.selected{
      background: #BCE0FD !important;
      border-left: 5px solid #0460A9 !important;
      border-top: 1px solid #5291DD !important;
      border-bottom: 1px solid #5291DD !important;
      border-right: 1px solid #5291DD !important;
      
   }
   &.selected:before{
    position: absolute;
    content: '';
    right: -9px;
    width: 20px;
    height: 20px;
    background: #BCE0FD !important;
    transform: rotate(320deg);
    z-index: 2;
    box-shadow: 1px 1px 0 0 #5291DD;
    top: 40px;
   }
   
    &:hover{
        background: #BCE0FD !important;
        border-left: 5px solid #0460A9 !important;
        border-top: 1px solid #5291DD !important;
        border-bottom: 1px solid #5291DD !important;
        border-right: 1px solid #5291DD !important;
    }
`;

// const StyledGridColumn = styled(GridColumn)`
//   display: flex; 
//   justify-content: space-between;
// `;

const StyledPagination = styled(Pagination)`
  &&&& {
    box-shadow : none;
    margin-top: 1%;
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

const StyledAddIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;
  cursor: pointer;
  &:hover {
    background: #0460a9;
    color: white;
  }
`;

const StyledAddIconError = styled(Icon)`
  border: 1px solid red;
  color: red;
  cursor: pointer;
  &:hover {
    background: red;
    color: white;
  }
`;

const StyledAddIconWarning = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;
  cursor: pointer;
  &:hover {
    background: #0460a9;
    color: white;
  }
`;

const StyledDropdown = styled(Dropdown)`
  &&&& {
    border: 1px solid #acacac;
    color: black;
    border-radius: 0;
  }
  &.ui.fluid.selection.dropdown {
    border: 1px solid #acacac;
    min-height: 0;
    height: 35px;
    line-height: 13px;
  }
  &.ui.fluid.dropdown > .dropdown.icon {
    top: 4px;
    color: #acacac
  }
  &.ui.selection.active.dropdown .menu {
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
const StyledButtonAdd = styled(Button)`
&&&&{
    background-color: #0460A9;
    margin-left: 30px;
}
`;

const StyledSearch = styled.div`
  & {
    margin-right: 0px;
  }
  .ui.search .prompt {
    border: 1px solid #acacac;
    height: 25px;
  }
  i.icon {
    color: #acacac;
    opacity: 0;
  }
  .ui.search .prompt {
    width: 160px;
  }
`;

const SDiv = styled.div`
  color: #0460a9;
`;
const UpdateButton = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
    font-size:12px;
    float: right;
  }
`;
const StyledInfo = styled(Icon)`
  &&&&
  {
    border: 1px solid #BCE0FD;
    color: #0460A9;
    margin-top: -20px;
    padding: 0% 5%;
    //display: none;
  }
`;
const StyledAnchor = styled.div`
  color: #000; 
  cursor:pointer;
  display:inline-block;
  padding:0 10px;
  font-size:14px;
  &.selected{
    color:#1e70bf !important;
  }
  `;
const StyledSearchDiv = styled.div`
& {
  float: right;
}
.ui.search .prompt {
  border: 1px solid #acacac;
  height: 25px;
}
i.icon {
  color: #acacac;
  opacity: 0;
}
.ui.search .prompt {
  width: 160px;
}
`;
const UserDesc = styled.div`
text-align: left;
font-size: 1rem;
//font-weight: bold;
font-family: Segoe UI Regular;
letter-spacing: 0px;
//color: #657280;
color : #00;
opacity: 1;
word-break: break-all;
`;
function Recommendations(props) {
  const { appState, appDispatch } = useContext(AppContext);
  //console.log("appstate----", appState);
  const [openCustomModal, toggleCustomModal] = useState(false);
  const [closePopup, setClosePopup] = useState(false);
  const [flag, setFlag] = useState(0);
  const [newWidth, setNewWidth] = useState(false);
  const [recomendationLength, setrecomendationLength] = useState(0);
  const [cartData, setCartcount] = useState([])
  const [SRCurrentArray, setSRCurrentArray] = useState([]);
  const [filteredArray, setFilteredArray] = useState([]);
  const [copybtnDisable, setCopyBtnDisable] = useState(true)
  const [currentPage, setCurrentPage] = useState(1);
  const [selectStudiesArray, setSelectStudiesArray] = useState([]);
  const [totalECSCartCount, setTotalECSCartCount] = useState(0);
  const [currentECSPageNum,setECSCurrentPageNum]= useState(1);
  const [postsPerPage] = useState(10);
  const [duplicateCheckModal, setduplicateCheckModal] = useState(false);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = selectStudiesArray.slice(indexOfFirstPost, indexOfLastPost);
  const [oncheckTypeclose, setoncheckTypeclose] = useState(false)
  const [callingChecksInfo,setCallingChecksInfo] = useState({})
  const [callingChecksCFs, setCallingChecksCFs] = useState([])
  const [CCBtnClicked,setCCBtnClicked] = useState(false)
  const [finalData, setFinalData] = useState({
    "study_code": props.studyCode,
    "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
    "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
    "pageNo": 1,
    "filters": [],
    "searchText": "",
    'cart_item_id': props.ids,
    'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
  })
  const [param, setparam] = useState({});
  const [preTextFilterData, setpreTextFilterData] = useState([])
  const [studyversion, setstudyversion] = useState();
  const [filterallData, setfilterallData] = useState([]);
  const [filterstudyData, setfilterstudyData] = useState([]);
  const [filterglobalData, setfilterglobalData] = useState([]);
  const [openCopyAllModal, setopenCopyAllModal] = useState(false);
  const [copyallModalData, setcopyallModalData] = useState({})
  const [useeffectflow, setuseeffectflow] = useState(false)
  const [dropDownValue, setdropDownValue] = useState('');
  const [studyFilterValue, setstudyFilterValue] = useState('');
  const [fieldLableValue, setfieldLableValue] = useState('');
  const [makingGroupValue, setmakingGroupValue] = useState('');
  const [checkTypeValue, setcheckTypeValue] = useState('');
  const [searchValue, setSearchValue] = useState('');

  const [mounted, setMounted] = useState(false)

  //for pagination
  var dataPerPage = 10;
  var currentPageNum = 1;
  var dataForValidation = "";
  var validateLength1 = "";
  var validateLength2 = "";
  var isLogLine = false;
  //for Selected Studies

  const newpaginate = pageNumber => {
    closepopupdom()
    setCurrentPage(pageNumber);
    var elmnt = document.getElementById("selectedChecks");
        elmnt.scrollIntoView(true);
  }
  const editData = (data) => {
    if (data) {
      selectStudiesArray.map(item => {
        if (item.id === data.id) {
          item.ishiglight = false
        }
      })
      setSelectStudiesArray(selectStudiesArray)
    }
    setNewWidth(false);
    let flagNew = 0;
    setFlag(flagNew);
    props.ecs();
  }
  const fetchCallingChecksInfo = (check) => {
    let customFunctions = Object.keys(check.calling_checks);
    let checkDataforCF = {};
    // console.log("custom functions", customFunctions);
    setCallingChecksCFs(customFunctions);
    let cartItemsList = [];
    let currentParentStudy = "";
    let cartCheckNames = [];
     currentPosts.map(cp => {
       if(cp.cart_source === "manual") {
        let cartItem = {
          "CheckName": cp.CheckName,
          "ParentStudyCode" : cp.parent_study_code
     }
          cartItemsList.push(cartItem);
          cartCheckNames.push(cp.CheckName);
       }
       if(cp.CheckName === check.CheckName) {
      currentParentStudy =  cp.parent_study_code;
    }
         
    });
    // console.log("check names in cart",cartItemsList);
    customFunctions.map((CF,index) => {
      let checkData =  check.calling_checks[CF];
      checkData.map(checkItem => {
            if(checkItem.is_shoppable && cartCheckNames.includes(checkItem.CheckName)){
                  let parentStudy ="";
                   cartItemsList.map(CI => {
                     if(checkItem.CheckName === CI.CheckName) {
                       parentStudy = CI.ParentStudyCode
                     }
                  })
                  if(parentStudy === currentParentStudy) {
                    checkItem.inCart = true;
                  } else {
                    checkItem.inCart = false;
                  }
             } else if(checkItem.is_shoppable && !cartCheckNames.includes(checkItem.CheckName)){
               checkItem.inCart = false;
             } else {
               checkItem.inCart = "";
             }
           //console.log("check item", checkItem)  
      });
       checkDataforCF[CF] = checkData;
    });
    
    //console.log("custom functions map",checkDataforCF);
    setCallingChecksInfo(checkDataforCF);
    
  }
  const editData1 = (data) => {
    selectStudiesArray.map(item => {
      if (item.id === data.id) {
        item.ishiglight = true
      } else {
        item.ishiglight = false
      }
    })
    SRCurrentArray.map(item => {
      if (typeof item.ishiglight != 'undefined') {
        item.ishiglight = false
      }
    })
    setSRCurrentArray(SRCurrentArray)
    setSelectStudiesArray(selectStudiesArray);
    setNewWidth(true);
    let flagNew = 1;
    setFlag(flagNew);
    props.ecs();
  }
  const closerecommendationPopup = (data) => {
    if (data) {
      SRCurrentArray.map(item => {
        if (item.CheckName === data.CheckName && item.study_code === data.study_code) {
          item.ishiglight = false
        }
      })
      setSRCurrentArray(SRCurrentArray)
    }
    setNewWidth(false);
    let flagNew = 0;
    setFlag(flagNew);
    props.ecs();
  }
  const openrecommendationPopup = (data) => {
    SRCurrentArray.map(item => {
      let name = item.item_type == "check" ? item.CheckName : item.DerivationName;
      let nametocheck = data.item_type == "check" ? data.CheckName : data.DerivationName
      if (name === nametocheck && item.study_code === data.study_code) {
        item.ishiglight = true
      } else {
        item.ishiglight = false
      }
    })
    selectStudiesArray.map(item => {
      if (typeof item.ishiglight != 'undefined') {
        item.ishiglight = false
      }
    })
    setSelectStudiesArray(selectStudiesArray)
    setSRCurrentArray(SRCurrentArray);
    setNewWidth(true);
    let flagNew = 1;
    setFlag(flagNew);
    props.ecs();
  }
  const closeCustomModal = () => {
    toggleCustomModal(false);
  }

   const checkTypeCase = string => {
    if (string !== '' && string !== 'NA') {
      let checkValue = DropDownData.checkTypeOptions.find(val => {
        if (string.toLowerCase() === val.value.toLowerCase()) {
          return val.value
        }
      })
      return checkValue.value
    } else return '';
  }
    const editCheckCategoryCase = string => {
    if(Array.isArray(string)) {
      let editCheckValue = DropDownData.EditCheckCategoryOptions.find(val => {
        if (string[0].toLowerCase() === val.value.toLowerCase()) {
          return val.value
        }
      })
      return editCheckValue.value
    }
    else if (string !== '' && string !== 'NA') {
      let editCheckValue = DropDownData.EditCheckCategoryOptions.find(val => {
        if (string.toLowerCase() === val.value.toLowerCase()) {
          return val.value
        }
      })
      return editCheckValue.value
    } else return '';
  }
  const checkActionsCase = (value) => {
    let ecsCheckAction = [];
    if(Array.isArray(value)) {
    for(let i=0;i<value.length;i++) {
      for(let j=0;j<DropDownData.checkActions.length;j++) {
        let ecsAction = value[i].toLowerCase().split(" ").join("");
        let singleCheckAction = DropDownData.checkActions[j].value.toLowerCase().split(" ").join("");
        if(ecsAction === singleCheckAction) {
          ecsCheckAction.push(DropDownData.checkActions[j].value);
        }
      }
    }
    } else {
      for(let j=0;j<DropDownData.checkActions.length;j++) {
        let ecsAction = value;
        let singleCheckAction = DropDownData.checkActions[j].value.toLowerCase().split(" ").join("");
        if(ecsAction === singleCheckAction) {
          ecsCheckAction.push(DropDownData.checkActions[j].value);
        }
      }
    }
   let   CAs = [...new Set(ecsCheckAction)]
   return CAs;
  }

  //for study recomm
  const handleAdd = (value, index) => {
    //reset the calling checks div
    resetCallingChecks();
    if (value !== "") {
      let parameters = {
        ...value,
        "parent_study_code": value.study_code,
        "changedformoid": value.FormOID,
        "doc_types": "cart_items",
        "study_code": props.studyCode,
        "cart_type": "ECS",
        "cart_source": "manual",
        "preview_data": {}
        
      }
      setparam(parameters);
      parameters["cart_label_name"] = appState.label_name;
      parameters["cart_label_id"] = appState.cart_label_id;
      /// Checking ducplicate cart items while adding
      let checkCartItem = false;
      let valuetoCompare = (parameters.item_type === "check") ? parameters.CheckName : parameters.DerivationName;
      selectStudiesArray.map(elem => {
        let valuetocheck = (elem.item_type === "check") ? elem.CheckName : elem.DerivationName;
        if (valuetocheck === valuetoCompare) {
          checkCartItem = true;
        }
      })

      if (checkCartItem) {
        setduplicateCheckModal(true);
      } else {
        closepopupdom();
        if(value.hasOwnProperty("ishiglight")) delete value["ishiglight"]
        value['target_study_code'] = props.studyCode;
        let checks_payload = {
            "type":(parameters.item_type.indexOf("check") !== -1) ? "checks" : "derivation",
            "study_code":value.study_code,
            "checkname":parameters.CheckName,
            "formoid":parameters.changedformoid,
            "derivationname":parameters.DerivationName
        }
        //console.log("checks payload", checks_payload);
        getCheckNamesforCFs(checks_payload).then((response) => {
          if(response.data.status.toLowerCase() === "success") {
          parameters["calling_checks"] = response.data.result;
          getPreview(value).then((res) => {
          parameters["study_version"] = studyversion;
          parameters.preview_data = res.data.result;
          parameters.FormOID = typeof appState.ecs_data ?appState.ecs_data.FormOID:'';
          const formNames = appState.ecscountdata;
          const CartItemMap = {};
          const CartItemFormOIDMap = {};
          for(let i=0;i<formNames.length;i++) {
            
            CartItemMap[formNames[i]['cart_item_id']] = formNames[i].DraftFormName;
            CartItemFormOIDMap[formNames[i]['cart_item_id']] = formNames[i].FormOID;
          }
          if(parameters.preview_data.ecs_metadata && parameters.preview_data.ecs_metadata.Edit_checks) {
            parameters.preview_data.ecs_metadata.Edit_checks.form_cart_item_id = props.ids;
            // normalize form name and form oid
            parameters.preview_data.ecs_metadata.Edit_checks.form_name = CartItemMap[props.ids];
            parameters.preview_data.ecs_metadata.Edit_checks.form_oid = CartItemFormOIDMap[props.ids];
            // normalize user parameter modified
           if(parameters.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "" ||
              parameters.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "NA" ||
              parameters.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "N/A") {
                parameters.preview_data.ecs_metadata.Edit_checks.user_parameter_modified = "NA";
              }
            // normalize check type
            parameters.preview_data.ecs_metadata.Edit_checks.check_type = checkTypeCase(parameters.preview_data.ecs_metadata.Edit_checks.check_type);
           // normalize check action
           parameters.preview_data.ecs_metadata.Edit_checks.check_action = checkActionsCase(parameters.preview_data.ecs_metadata.Edit_checks.check_action);
           // normalize edit check category
           parameters.preview_data.ecs_metadata.Edit_checks.edit_check_category = editCheckCategoryCase(parameters.preview_data.ecs_metadata.Edit_checks.edit_check_category);
          //console.log("parameters",parameters);
          }
          if(Object.keys(parameters.preview_data.ecs_metadata.PD_Specs).length > 0) {
            // normalize PD coded term
            let alsPDidentifier = parameters.preview_data.ecs_metadata.PD_Specs.PDIdentifier.toUpperCase();
            if(alsPDidentifier.indexOf("INCL") === 0) {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm = 'Selection criteria not met';
            } else if(alsPDidentifier.indexOf("EXCL") === 0) {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm = 'Selection criteria not met';
            } else if(alsPDidentifier.indexOf("WITH") === 0) {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm = 'Subject not withdrawn as per protocol';
            }  else if(alsPDidentifier.indexOf("TRT") === 0) {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm = 'Treatment Deviation';
            }  else if(alsPDidentifier.indexOf("COMD") === 0) { 
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm  = 'Prohibited Con Med';
            } else if(alsPDidentifier.indexOf("OTH") === 0) {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm  = 'Other Deviation';
            } else {
              parameters.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm  = '';
            }
          }
          parameters.in_cart = "yes";
          if (res.data.status === "SUCCESS") {
            dataForValidation = res.data.result.after_selection;
            isLogLine = res.data.result.after_selection.logline_check;
            validateLength1 = typeof dataForValidation.add_form != 'undefined' ? dataForValidation.add_form.length : "";
            validateLength2 = typeof dataForValidation.source_folder_oid != 'undefined' ? dataForValidation.source_folder_oid.length : "";
            parameters['form_parent_study'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '';
            parameters['cart_item_id'] = props.ids;
            parameters['compatibility'] = res.data.result.compatibility
            parameters['assessment_id'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : '';
            if(parameters.hasOwnProperty("ishiglight")) delete parameters["ishiglight"]
            let addStatus = '';
            addECSRecommendations(parameters).then((res) => {
              if(res.data.status === "SUCCESS"){
              parameters["cart_item_id"] = props.ids;
              parameters["id"] = res.data.id;
              parameters['created_by']= res.data.created_by;
              parameters['created_on'] = res.data.created_on;
              parameters['cumulative_comment_count'] = 0;
              parameters['global_comment_count'] = 0;
              parameters['_etag'] = res.data.etag[0]['_etag'];
              if(res.data.status === 'SUCCESS') {
                addStatus = true;
                setSelectStudiesArray([...selectStudiesArray, parameters]);
              
              // commenting this patch now  because of badge functionality
              /* SRCurrentArray.splice(value, 1);
              setSRCurrentArray(SRCurrentArray)
              let totallength = (recomendationLength > 0) ? (recomendationLength - 1) : 0 */
              SRCurrentArray.map(item => {
                let name = (item.item_type === "check") ? item.CheckName : item.DerivationName
                let nametocompare = (value.item_type === "check") ? value.CheckName : value.DerivationName
                if (name == nametocompare && item.study_code === value.study_code) {
                  item.in_cart = "yes"
                }
              })
                setSRCurrentArray(SRCurrentArray);
                appDispatch({ type: 'ECSCreatedInfo', payload: {'created_by':res.data.created_by, 'created_on':res.data.created_on} })
                appDispatch({ type: 'ECSCart', payload: [...selectStudiesArray, parameters] })
                appDispatch({ type: 'ECSPageCountAdd', payload: { 'page_cmt_count': 0, 'page_cart_count': 1 } })
              } else {
                addStatus = false;
              }
              let ecsobject = appState.ecscountdata.filter(
                crfitem => crfitem.cart_item_id === props.ids
              );
              let pgNo = Math.ceil(
                appState.ecsPageCmtCount.page_cart_count / 10
              );
              let activePg;
              if (pgNo) {
                activePg = pgNo;
                setECSCurrentPageNum(activePg);
              }
              const retrivedata = {
                study_code: props.studyCode,
                doc_types: ["cart_items"],
                pageNo: pgNo,
                filters: {
                  cart_type: ["ECS"],
                  FormOID: typeof ecsobject != "undefined" ? ecsobject.OID : "",
                  cart_item_id: props.ids
                }
              };
              retiveCartDetails(retrivedata).then(res => {
                if (res.data.status == "FAILURE") {
                  setSelectStudiesArray([]);
                  appDispatch({ type: "ECSCart", payload: 0 });
                  return;
                }
                if (
                  res.data &&
                  typeof res.data.results !== "undefined" &&
                  res.data.results.cart_items.length > 0
                ) {
                  setTotalECSCartCount(res.data.total_results);
                  setSelectStudiesArray(res.data.results.cart_items);
                  appDispatch({
                    type: "ECSCart",
                    payload: res.data.results.cart_items
                  });
                } else {
                }
              });
              if (appState.ecsPageCmtCount.page_cart_count) {
                setTotalECSCartCount(appState.ecsPageCmtCount.page_cart_count);
              }
              if (appState.ecsPageCmtCount.page_cart_count % 2 === 0) {
                let pgNo = Math.ceil(
                  appState.ecsPageCmtCount.page_cart_count / 10
                );
                let activePg;
                if (pgNo) {
                  activePg = pgNo;
                  setECSCurrentPageNum(activePg);
                }
              }
              
            }
            }).then(() => {
              const _data = {
                "data": {
                  "study_code": props.studyCode,
                  "doc_types": ["cart_items"],
                  "cart_type": ["ecs"]
                }
              }
              getcommentAndCartCount(_data).then(res => {
                if (res && res.data) {
                  appDispatch({ type: "ECS_Count_data", payload: res.data.results })
                }
                if(addStatus) {
                  appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkAdd.replace('CheckName', parameters.CheckName ? parameters.CheckName: parameters.DerivationName), type : "success", time: new Date()}})
                }  else {
                  appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkAddFailed.replace('CheckName', parameters.CheckName ? parameters.CheckName: parameters.DerivationName), type : "error", time: new Date()}})
                }
              })
            })
          }
        }
        )
          }

        })

      }
    }
  };
  const closeduplicateCheckModal = () => {
    //closepopupdom()
    setduplicateCheckModal(false);
  }
  //for selected studies
  const handleRemove = (value, index) => {
    resetCallingChecks();
    let arrayOne = selectStudiesArray.filter((item) => item.id !== value.id);
    if(index===0&&arrayOne.length>=10&&arrayOne.length%10===0){
      setCurrentPage(currentPage-1)
    }
    setSelectStudiesArray([...arrayOne]);
    let studyCode = props.studyCode
    let deleteStatus = false;
    deleteECSSelectedScreens(studyCode, value.id).then(res => {
      //console.log(value);
      if(res.data.status === 'FAILURE') {
        deleteStatus = true;
      }
      if (typeof value.cart_source != 'undefined' && value.cart_source != "custom") {
        appDispatch({ type: 'ECSCartcountRemove', payload: { 'cart_removed': 1, 'cmnt_removed': typeof value.cumulative_comment_count !== 'undefined' ? value.cumulative_comment_count : 0 } });
        value['commentCount'] = 0;
        value['study_code'] = value['parent_study_code']
        value['FormOID'] = value['changedformoid'];

        SRCurrentArray.map(item => {
          if (item.study_code === value.study_code) {
            item.in_cart = "no"
          }
        })

        let arrayTwo = [...SRCurrentArray];
        appDispatch({ type: 'ECSCart', payload: [...arrayTwo] })

        /* let arrayTwo = [...SRCurrentArray];
        arrayTwo.splice(0, 0, value);
        setSRCurrentArray([...arrayTwo]); */
        //appDispatch({ type: 'ECSCart', payload: [...arrayTwo] })
      } else {
        // only for custom check
        appDispatch({ type: 'ECSCart', payload: [...arrayOne] });
        appDispatch({ type: 'ECSCartcountRemove', payload: { 'cart_removed': 1, 'cmnt_removed': typeof value.cumulative_comment_count !== 'undefined' ? value.cumulative_comment_count : 0 } });
      }
      closepopupdom();
    }).then(() => {
      const _data = {
        "data": {
          "study_code": props.studyCode,
          "doc_types": ["cart_items"],
          "cart_type": ["ecs"]
        }
      }
      getcommentAndCartCount(_data).then(res => {
        if (res && res.data) {
          appDispatch({ type: "ECS_Count_data", payload: res.data.results })
        }
        if(deleteStatus) {
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkDeleteFailed.replace('CheckName', value.hasOwnProperty('CheckName') ? value.CheckName === ''? 'Check': value.CheckName : value.DerivationName === ''? 'Check': value.DerivationName), type : "error", time: new Date()}})
        } else {
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkDelete.replace('CheckName', value.hasOwnProperty('CheckName') ? value.CheckName === ''? 'Check': value.CheckName: value.DerivationName === ''? 'Check': value.DerivationName), type : "success", time: new Date()}})
        }
        deleteStatus = true;
        if(appState.ecsPageCmtCount.page_cart_count === 0){
          setTotalECSCartCount(0)
        }
        if((appState.ecsCart.length === 0) || (appState.ecsPageCmtCount.page_cart_count %2 == 0)){ 
          let ecsobject=appState.ecscountdata.filter((crfitem)=>crfitem.cart_item_id===props.ids)
          let pgNo = Math.ceil(appState.ecsPageCmtCount.page_cart_count/10)
          let activePg;
          if (pgNo){
            activePg = pgNo;
            setECSCurrentPageNum(activePg);
          }
          const retrivedata = {
            "study_code":props.studyCode,
            "doc_types": ["cart_items"],
            "pageNo":pgNo,
            "filters": { 
            "cart_type": ["ECS"], 
            "FormOID": typeof ecsobject != 'undefined' ? ecsobject.OID : '',
            'cart_item_id': props.ids
            }
          }
        retiveCartDetails(retrivedata).then(res => {
          if (res.data.status == "FAILURE") {
            setSelectStudiesArray([]);
            appDispatch({ type: 'ECSCart', payload: 0 })
            return;
          }
          if (res.data && typeof res.data.results !== 'undefined' && res.data.results.cart_items.length > 0) {
            setTotalECSCartCount(res.data.total_results);
            setSelectStudiesArray(res.data.results.cart_items)
            appDispatch({ type: 'ECSCart', payload: res.data.results.cart_items })
          } else {
          }
        } )
        if(appState.ecsPageCmtCount.page_cart_count){
          setTotalECSCartCount(appState.ecsPageCmtCount.page_cart_count)
        }
        if(appState.ecsPageCmtCount.page_cart_count % 2 === 0){
          let pgNo = Math.ceil(appState.ecsPageCmtCount.page_cart_count/10)
          let activePg;
          if (pgNo){
            activePg = pgNo;
            setECSCurrentPageNum(activePg);
          }
        ecsCartPaginate()
        }
      }
      })
      

    })
  };


  useEffect(() => {
     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
      
      if(appState.ecscountdata.length>0){
       let ecsobject=appState.ecscountdata.filter((crfitem)=>crfitem.cart_item_id===props.ids)
       if(ecsobject.length>0){
         ecsobject[0]['study_code'] = appState.studyCode;
       appDispatch({type:'ecs_data', payload: ecsobject[0]})
       pageDatainuseeffect(ecsobject[0])
       //setecsobjectvalue(ecsobject[0])
       }      
      }else{
        let fetchedCount=[]
           let _data = {
        "data": {
          "study_code": props.studyCode,
          "doc_types": ["cart_items"],
          "cart_type": ["ecs"]
        }
      }
      getcommentAndCartCount(_data).then(res => {
        if (res && res.data) {
          fetchedCount = res.data.results;
          appDispatch({ type: "ECS_Count_data", payload: fetchedCount });
          let ecsobject=fetchedCount.filter((item)=>item.cart_item_id===props.ids)
          appDispatch({ type: "ECSPageCountAddPage", payload: { 'page_cmt_count': ecsobject[0].ecs_cmt_count, 'page_cart_count': ecsobject[0].ecs_cart_count } });
          if(ecsobject.length>0){
          ecsobject[0]['study_code'] = appState.studyCode;
          appDispatch({type:'ecs_data', payload: ecsobject[0]})
          pageDatainuseeffect(ecsobject[0]);
          }
        }
      })
      // .then(()=>{
      //             const retrivedata = {
      //       "study_code": props.studyCode,
      //       "doc_types": ["cart_items"],
      //       "filters": { "cart_type": "CRF" }
      //     }
      //     retiveCartDetails(retrivedata).then(res => {
      //       if (res.data && typeof res.data.result != 'undefined' && res.data.result.cart_items.length > 0) {
      //         let fetchedresults = res.data.result.cart_items;
      //         fetchedresults.map( item =>{
      //           fetchedCount.find( elem =>{
      //               if( elem.cart_item_id === item.id && elem.FormOID === item.OID){
      //                 item['cmntCount'] = elem.ecs_cmt_count;
      //                 item['cartCount'] = elem.ecs_cart_count
      //               }
      //           })

      //         })

      //         //setecsMenuData(fetchedresults);
      //         appDispatch({type:'ECSDefaultCRFCart', payload: fetchedresults})
      //         let ecsobject=fetchedresults.filter((crfitem)=>crfitem.id===props.ids)
      //         if(ecsobject.length>0){
      //        appDispatch({type:'ecs_data', payload: ecsobject[0]})
      //        pageDatainuseeffect(ecsobject[0])
      //          }
      //       }
      //     })

      // })

      }
    

  }, [props.ids]);


 const pageDatainuseeffect = (ecsobject) => {
    setdropDownValue('');
    setstudyFilterValue('');
    setfieldLableValue('');
    setmakingGroupValue('');
    setcheckTypeValue('');
    setSearchValue('');
    setSelectStudiesArray([]);
    setSRCurrentArray([]);
    setFilteredArray([]);
    setCopyBtnDisable(true);
    if(ecsobject.cart_source === 'custom' && ecsobject.Form_study_code === '') {
      ecsobject.Form_study_code = 'Custom'
    }
    var datatoslice = [];
    const data = {
      "study_code": props.studyCode,
      "form_oid": typeof ecsobject != 'undefined' ? ecsobject.FormOID : '',
      "parent_study": typeof ecsobject != 'undefined' ? ecsobject.Form_study_code : '',
      "pageNo": setECSCurrentPageNum(1),
      "filters": "",
      "searchText": "",
      'cart_item_id': props.ids,
      'assessment_id': typeof ecsobject != 'undefined' ? ecsobject.assessment_id : ''
    }
    getECSRecomendation(data).then(res => {
      if (res.data.status.toUpperCase() == "FAILURE") {
        setrecomendationLength(0);
        setSRCurrentArray([]);
        setSelectStudiesArray([]);
        return;
      }
      if (res && res.data) {
        if(res.data.total_results === 0){
          setTotalECSCartCount(0)
        }
        //datatoslice = res.data.results;
        setSRCurrentArray(res.data.results);
        // code for extracting stuyd code list
        if (typeof res.data.study_code_list != 'undefined' && res.data.study_code_list) {
          const parentStudyToPush = ecsobject.parent_study_code;
          const defaultitem = "";
          if (Object.keys(res.data.study_code_list).length > 0) {
            let itempresent = res.data.study_code_list.gl_list.find(item => {
              return item === parentStudyToPush
            })
            let preffreditempresent = res.data.study_code_list.preferred_list.find(item => {
              return item === parentStudyToPush
            })
            if (itempresent || preffreditempresent) {
              setfilterallData([defaultitem, ...res.data.study_code_list.gl_list, ...res.data.study_code_list.preferred_list])
            } else {
              setfilterallData([defaultitem, ...res.data.study_code_list.gl_list, ...res.data.study_code_list.preferred_list, parentStudyToPush])
            }

            setfilterstudyData([defaultitem, ...res.data.study_code_list.preferred_list])
            setfilterglobalData([defaultitem, ...res.data.study_code_list.gl_list])
          }

        }
        setrecomendationLength(res.data.total_results);
        setstudyversion(res.data.study_version);
      } else {
        setrecomendationLength(0);
        setSRCurrentArray([])
      }
    }).then(res => {
      const retrivedata = {
        "study_code":props.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"], 
        "FormOID": typeof ecsobject != 'undefined' ? ecsobject.OID : '',
        'cart_item_id': props.ids
        }
      }
      retiveCartDetails(retrivedata).then(res => {
        if (res.data.status == "FAILURE") {
          setSelectStudiesArray([]);
          appDispatch({ type: 'ECSCart', payload: 0 })
          return;
        }
        if (res.data && typeof res.data.results !== 'undefined' && res.data.results.cart_items.length > 0) {
          // console.log("ecs cart count",res.data.total_results);
          // console.log("cart data",res.data.results.cart_items);
          setTotalECSCartCount(res.data.total_results);
          setSelectStudiesArray(res.data.results.cart_items);
          appDispatch({ type: 'ECSCart', payload: res.data.results.cart_items })
        } else {
          //setSRCurrentArray(datatoslice);
        }
      }).then(() => {
        /// Extracting data for pretext filter

        const formOIDData = {
          "study_code": appState.studyCode
        }
         let mySet = [];
        getQueryFieldsData(formOIDData).then(res => {
        if(res && res.data && res.data.status.toLowerCase() === 'success') {

          let fieldOIDResponse = res.data.result[0].formoid;
          fieldOIDResponse.map(field => {
            let formOID = Object.keys(field);
            field[formOID[1]].map(qf => { 
              mySet.push(qf);
            });
          });
          //console.log("myset",mySet) ;
          setpreTextFilterData(mySet);
        } else if(res.data.status.toLowerCase() === 'failure') {
          setpreTextFilterData(mySet);
        }
        }); 

        // if (appState.ecsdefaultcrfcart.length <= 0) {
        //   const retrivedata = {
        //     "study_code": props.studyCode,
        //     "doc_types": ["cart_items"],
        //     "filters": { "cart_type": ["CRF"], "OID": typeof ecsobject != 'undefined' ? ecsobject.formoid : ''}
        //   }
        //   let mySet = [];
        //   retiveCartDetails(retrivedata).then(res => {
        //     if (res.data.result && res.data.result.cart_items && res.data.result.cart_items.length > 0) {
        //       res.data.result.cart_items.map(item => {
        //         if (typeof item.form_preview_data != 'undefiend' && typeof item.form_preview_data.fields != 'undefined') {
        //           mySet = [...item.form_preview_data.fields, ...mySet];
        //         }

        //       })
        //       setpreTextFilterData(mySet);
        //     }

        //   });
        // } else {
        //   let mySet = [];
        //   let formoid = typeof ecsobject != 'undefined' ? ecsobject.OID : '';
        //   let formname = typeof ecsobject != 'undefined' ? ecsobject.DraftFormName : '';
        //   let studycode = props.studyCode
        //   appState.ecsdefaultcrfcart.map(item => {
        //     if (typeof item.form_preview_data != 'undefined' && typeof item.form_preview_data.fields != 'undefined') {
        //       if (item.study_code === studycode && item.OID === formoid && item.DraftFormName === formname) {
        //         mySet = [...item.form_preview_data.fields, ...mySet];
        //       }
        //     }
        //   });
        //   setpreTextFilterData(mySet);
        // }
        if (appState.cart_label_id.length == 0) {
          fetchCartLabel(props.studyCode).then((res) => {
            let cartlabelid = res.data.cart_count_details.filter((cd) => {
              return cd.label_status == "Shopping"
            })
            appDispatch({ type: 'CART_LABEL', payload: res.data.cart_count_details })
            if (cartlabelid.length) {

              appDispatch({ type: 'LABEL_ID', payload: cartlabelid[0].label_id })
              appDispatch({ type: 'LABEL_NAME', payload: cartlabelid[0].label_name })
            } else {
              appDispatch({ type: 'LABEL_ID', payload: '' })
              appDispatch({ type: 'LABEL_NAME', payload: '' })
            }
            setuseeffectflow(true)
          })
        } else {
          setuseeffectflow(true)
        }
      })
    })

}

const pageData = () => {
  setdropDownValue('');
    setstudyFilterValue('');
    setfieldLableValue('');
    setmakingGroupValue('');
    setcheckTypeValue('');
    setSearchValue('');
    setSelectStudiesArray([]);
    setSRCurrentArray([]);
    setFilteredArray([]);
    setCopyBtnDisable(true);
    finalData.pageNo = 1;
    const data = {
      "study_code": props.studyCode,
      "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
      "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
      "pageNo": finalData.pageNo,
      "filters": "",
      "searchText": "",
      'cart_item_id': props.ids,
      'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
    }
   
    var datatoslice = []
    getECSRecomendation(data).then(res => {
      let ecsrespDate = res.data.ecs_load_date; 
      sessionStorage.setItem("loadDate" , ecsrespDate);
      if (res.data.status == "FAILURE") {
        setrecomendationLength(0);
        setSRCurrentArray([]);
        setSelectStudiesArray([]);
        return;
      }
      if (res && res.data) {
        //datatoslice = res.data.results;
        setSRCurrentArray(res.data.results);
        // code for extracting stuyd code list
        if (typeof res.data.study_code_list != 'undefined' && res.data.study_code_list) {
          const parentStudyToPush = appState.ecs_data.Form_study_code
          const defaultitem = "";
          if (Object.keys(res.data.study_code_list).length > 0) {
            let itempresent = res.data.study_code_list.gl_list.find(item => {
              return item === parentStudyToPush
            })
            let preffreditempresent = res.data.study_code_list.preferred_list.find(item => {
              return item === parentStudyToPush
            })
            if (itempresent || preffreditempresent) {
              setfilterallData([defaultitem, ...res.data.study_code_list.gl_list, ...res.data.study_code_list.preferred_list])
            } else {
              setfilterallData([defaultitem, ...res.data.study_code_list.gl_list, ...res.data.study_code_list.preferred_list, parentStudyToPush])
            }

            setfilterstudyData([defaultitem, ...res.data.study_code_list.preferred_list])
            setfilterglobalData([defaultitem, ...res.data.study_code_list.gl_list])
          }

        }
        setrecomendationLength(res.data.total_results);
        setstudyversion(res.data.study_version);
      } else {
        setrecomendationLength(0);
        setSRCurrentArray([])
      }
    }).then(res => {
      const retrivedata = {
        "study_code": props.studyCode,
        "doc_types": ["cart_items"],
        "filters": { "cart_type": ["ECS"],
         "FormOID": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '', 
         'cart_item_id': props.ids },
        "pageNo": 1
      }
      retiveCartDetails(retrivedata).then(res => {
        if (res.data.status == "FAILURE") {
          setSelectStudiesArray([]);
          appDispatch({ type: 'ECSCart', payload: 0 })
          return;
        }
        if (res.data && typeof res.data.result != 'undefined' && res.data.result.cart_items.length > 0) {
          setSelectStudiesArray(res.data.result.cart_items)
          appDispatch({ type: 'ECSCart', payload: res.data.result.cart_items })
        } else if (res.data && typeof res.data.results != 'undefined' && res.data.results.cart_items.length > 0) {
          setTotalECSCartCount(res.data.total_results);
          setSelectStudiesArray(res.data.results.cart_items);
          appDispatch({ type: 'ECSCart', payload: res.data.results.cart_items })
        } else {
          //setSRCurrentArray(datatoslice);
        }
      }).then(() => {
        /// Extracting data for pretext filter
                const formOIDData = {
          "study_code": appState.studyCode
        }
         let mySet = [];
        getQueryFieldsData(formOIDData).then(res => {
        if(res && res.data && res.data.status.toLowerCase() === 'success') { 
          let fieldOIDResponse = res.data.result[0].formoid;
          fieldOIDResponse.map(field => {
            let formOID = Object.keys(field);
            field[formOID].map(qf => {
              mySet.push(qf);
            });
          });
          //console.log("myset",mySet) ;
          setpreTextFilterData(mySet);
        } else if(res.data.status.toLowerCase() === 'failure') {
          setpreTextFilterData(mySet);
        }
        }); 

        // if (appState.ecsdefaultcrfcart.length <= 0) {
        //   const retrivedata = {
        //     "study_code": props.studyCode,
        //     "doc_types": ["cart_items"],
        //     "filters": { "cart_type": ["CRF"], "OID": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.OID : '' }
        //   }
        //   let mySet = [];
        //   retiveCartDetails(retrivedata).then(res => {
        //     if (res.data.result && res.data.result.cart_items && res.data.result.cart_items.length > 0) {
        //       res.data.result.cart_items.map(item => {
        //         if (typeof item.form_preview_data != 'undefiend' && typeof item.form_preview_data.fields != 'undefined') {
        //           mySet = [...item.form_preview_data.fields, ...mySet];
        //         }

        //       })
        //       setpreTextFilterData(mySet);
        //     }

        //   });
        // } else {
        //   let mySet = [];
        //   let formoid = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '';
        //   let formname = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.DraftFormName : '';
        //   let studycode = props.studyCode
        //   appState.ecsdefaultcrfcart.map(item => {
        //     if (typeof item.form_preview_data != 'undefined' && typeof item.form_preview_data.fields != 'undefined') {
        //       if (item.study_code === studycode && item.OID === formoid && item.DraftFormName === formname) {
        //         mySet = [...item.form_preview_data.fields, ...mySet];
        //       }
        //     }
        //   });
        //   setpreTextFilterData(mySet);
        // }
        if (appState.cart_label_id.length == 0) {
          fetchCartLabel(props.studyCode).then((res) => {
            let cartlabelid = res.data.cart_count_details.filter((cd) => {
              return cd.label_status == "Shopping"
            })
            appDispatch({ type: 'CART_LABEL', payload: res.data.cart_count_details })
            if (cartlabelid.length) {

              appDispatch({ type: 'LABEL_ID', payload: cartlabelid[0].label_id })
              appDispatch({ type: 'LABEL_NAME', payload: cartlabelid[0].label_name })
            } else {
              appDispatch({ type: 'LABEL_ID', payload: '' })
              appDispatch({ type: 'LABEL_NAME', payload: '' })
            }
            setuseeffectflow(true)
          })
        } else {
          setuseeffectflow(true)
        }
      })
    })

}


  useEffect(() => {
    closepopupdom()
    let filtervalue = "";
    if (filteredArray.length > 0) {
      filtervalue = filteredArray;
      let findSecondfilter = filteredArray.find(elem => {
        return elem.filter_property === "study_code"
      })
      if (findSecondfilter != undefined) { setCopyBtnDisable(false) } else {
        setCopyBtnDisable(true)
      }
    } else {
      filtervalue = "";
      setCopyBtnDisable(true)
    }
    // if(finalData.searchText != ""){
    //   finalData.pageNo = 1;
    // }

    const data = Object.assign({ ...finalData, "filters": filtervalue });
    if (useeffectflow) {
      getFilteredResults(data).then(res => {
        if (res.data && typeof res.data.results != 'undefined') {
          setrecomendationLength(res.data.total_results);
          setSRCurrentArray(res.data.results)
          /* let cartitemlistName = selectStudiesArray.map(item => {
             if (item.item_type === "check") {
               return { name: item.CheckName, pstudy: item.parent_study_code }
             } else {
               return { name: item.DerivationName, pstudy: item.parent_study_code }
             }
           })
           var filteredresult = res.data.results;
           for (var i = 0; i < filteredresult.length; i++) {
             let fidnelem = {};
             var curr = filteredresult[i];
             if (cartitemlistName.length > 0) {
               if (curr.item_type === "check") {
                 cartitemlistName.map(elem => {
                   if (elem.name === curr.CheckName && elem.pstudy === curr.study_code) {
                     filteredresult.splice(filteredresult.indexOf(curr), 1);
                     //i--;
                   }
                 })
               } else {
                 cartitemlistName.map(elem => {
                   if (elem.name === curr.DerivationName && elem.pstudy === curr.study_code) {
                     filteredresult.splice(filteredresult.indexOf(curr), 1);
                     // i--;
                   }
                 })
               }
             }
           }
 
           setrecomendationLength(res.data.total_results);
           setSRCurrentArray(filteredresult) */
        }
        else {

          setSRCurrentArray([])
          setrecomendationLength(0);
        }
      });

    }

  }, [finalData]);

  const closepopupdom=()=>{
     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
      setNewWidth(false);
      setFlag(0);
  }

  const getCartItemsonCustomcheckAdd = (value) => {
    closepopupdom();
    toggleCustomModal(false);
     let ecsobj=appState.ecscountdata.filter((crfitem)=>crfitem.cart_item_id===props.ids)
    const retrivedata = {
      "study_code": props.studyCode,
      "doc_types": ["cart_items"],
      "filters": { "cart_type": ["ECS"], "FormOID": typeof appState.ecs_data != 'undefined' ? ecsobj[0].OID : '', 'cart_item_id': props.ids }
      ,"pageNo": currentECSPageNum
    }
    retiveCartDetails(retrivedata).then(res => {
      if (res && res.data) {
        const _data = {
          "data": {
            "study_code": props.studyCode,
            "doc_types": ["cart_items"],
            "cart_type": ["ecs"]
          }
        }
        getcommentAndCartCount(_data).then(result => {
          if (result && result.data) {
            appDispatch({ type: "ECS_Count_data", payload: result.data.results })
          }
        })
        setSelectStudiesArray(res.data.results.cart_items);
        setTotalECSCartCount(res.data.total_results);
        appDispatch({ type: 'ECSPageCountAdd', payload: { 'page_cmt_count': 0, 'page_cart_count': 1 } })
      }
    })
  }
  var currentPost = [];
  const paginate = (e, pageInfo) => {
    if (pageInfo) {
      let activePg = pageInfo.activePage;
      if (activePg !== currentPageNum) {
        currentPageNum = activePg;
      }
      var elmnt = document.getElementById("recList");
      elmnt.scrollIntoView(true);
    }
    //console.log("total pages", Math.ceil(recomendationLength / postsPerPage));
    var slicedData = [];
    //console.log("!filteredArray.length ", filteredArray.length);
    if (filteredArray.length === 0) {
      slicedData = [...SRCurrentArray];
    } else {
      slicedData = [...filteredArray];
    }
    // slicedData = [...Post];
    const indexOfLastPost = currentPageNum * dataPerPage;
    const indexOfFirstPost = indexOfLastPost - dataPerPage;
    currentPost = slicedData.slice(indexOfFirstPost, indexOfLastPost);
    //setFinalData({ ...finalData, "pageNo": currentPageNum });
    let data = {
      "study_code": props.studyCode,
      "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
      "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
      "pageNo": 1,
      "filters": [],
      "searchText": "",
      'cart_item_id': props.ids,
      'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
    }
    setFinalData({ ...data, "filters": filteredArray, "searchText": searchValue, "pageNo": currentPageNum });
  };
 const ecsCartPaginate= (e, pageInfo) => {
     let activePg;
    if (pageInfo) {
      activePg = pageInfo.activePage;
      if (activePg !== currentECSPageNum) {
         setECSCurrentPageNum(activePg);
      }
    }
   
   let ecsobject=appState.ecscountdata.filter((crfitem)=>crfitem.cart_item_id===props.ids)
   const retrivedata = {
        "study_code":props.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":activePg,
        "filters": { 
        "cart_type": ["ECS"], 
        "FormOID": typeof ecsobject != 'undefined' ? ecsobject.OID : '',
        'cart_item_id': props.ids
      } 
      }
      retiveCartDetails(retrivedata).then(res => {
        if (res.data.status == "FAILURE") {
          setSelectStudiesArray([]);
          appDispatch({ type: 'ECSCart', payload: 0 })
          return;
        }
        if (res.data && typeof res.data.results != 'undefined' && res.data.results.cart_items.length > 0) {
          // console.log("ecs cart count",res.data.total_results);
          // console.log("cart data",res.data.results.cart_items);
          setTotalECSCartCount(res.data.total_results);
          setSelectStudiesArray(res.data.results.cart_items)
          appDispatch({ type: 'ECSCart', payload: res.data.results.cart_items })
        } else {
          //setSRCurrentArray(datatoslice);
        }
      })
 }

  let studyTypeData = () => {
    if (SRCurrentArray && SRCurrentArray.length < 0) { return; }
    let _toreturn = [], selectedcheck = false, selectedValue = "";
    if (filteredArray && filteredArray.length > 0) {
      filteredArray.map(item => {
        if (item.filter_name === "generic" && (item.filter_value == "Study_Check" || item.filter_value == "Global")) {
          selectedValue = item.filter_value;
        }
      })
      if (selectedValue == "Study_Check") {
        for (var i = 0, len = filterstudyData.length; i < len; i++) {
          _toreturn.push({
            "key": filterstudyData[i],
            "text": filterstudyData[i],
            "type": "filter2",
            "value": filterstudyData[i]
          })

        }
      }
      if (selectedValue == "Global") {
        for (var i = 0, len = filterglobalData.length; i < len; i++) {
          _toreturn.push({
            "key": filterglobalData[i],
            "text": filterglobalData[i],
            "type": "filter2",
            "value": filterglobalData[i]
          })
        }
      }
      if (selectedValue == "") {
        for (var i = 0, len = filterallData.length; i < len; i++) {
          _toreturn.push({
            "key": filterallData[i],
            "text": filterallData[i],
            "type": "filter2",
            "value": filterallData[i]
          })
        }
      }
    } else {
      for (var i = 0, len = filterallData.length; i < len; i++) {
        _toreturn.push({
          "key": filterallData[i],
          "text": filterallData[i],
          "type": "filter2",
          "value": filterallData[i]
        })
      }
    }

    return _toreturn;

  }
  let checkTypeData = () => {
    let filterArray = [];
    const editcheckobj = [
      { key: "Global Standard", text: "Global Standard" },
      { key: "Global Flexible", text: "Global Flexible" },
      { key: "Study Specific", text: "Study Specific" },
      { key: "TherapeuticArea Standard", text: "Therapeutic Area Standard" },
      { key: "TherapeuticArea Flexible", text: "Therapeutic Area Flexible" }
    ];
    for (var i = 0, len = editcheckobj.length; i < len; i++) {
      var text = editcheckobj[i].text;
      var trimmedtext = '';
      if (text.length >= 18) {
        trimmedtext = text.substring(0, Math.min(text.length, 18)) + "...";
      }
      else {
        trimmedtext = text.substring(0, Math.min(text.length, 18));
      }
      var newValue = <Popup
        trigger={<span>{trimmedtext}</span>}
        content={text.length >= 18 ? text : ''}
        position='top center'
        disabled={text.length < 18 ? true : false}
      />
      filterArray.push({
        "key": editcheckobj[i].key,
        "text": newValue,
        "type": "filter5",
        "value": editcheckobj[i].key
      })
    }
    return filterArray;
  }

  // extracting data for pretext
  const preTextDataArray = () => {
    if (preTextFilterData.length > 0) {
      // let filterArray = [{
      //   "key": "",
      //   "text": "",
      //   "type": "filter3",
      //   "value": ""
      // }
      // ];
      let filterArray = [];
      let sortedArray = [];
      for (var i = 0, len = preTextFilterData.length; i < len; i++) {
        var text = preTextFilterData[i].PreText.replace(/<[^>]+>/g, '');
        var trimmedtext = '';
        if (text.length >= 14) {
          trimmedtext = text.substring(0, Math.min(text.length, 14)) + "...";
        }
        else {
          trimmedtext = text.substring(0, Math.min(text.length, 14));
        }
        var newValue = <Popup
          trigger={<span>{trimmedtext}</span>}
          content={text.length >= 14 ? text : ''}
          position='top center'
          disabled={text.length < 14 ? true : false}
        />

        filterArray.push({
          "key": `pretext${i}`,
          //"text": trimmedtext,
          "text": newValue,
          "type": "filter3",
          "value": preTextFilterData[i].FieldOID,
          "sort": trimmedtext
        })

      }
      
     sortedArray =  _.orderBy(filterArray, ['sort'],['asc']); // Use Lodash to sort array by 'name'
     return sortedArray;
    }
  }


  let markingGroupData = () => {
    let filterArray = [];
    const editcheckobj = ["DM from System","FM from System","SDP from System","Site from Clinical Review","Site from Data Manager","Site from Field Monitor", "Site from Medical Review", "Site from System"]

    for (var i = 0, len = editcheckobj.length; i < len; i++) {
      var text = editcheckobj[i];
      var trimmedtext = '';
      if (text.length >= 15) {
        trimmedtext = text.substring(0, Math.min(text.length, 15)) + "...";
      }
      else {
        trimmedtext = text.substring(0, Math.min(text.length, 15));
      }
      var newValue = <Popup
        trigger={<span>{trimmedtext}</span>}
        content={text.length >= 15 ? text : ''}
        position='top center'
        disabled={text.length < 15 ? true : false}
      />

      filterArray.push({
        "key": editcheckobj[i],
        "text": newValue,
        "type": "filter4",
        "value": editcheckobj[i]
      })
    }
    return filterArray;
  }
  let genericFilterData = () => {
    let dataarray = []
    const filtervalue = [
      { value: "ALL", text: "All" },
      { value: "Edit Checks", text: "Edit Checks" },
      { value: "Derivatives", text: "Derivations" },
      { value: "Global", text: "Global" },
      { value: "Study_Check", text: "Study Checks" }]
    for (var i = 0, len = filtervalue.length; i < len; i++) {
      dataarray.push({
        "key": filtervalue[i].value,
        "text": filtervalue[i].text,
        "type": "generic",
        "value": filtervalue[i].value
      })
    }

    return dataarray;
  }

  //filter and search
  const combinefilters = () => {
    //finalData.pageNo = 1;
     let data = {
      "study_code": props.studyCode,
      "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
      "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
      "pageNo": 1,
      "filters": [],
      "searchText": "",
      'cart_item_id': props.ids,
      'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
    }
    setFinalData({ ...data, "filters": filteredArray });
  }

  const handleSearch = (e, result) => {
    //console.log("filteredArray >>>>", filteredArray, finalData);
    // setFinalData({ ...finalData, "filters": filteredArray, "searchText": result.value });
    setSearchValue(result.value);
    resetCallingChecks();
    //console.log("finalData>>>>", finalData);
  }

  const handleFilter = (e, result) => {
    //console.log(e, result);
    resetCallingChecks();
    let resultValuePresent = true;
    filteredArray.map(item => {
      if (item.filter_property === result["data-filter"]) { resultValuePresent = false }
    })

    switch (result["data-filter"]) {
      case "Global":
        setdropDownValue(result.value);
        break;
      case "study_code":
        setstudyFilterValue(result.value);
        break;
      case "marking_group":
        setmakingGroupValue(result.value);
        break;
      case "FieldOID":
        setfieldLableValue(result.value)
        break;
      case "check_type":
        setcheckTypeValue(result.value);
        break;
      default:
        break;
    }
    if (!resultValuePresent) {
      if (result.value === "") {
        const elem = filteredArray.filter(item => { return item.filter_property !== result["data-filter"] })
        setFilteredArray(elem);


      } else {
        filteredArray.map(item => {
          if (item.filter_property === result["data-filter"]) {
            item.filter_value = result.value;
          }
        })
      }

    } else {
      if (result["data-filter"] === "Global") {
        const elem = {
          "filter_name": "generic",
          "filter_property": "Global",
          "filter_value": result.value
        }
        setFilteredArray([...filteredArray, elem]);
      }
      if (result["data-filter"] === "study_code") {
        const elem = {
          "filter_name": "filter2",
          "filter_property": "study_code",
          "filter_value": result.value
        }
        setFilteredArray([...filteredArray, elem]);
      }
      if (result["data-filter"] === "FieldOID") {
        const elem = {
          "filter_name": "filter3",
          "filter_property": "FieldOID",
          "filter_value": result.value
        }
        setFilteredArray([...filteredArray, elem]);
      }
      if (result["data-filter"] === "marking_group") {
        const elem = {
          "filter_name": "filter4",
          "filter_property": "marking_group",
          "filter_value": result.value
        }
        setFilteredArray([...filteredArray, elem]);
      }
      if (result["data-filter"] === "check_type") {
        const elem = {
          "filter_name": "filter5",
          "filter_property": "check_type",
          "filter_value": result.value
        }
        //console.log(oncheckTypeclose)
        setoncheckTypeclose(true)
        setFilteredArray([...filteredArray, elem]);
      }

    }
    //console.log(filteredArray);
    combinefilters();
  };// handlefilter array ends
  
  
  const copyallStudyCode = () => {
    finalData['filters'] = filteredArray;
    finalData['cart_label_name'] = appState.label_name;
    finalData['cart_label_id'] = appState.cart_label_id;
    finalData['form_parent_study'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '';
    finalData['cart_item_id'] = props.ids;
    finalData['assessment_id'] = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : '';
    copyallToCart(finalData).then(res => {
      if (res && res.data) {
        setopenCopyAllModal(true);
        setcopyallModalData(res.data);
        setSRCurrentArray([]);
        setrecomendationLength(0);
      }
    }).then(res => {
      const _data = {
        "data": {
          "study_code": props.studyCode,
          "doc_types": ["cart_items"],
          "cart_type": ["ecs"]
        }
      }
      getcommentAndCartCount(_data).then(res => {
        if (res && res.data) {
          appDispatch({ type: "ECS_Count_data", payload: res.data.results })
        }
      })
    })
  }
  const loadECS = () => {
    const data = {
      study_code: props.studyCode,
      form_oid:
        typeof appState.ecs_data != "undefined"
          ? appState.ecs_data.FormOID
          : "",
      parent_study:
        typeof appState.ecs_data != "undefined"
          ? appState.ecs_data.Form_study_code
          : "",
      pageNo: finalData.pageNo,
      filters: "",
      searchText: "",
      cart_item_id: props.ids,
      assessment_id:
        typeof appState.ecs_data != "undefined"
          ? appState.ecs_data.assessment_id
          : "",
      user_521: appState.unique_name,
      loadType: "ReLoadECSRecommendation"
    };
    getECSRecomendation(data)
      .then(res => {
        if (res.data.status.toUpperCase() == "FAILURE") {
          setrecomendationLength(0);
          setSRCurrentArray([]);
          setSelectStudiesArray([]);
          return;
        }
        if (res && res.data) {
          //datatoslice = res.data.results;
          setSRCurrentArray(res.data.results);
          // code for extracting stuyd code list
          let fetchedCount = appState.ecscountdata;
          let ecsobject = fetchedCount.filter(
            item => item.cart_item_id === props.ids
          );
          if (
            typeof res.data.study_code_list != "undefined" &&
            res.data.study_code_list
          ) {
            const parentStudyToPush = ecsobject.parent_study_code;
            const defaultitem = "";
            if (Object.keys(res.data.study_code_list).length > 0) {
              let itempresent = res.data.study_code_list.gl_list.find(item => {
                return item === parentStudyToPush;
              });
              let preffreditempresent = res.data.study_code_list.preferred_list.find(
                item => {
                  return item === parentStudyToPush;
                }
              );
              if (itempresent || preffreditempresent) {
                setfilterallData([
                  defaultitem,
                  ...res.data.study_code_list.gl_list,
                  ...res.data.study_code_list.preferred_list
                ]);
              } else {
                setfilterallData([
                  defaultitem,
                  ...res.data.study_code_list.gl_list,
                  ...res.data.study_code_list.preferred_list,
                  parentStudyToPush
                ]);
              }

              setfilterstudyData([
                defaultitem,
                ...res.data.study_code_list.preferred_list
              ]);
              setfilterglobalData([
                defaultitem,
                ...res.data.study_code_list.gl_list
              ]);
            }
          }
          setrecomendationLength(res.data.total_results);
          setstudyversion(res.data.study_version);
        } else {
          setrecomendationLength(0);
          setSRCurrentArray([]);
        }
      })
      .then(() => {
        /// Extracting data for pretext filter
        const formOIDData = {
          study_code: appState.studyCode
        };
        let mySet = [];
        getQueryFieldsData(formOIDData).then(res => {
          if (res && res.data && res.data.status.toLowerCase() === "success") {
            let fieldOIDResponse = res.data.result[0].formoid;
            fieldOIDResponse.map(field => {
              let formOID = Object.keys(field);
              field[formOID[1]].map(qf => {
                mySet.push(qf);
              });
            });
            //console.log("myset",mySet) ;
            setpreTextFilterData(mySet);
          } else if (res.data.status.toLowerCase() === "failure") {
            setpreTextFilterData(mySet);
          }
        });
        if (appState.cart_label_id.length == 0) {
          fetchCartLabel(props.studyCode).then(res => {
            let cartlabelid = res.data.cart_count_details.filter(cd => {
              return cd.label_status == "Shopping";
            });
            appDispatch({
              type: "CART_LABEL",
              payload: res.data.cart_count_details
            });
            if (cartlabelid.length) {
              appDispatch({
                type: "LABEL_ID",
                payload: cartlabelid[0].label_id
              });
              appDispatch({
                type: "LABEL_NAME",
                payload: cartlabelid[0].label_name
              });
            } else {
              appDispatch({ type: "LABEL_ID", payload: "" });
              appDispatch({ type: "LABEL_NAME", payload: "" });
            }
            setuseeffectflow(true);
          });
        } else {
          setuseeffectflow(true);
        }
      });
  };
  const TimeLabel = () =>{
    var respDate = sessionStorage.getItem("loadDate")
    return(
      (respDate !== undefined && respDate !== null && respDate !== "") ? <label>Recommendation Loaded On: {respDate} UTC</label> : <label>Recommendation Loaded On: N/A</label>
    )
  }
  const closeCopyAllModal = () => {
    setopenCopyAllModal(false);
    // window.location.reload(true);
    pageData();
    appDispatch({ type: 'ECSPageCountAdd', payload: { 'page_cmt_count': 0, 'page_cart_count': copyallModalData.hasOwnProperty("count") ? copyallModalData.count: 0 } }) 
  }
  
  const checkBorder = (details) => {
    let border = '';
    if (typeof details.cart_source != 'undefined' && details.cart_source === 'custom') {
      return border = '';
  } else{
    if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
      && (details.item_type === "check" || details.item_type === "derivation"))
      return border = 'solid #FDA42F 0.5px';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "derivation" && details.logline === false)
      return border = 'solid #CFE4F8 0.5px';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "check" && details.logline === false)
      return border = '';
  }
  }
  

  const checkBackground = (details) => {
    let background = '';
    if (typeof details.cart_source != 'undefined' && details.cart_source === 'custom') {
      return background = '#c6c6c6';
    }else{
    if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
      && (details.item_type === "check" || details.item_type === "derivation"))
      background = '#FCF9F2';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "derivation")
      background = '#E5EFF8';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "check")
      background = '';
    }
    return background
  }

  // const checkBorderLeft = (details) => {
  //   let borderLeft = '';

  //   if (details.logline === true)
  //     return borderLeft = 'solid #0460A9 3px';

  //   else if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
  //     && (details.item_type === "check" || details.item_type === "derivation"))
  //     return borderLeft = 'solid #FDA42F 0.5px';
  // }
  const checkBorderLeft = (details) => {
    let borderLeft = '';

    if (details.logline === true)
      return borderLeft = 'solid #0460A9 3px';
    if (typeof details.cart_source != 'undefined' && details.cart_source === 'custom') {
      return  borderLeft = '2px solid #9d9d9d';
    }
    else {
      if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
      && (details.item_type === "check" || details.item_type === "derivation")){
        return borderLeft = 'solid #FDA42F 0.5px';
      }
        
    }
   }


  const checkSourceFolderOID = (item) => {
    //console.log("inside check source",item.preview_data.after_selection);
    let alsCheckActions = item.preview_data.als_metadata.CheckActions;
    let alsCheckSteps = item.preview_data.als_metadata.CheckSteps;
    let alsDestFolders = item.preview_data.after_selection.dest_folder_oid;
    let count =0;
    let csCount = 0;
    if(alsCheckSteps && alsCheckSteps.length > 0) {
    alsCheckSteps.map((cs,index) => {
      if(cs.FolderOID !== ""){
        count ++;
        if(alsDestFolders && alsDestFolders.length > 0) {
        alsDestFolders.map((adf) => {
           if(adf.isUseradded && adf.checkstep && adf.checkstep === index) {
             csCount ++;
           }
        })
      }
      }
    })
    }
    let count1 =0;
    let caCount = 0;
    if(alsCheckActions && alsCheckActions.length > 0) {
    alsCheckActions.map((ca,index) => {
      if(ca.FolderOID !== ""){
        count1 ++;
        if(alsDestFolders && alsDestFolders.length > 0) {
        alsDestFolders.map((adf) => {
           if(adf.isUseradded && adf.checkaction && adf.checkaction === index) {
             caCount ++;
           }
        })
        }
      }
    })
    }
    // console.log("check steps", count , csCount);
    // console.log("check actions", count1, caCount);
    let _toreturn = false;
     if (typeof item.preview_data.after_selection !== 'undefined' && 
         item.preview_data.after_selection != [] && 
         typeof item.preview_data.after_selection.source_folder_oid !== 'undefined' &&
         item.preview_data.after_selection.source_folder_oid.length > 0 ) {
        _toreturn = true;
    } 
    if (typeof item.preview_data.after_selection !== 'undefined' && 
         item.preview_data.after_selection != [] && 
         typeof item.preview_data.after_selection.dest_folder_oid !== 'undefined' &&
         typeof item.preview_data.after_selection.source_folder_oid !== 'undefined' &&
         item.preview_data.after_selection.source_folder_oid.length > 0 &&
        item.preview_data.after_selection.dest_folder_oid.length > 0 && 
        count === csCount &&
        count1 === caCount) {
        _toreturn = false;
    } 
   
    
    if (item.item_type == "check") {
      let checksourcefolderOIdlength = [];
      let mappedfolderUserAdded = []

      if (typeof item.preview_data.als_metadata.CheckActions !== 'undefined') {
        item.preview_data.als_metadata.CheckActions.map(item => {
          if (item.FolderOID != "") {
            checksourcefolderOIdlength.push(item)
          }
        })
      }
      if (typeof item.preview_data.als_metadata.CheckSteps !== 'undefined') {
        item.preview_data.als_metadata.CheckSteps.map(item => {
          if (item.FolderOID != "") {
            checksourcefolderOIdlength.push(item)
          }
        })
      }

      if (typeof item.preview_data.after_selection !== 'undefined' && typeof item.preview_data.after_selection.dest_folder_oid !== 'undefined' && item.preview_data.after_selection.dest_folder_oid.length > 0) {
        item.preview_data.after_selection.dest_folder_oid.map(item => {
          if (typeof item.isUseradded !== 'undefined') {
            mappedfolderUserAdded.push(item)
          }
        })

        if (checksourcefolderOIdlength.length === mappedfolderUserAdded.length) {
          return false;
        }
      }
    }else{
      // Case for derivations 
      let checksourcefolderOIdlength = [];
      let mappedfolderUserAdded = []

      if (typeof item.preview_data.als_metadata.Derivation_info !== 'undefined') {
        if(item.preview_data.als_metadata.Derivation_info.FolderOID != ""){
          checksourcefolderOIdlength.push(item)
        }
      }
      if (typeof item.preview_data.als_metadata.DerivationSteps !== 'undefined') {
        item.preview_data.als_metadata.DerivationSteps.map(item => {
          if (item.FolderOID != "") {
            checksourcefolderOIdlength.push(item)
          }
        })
      }
      if (typeof item.preview_data.after_selection !== 'undefined' && typeof item.preview_data.after_selection.dest_folder_oid !== 'undefined' && item.preview_data.after_selection.dest_folder_oid.length > 0) {
        item.preview_data.after_selection.dest_folder_oid.map(item => {
          if (typeof item.isUseradded !== 'undefined') {
            mappedfolderUserAdded.push(item)
          }
        })

        if (checksourcefolderOIdlength.length === mappedfolderUserAdded.length) {
          return false;
        }
      }
    }


    return _toreturn;
  }
  const missingFields = (check) => {
    let fields = "";
    if(check.preview_data.ecs_metadata.Edit_checks.form_oid === "") {
      fields += "Form OID;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.form_name == "") {
      fields += "Form Name;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.user_requirement == "") {
      fields += "User Requirement;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_action == []) {
      fields += "Check Action;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_type == "") {
      fields += "Check Type;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_action.includes('Open Query') &&  (check.preview_data.ecs_metadata.Edit_checks.edit_check_message == [] || check.preview_data.ecs_metadata.Edit_checks.edit_check_message == "")) {
      fields += "Edit Check Message;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_action.includes('Open Query') && (check.preview_data.ecs_metadata.Edit_checks.requires_response == [] || check.preview_data.ecs_metadata.Edit_checks.requires_response == [])) {
      fields += "Requires Response;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_action.includes('Open Query') && (check.preview_data.ecs_metadata.Edit_checks.requires_manual_close == [] || check.preview_data.ecs_metadata.Edit_checks.requires_manual_close == "")) {
      fields += "Requires Manual Close;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_action.includes('Open Query') && (check.preview_data.ecs_metadata.Edit_checks.marking_group == [] || check.preview_data.ecs_metadata.Edit_checks.marking_group == [])) {
      fields += "Marking Group;";
    }
    if(check.preview_data.ecs_metadata.Edit_checks.check_type.toLowerCase() == "global flexible" && (check.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "" ||
    check.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "NA" ||
    check.preview_data.ecs_metadata.Edit_checks.user_parameter_modified == "N/A")) {
      fields += "User Parameter modified;";
    }
    if(check.preview_data.ecs_metadata.PD_Specs != {} && check.preview_data.ecs_metadata.PD_Specs.PDIdentifier !== undefined) {
      let PDIdentifierValue = check.preview_data.ecs_metadata.PD_Specs.PDIdentifier;
      let PDShortDesc = check.preview_data.ecs_metadata.PD_Specs.PDShortDescription.toLowerCase();
       if(check.preview_data.ecs_metadata.PD_Specs.PDIdentificationMethod == "") {
          fields += "PD Identification Method;";
        } 
        if((check.preview_data.ecs_metadata.PD_Specs.PDIdentificationMethod == "P") && (check.preview_data.ecs_metadata.Edit_checks.query_field == "" || check.preview_data.ecs_metadata.Edit_checks.query_field == [])) {
          fields += "Query Field;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.PDShortDescription == "") {
          fields += "PD Short Description;";
        } else if(check.preview_data.ecs_metadata.PD_Specs.PDIdentificationMethod == "P" && PDShortDesc.indexOf("p") !== 0) {
          fields += "PD Short Description;";
        }  else if(check.preview_data.ecs_metadata.PD_Specs.PDIdentificationMethod == "M" && PDShortDesc.indexOf("m") !== 0) {
          fields += "PD Short Description;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationTermforreporting == "") {
          fields += "Protocol Deviation Term for reporting;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.ProtocolDeviationCodedTerm == "") {
          fields += "Protocol Deviation Coded Term;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.ProtocolVisitNumberDescription == "") {
          fields += "Protocol Visit Number/Description;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.PDIdentifier == "") {
          fields += "PD Identifier;";
        } else {
          if(!((PDIdentifierValue.indexOf("INCL") === 0) ||
          (PDIdentifierValue.indexOf("EXCL") === 0) ||
          (PDIdentifierValue.indexOf("WITH") === 0) ||
          (PDIdentifierValue.indexOf("OTH") === 0) ||
          (PDIdentifierValue.indexOf("TRT") === 0) ||
          (PDIdentifierValue.indexOf("COMD") === 0))) {
            fields += "PD Identifier;";
          }
        }
        if(check.preview_data.ecs_metadata.PD_Specs.RequirementofMedicalReview == "") {
          fields += "Requirement of Medical Review;";
        }
        if(check.preview_data.ecs_metadata.PD_Specs.Blinded == "") {
          fields += "Blinded;";
        }

    }
    return fields;
  }
  const checkFormLength = (item) => {
    let _toreturn = false;
    if (typeof item.preview_data.after_selection !== 'undefined' && item.preview_data.after_selection != [] && typeof item.preview_data.after_selection.add_form !== 'undefined' &&
      item.preview_data.after_selection.add_form.length > 0) {
      _toreturn = true
    }
    if (typeof item.preview_data.after_selection !== 'undefined' &&
      typeof item.preview_data.after_selection.dest_add_form !== 'undefined' &&
      item.preview_data.after_selection.dest_add_form.length > 0) {
      item.preview_data.after_selection.dest_add_form.map(item => {
        if (typeof item.isUseradded !== 'undefined') {
          _toreturn = false
        }
      })

    }

    return _toreturn;
  }
  /* Search Icon click */
  const handleIconClick = () => {
    let data = {
      "study_code": props.studyCode,
      "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
      "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
      "pageNo": 1,
      "filters": [],
      "searchText": "",
      'cart_item_id': props.ids,
      'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
    }
    if (searchValue.length > 1 || searchValue.length == 0) {
      setFinalData({ ...data, "filters": filteredArray, "searchText": searchValue, "pageNo": 1 });
    }

  }

  const handleKeyDown = (e) => {
    ///setSearchValue(e.currentTarget.textContent);
    if (e.keyCode == 13) {
      if (searchValue.length > 1 || searchValue.length == 0) {
        let data = {
          "study_code": props.studyCode,
          "form_oid": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : '',
          "parent_study": typeof appState.ecs_data != 'undefined' ? appState.ecs_data.Form_study_code : '',
          "pageNo": 1,
          "filters": [],
          "searchText": "",
          'cart_item_id': props.ids,
          'assessment_id': typeof appState.ecs_data != 'undefined' ? appState.ecs_data.assessment_id : ''
        }
        setFinalData({ ...data, "filters": filteredArray, "searchText": searchValue, "pageNo": 1 });
      }
    }
  }
  const trimmedString = (str) => {
    let trimmedtext = '';
    if (str.length >= 150) {
      trimmedtext = str.substring(0, Math.min(str.length, 150)) + "...";
    }
    else {
      trimmedtext = str.substring(0, Math.min(str.length, 150));
    }
    let newString = <Popup
      trigger={<span>{trimmedtext}</span>}
      content={<span style = {{wordBreak: 'break-all'}}>{str.length >= 150 ? str : ''}</span>}
      position='top center'
      disabled={str.length < 150 ? true : false}
      wide = "very"
    />
  return newString;
  }
  const queryFieldApi = () => {
    const formOIDData = {
          "study_code": appState.studyCode
    }
    getQueryFieldsData(formOIDData).then(res => {
  if(res && res.data && res.data.status.toLowerCase() === 'success') {
    appDispatch({type: "QueryFields", payload:res.data.result})
  } else if(res.data.status.toLowerCase() === 'failure') {
   appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.globalError, type : "error", time: new Date()}})

 }
}); 
 }
 const getCallingChecksCount = (check) => {
     let totalChecks = [];
   if(check.calling_checks) {
       let keys = Object.keys(check.calling_checks);
     
       keys.map(CF => {
           check.calling_checks[CF].map(check => {
             totalChecks.push(check.CheckName);
           })
       })
       //console.log("total checks",totalChecks);
   }
   let uniqueChecks = [...new Set(totalChecks)];
   return uniqueChecks.length;
 }
 const resetCallingChecks = () => {
    currentPosts.map((post,i) => {
      let callingChecksDiv =  document.getElementById('callingChecksDiv'+i);
       let ccbtnId =  document.getElementById('CCBtn'+i);
      if(ccbtnId && ccbtnId.classList.value.indexOf("selected") !== -1) {
          callingChecksDiv.style.display = 'none';
          let classes = ccbtnId.className.split(" ");
          let selectedIndex = classes.indexOf("selected");
          classes.splice(selectedIndex,1);
          ccbtnId.className = classes.join(" ");
      }
  })
 
 }
 const showCallingChecks = (check,index) => {
  
  currentPosts.map((post,i) => {
      let callingChecksDiv =  document.getElementById('callingChecksDiv'+i);
       let ccbtnId =  document.getElementById('CCBtn'+i);
      if(i !== index) {
        callingChecksDiv.style.display = 'none';
        if(ccbtnId && ccbtnId.classList.value.indexOf("selected") !== -1) {
          let classes = ccbtnId.className.split(" ");
          let selectedIndex = classes.indexOf("selected");
          classes.splice(selectedIndex,1);
          ccbtnId.className = classes.join(" ");
        }
      } else {
        if(ccbtnId && ccbtnId.classList.value.indexOf("selected") !== -1) {
          let classes = ccbtnId.className.split(" ");
          //console.log("classes array",classes);
          let selectedIndex = classes.indexOf("selected");
          //console.log("selected index",selectedIndex)
          classes.splice(selectedIndex,1);
          //console.log("splice after classes",classes);
          ccbtnId.className = classes.join(" ");
        } else {
          ccbtnId.className = ccbtnId.className+" selected";
        }

       if(callingChecksDiv.style.display === 'inline'){
         callingChecksDiv.style.display = 'none';
       } else {
         callingChecksDiv.style.display = 'inline';
          fetchCallingChecksInfo(check);
       }
      }
  })
  
 }

 const isAlsupdate=(details)=>{
   return details.in_cart === "yes" ? details.hasOwnProperty("CheckName")?selectStudiesArray.filter(ss=>ss.CheckName===details.CheckName).length>0?selectStudiesArray.filter(ss=>ss.CheckName===details.CheckName)[0].protocol_version!=details.protocol_version?true:false:false:details.hasOwnProperty("DerivationName")?selectStudiesArray.filter(ss=>ss.DerivationName===details.DerivationName).length>0?selectStudiesArray.filter(ss=>ss.DerivationName===details.DerivationName)[0].protocol_version!=details.protocol_version?true:false:false:false:false
 }
  return (
    <div
      style={
        newWidth === true
          ? { width: "50%", margin: "2% 0" }
          : { width: "100%", margin: "2% 0" }
      }
    >  <CustomFormModal  formOID = {appState.ecs_data ? appState.ecs_data.FormOID:""} formName = {appState.ecs_data ? appState.ecs_data.DraftFormName : ""} open={openCustomModal} selecteddata={selectStudiesArray} onClose={closeCustomModal} closeOnDimmerClick addcustomtoCart={getCartItemsonCustomcheckAdd} parentCartId={props.ids} />
      <Modal size="mini" open={duplicateCheckModal} >
        <Icon name="close" size="small" circular={true} onClick={closeduplicateCheckModal} style={{ color: "#0460a9", cursor: "pointer", 'border': '1px solid #0460a9', "top": "2px", "right": "3px", "fontSize": "12px" }} />
        <Modal.Header>Add to cart</Modal.Header>
        <Modal.Content>
          <p>CheckName/DerviationName should be unique .</p>
        </Modal.Content>
      </Modal>

      <Modal size="small" open={openCopyAllModal} >
        <Modal.Header>Copy All</Modal.Header>
        {copyallModalData.status === 'SUCCESS' ? <Modal.Content>
          <p>{copyallModalData.count} Checks have been moved to cart.</p>
          {
            typeof copyallModalData.duplicate_list !== 'undefined' && copyallModalData.duplicate_list.length > 0 ?
              <p>{copyallModalData.duplicate_list.length} Duplicate checks found.</p>
              : <p>No duplicate checks found.</p>}
        </Modal.Content>: <Modal.Content>
      <p>{messages.serverError}</p>
        </Modal.Content>
          }
        <Modal.Actions>
          <Button negative onClick={closeCopyAllModal}>Close</Button>
        </Modal.Actions>
      </Modal>
      <Card fluid style={{ borderRadius: "0px", padding: "2%" }}>
        <Card.Content>
          <Grid>
            <GridRow>
              <GridColumn width={flag === 0 ? 3 : 10}>
                <b>Selected Edit Checks</b>
              </GridColumn>

              {
                flag === 0 ? <GridColumn width={10}>
                  {(flag === 0) ? <div style={{ 'width': '60%', float: "right" }}>
                    <span>
                      Showing {currentPosts.length} of {totalECSCartCount} results
                    </span>
                  </div> :
                    null
                  }

                </GridColumn> : null
              }

              <GridColumn width={flag === 0 ? 3 : 6} style={{ textAlign: "right" }} floated="right">
                {props && props.role && (props.role === Roles.RoleOptions[0].value) ? <SDiv style={{ cursor: "pointer" , float: "right"}} onClick={() => {toggleCustomModal(true);queryFieldApi();}}> <Icon name="file alternate outline" color="blue" ></Icon> Custom Edit Check</SDiv> : ''}
              </GridColumn>
            </GridRow>
          </Grid>


          {currentPosts.length > 0 ?
            currentPosts.map((details, index) => (
              <SRSegment style={{
                border: checkBorder(details), background: checkBackground(details),
                borderLeft: checkBorderLeft(details)
              }} className={(typeof details.ishiglight != 'undefined' && details.ishiglight) ? "selected" : ""}>
                <div>
                  <Grid padded>
                    <GridRow>
                      <GridColumn width={flag === 0 ? 6 : 10} style={{ display: "flex" }}>
                        {/* for warnings */}
                        {
                          (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible") && (details.item_type === "check" || details.item_type === "derivation") ?
                            (
                              <span style={{ justifyContent: "space-between", display: 'flex', width: '90%' }}>
                                <div style={{ 'width': '70%', 'float': 'left', 'wordBreak': 'break-all' }}>
                                
                                  <SRHeadingOneWarning>{details.item_type === "check" ? ((details.CheckName === "" && details.cart_source === "custom") ? "Custom Edit Check": details.preview_data.ecs_metadata.Edit_checks.validation_name) : details.DerivationName}
                            {(details.preview_data.als_metadata && details.preview_data.als_metadata.Check_info && details.preview_data.als_metadata.Check_info.CheckName !== details.preview_data.ecs_metadata.Edit_checks.validation_name)?"*":""}</SRHeadingOneWarning>
                                  
                                  <div><SRWarningHeadingDesc>Protocol V{details.study_version}
                                    {details.logline === true ? ' | Logline Check' : ''}
                                    {typeof details.cart_label_name != 'undefined' ? ` | ${details.cart_label_name}` : null}
                                  </SRWarningHeadingDesc>
                                  </div>
                                </div>
                                <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%', marginBottom: '15px' }}>
                                  <SRWarningHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                  }</SRWarningHeadingDesc>
                                 {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0) ? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                                </div>
                              </span>
                            )
                            : ""
                        }

                        {/* for correct derivations */}
                        {(details.item_type === "derivation" &&
                          (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                          (
                            <span style={{ justifyContent: "space-between", display: 'flex', width: '90%' }}>
                              <div style={{ 'width': '70%', 'float': 'left', 'wordBreak': 'break-all' }}>
                                <SRHeadingOne>{details.item_type === "check" ? ((details.CheckName === "" && details.cart_source === "custom") ? "Custom Edit Check": details.preview_data.ecs_metadata.Edit_checks.validation_name) : details.DerivationName}{(details.preview_data.als_metadata && details.preview_data.als_metadata.Check_info && details.preview_data.als_metadata.Check_info.CheckName !== details.preview_data.ecs_metadata.Edit_checks.validation_name)?"*":""}</SRHeadingOne>
                                <div><SRWarningHeadingDesc>Protocol V{details.study_version}
                                  {details.logline === true ? ' | Logline Check' : ''}
                                  {typeof details.cart_label_name != 'undefined' ? ` | ${details.cart_label_name}` : null}</SRWarningHeadingDesc></div>
                              </div>
                              <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%' }}>
                                <SRHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                }</SRHeadingDesc>
                               {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0) ? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                              </div>
                            </span>
                          )
                          : ""
                        }

                        {/* for correct check */}
                        {(details.item_type === "check" &&
                          (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                          (
                            <span style={{ justifyContent: "space-between", display: 'flex', width: '90%' }}>
                              <div style={{ 'width': '70%', 'float': 'left', 'wordBreak': 'break-all' }}>
                                <SRHeadingOne>{details.item_type === "check" ? ((details.CheckName === "" && details.cart_source === "custom") ? "Custom Edit Check": details.preview_data.ecs_metadata.Edit_checks.validation_name) : details.DerivationName}{(details.preview_data.als_metadata && details.preview_data.als_metadata.Check_info && details.preview_data.als_metadata.Check_info.CheckName !== details.preview_data.ecs_metadata.Edit_checks.validation_name)?"*":""}</SRHeadingOne>
                                <div><SRWarningHeadingDesc>Protocol V{details.study_version}
                                  {details.logline === true ? ' | Logline Check' : ''}
                                  {typeof details.cart_label_name != 'undefined' ? ` | ${details.cart_label_name}` : null}</SRWarningHeadingDesc></div>
                              </div>
                              <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%' }}>
                                <SRHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                }</SRHeadingDesc>
                                {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0)? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                              </div>
                            </span>
                          )
                          : ""
                        }
                      </GridColumn>
                      {flag === 0 ?
                        <GridColumn width="2">
                          {((details.item_type === "check" || details.item_type === "derivation") &&
                            (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")) ?
                            <SRWarningHeadingTwo>{typeof details.FieldOID != 'undefined' ? details.FieldOID.map((items, index) => {
                              if (details.cart_source === "custom") {
                                return (<span key={index} >{items}</span>)
                              } else {
                                return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>)
                              }

                            }) : details.FieldOID}</SRWarningHeadingTwo>
                            : ""}

                          {(details.item_type === "derivation") &&
                            (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                            <SRHeadingTwo>{typeof details.FieldOID != 'undefined' ? details.FieldOID.map((items, index) => {
                              if (details.cart_source === "custom") {
                                return (<span key={index} >{items}</span>)
                              } else {
                                return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>)
                              }
                            }) : details.FieldOID}</SRHeadingTwo>

                            : ""}

                          {(details.item_type === "check") &&
                            (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                            <SRHeadingTwo>{details.FieldOID.map((items, index) => {
                              if (details.cart_source === "custom") {
                                return (<span key={index}>{items}</span>)
                              } else {
                                return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>)
                              }
                              /* return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>) */
                            })}</SRHeadingTwo>
                            : ""}
                        </GridColumn> : null}


                      {(flag === 0) ?
                        ((details.item_type === "check" || details.item_type === "derivation") &&
                          (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible") ?
                          <GridColumn width={6}>
                            <UserDesc>{trimmedString(details.User_requirement)}</UserDesc>
                          </GridColumn>
                          : "")
                        : ""}

                      {(flag === 0) ?
                        ((details.item_type === "check") &&
                          (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                          <GridColumn width={6}>
                            <UserDesc>{trimmedString(details.User_requirement)}</UserDesc>
                          </GridColumn>
                          : "")
                        : ""}

                      {(flag === 0) ?
                        ((details.item_type === "derivation") &&
                          (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                          <GridColumn width={6}>
                            <UserDesc>{trimmedString(details.User_requirement)}</UserDesc>
                          </GridColumn>
                          : "")
                        : ""}
                      {!closePopup && (<>
                        <GridColumn
                          width={flag === 0 ? 2 : 5}
                          floated="right"
                        >
                          <div  style={{
                            float: "right",
                            display: "flex",
                            justifyContent: "space-evenly",
                          }} >
                          <SelectedStudyCRFPopup flag = {flag} from="ecs" editData={editData} editData1={editData1} color={"#0460a9"} indexx={details.cart_source === 'custom'?1:2} data={details} parameter={param} from="ecs" cartdata={currentPosts} role={props.role} cartId  = {props.ids}/>
                          <SelectedStudyCRFPopup flag = {flag} from="ecs" editData={editData} editData1={editData1} color={"#0460a9"} indexx={0} data={details} parameter={param} from="ecs" cartdata={currentPosts} role={props.role} cartId  = {props.ids} />
                          {props && props.role && (props.role === Roles.RoleOptions[0].value) ?
                            <Icondelete
                              flag = {flag}
                              width = 'undefined'
                              content="Confirm Delete?"
                              name="minus"
                              handleDeleteCB={() => handleRemove(details, index)}
                            /> : ''}
                            </div>
                        </GridColumn>
                        <div id={'callingChecksDiv'+index} style = {{display:'none', backgroundColor:'#EDEDED',border: '1px solid #fafafa',marginLeft:'10px',marginTop:'10px',width:'98%',marginRight:'0px',padding:'15px',paddingBottom:'25px'}}>
                        <Grid>
                        {callingChecksCFs.map(CF => (
                        <Grid.Row style={{marginLeft:'15px',marginTop:'20px',marginRight:'8px',paddingTop:'0px',paddingBottom:'0px'}}>
                          <div style = {{display:'inline-flex'}}>
                        <GridColumn width = {4} style={{marginTop:'5px',marginLeft:'5px',minWidth:'180px'}}>{CF}</GridColumn>
                        <Grid.Column width={12}>
                        <div style={{display:'flex', flexWrap : 'wrap'}}>
                        {callingChecksInfo[CF].map ((checkInfo,position) =>(
                          <React.Fragment>
                        <GridColumn width = {2} style={{padding:'5px 0px 5px 0px'}}>
                        {(checkInfo.is_shoppable) ?
                        (checkInfo.inCart ?
                        <label style={{color:'black',padding:'5px',borderRadius:'5px',margin:'15px 5px 15px 5px',backgroundColor:'#EDEDED',cursor:'none',border : '1px solid #0460A9',minHeight:'25px',lineHeight:'5px',fontSize:'0.875rem', fontFamily: 'Segoe UI Regular'}}>
                        <span><i class="check icon"></i> {checkInfo.CheckName}</span>
                        </label>
                         :
                         <label style={{color:'black',padding:'5px',borderRadius:'5px',margin:'15px 5px 15px 5px', backgroundColor:'#EDEDED',cursor:'none',border : '1px solid #EB9A1D',minHeight:'25px',lineHeight:'5px',fontSize:'0.875rem', fontFamily: 'Segoe UI Regular'}}>
                        <span><i class="question icon"></i>{checkInfo.CheckName}</span>
                        </label>
                         ): 
                        <label style={{color:'black',padding:'5px',borderRadius:'5px',margin:'15px 5px 15px 5px',backgroundColor:'#EDEDED',cursor:'none',border : '1px solid #9D9D9D',minHeight:'25px',lineHeight:'5px',fontSize:'0.875rem', fontFamily: 'Segoe UI Regular'}}>
                        <i class="exclamation icon"></i>  {checkInfo.CheckName}
                        </label>}
                        </GridColumn>  
                          </React.Fragment>
                        ))}
                        

                         </div>
                        </Grid.Column>
                        </div>
                        </Grid.Row>
                        )
                          )}
                            </Grid>
                        </div>
                        <GridColumn width={16}>
                          <div style={{ display: "inline-block", marginTop: "0px" }}>

                            {details.cart_source !== "custom" && details.compatibility.ActionType !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to incompatible Check Action.</SRWarnings>
                              : ""}
                            {details.cart_source !== "custom" && details.compatibility.FormOID !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to FormOID mismatch.</SRWarnings>
                              : ""}
                            {details.cart_source !== "custom" && details.compatibility.FieldOID !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to FieldOID mismatch.</SRWarnings>
                              : ""}
                            {missingFields(details) !== "" ?
                              <SRWarnings><span style = {{fontWeight:'bold'}}>Missing Fields/Incorrect Information:</span> {missingFields(details)}</SRWarnings>
                            :""}
                            {checkSourceFolderOID(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                              <SRErrors  >This is a folder level check (edit check/ derivation). Please select the appropriate Folder names from the dropdown for the check against the Folder OIDs from source check.</SRErrors>
                              : ""}
                            {checkFormLength(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                              <SRErrors  >This edit check has Check Action ‘AddForm’. Please select the appropriate Form name from the dropdown for the check against the Form OIDs from source check.</SRErrors>
                              : ""}
                          </div>
                        </GridColumn>

                      </>
                      )}
                      {closePopup && (<>
                        <GridColumn
                          width={flag === 0 ? 2 : 5}
                          floated="right"
                          style={{
                            marginRight: "-20px",
                            display: "flex",
                            justifyContent: "space-evenly",
                          }}
                        >

                          <span>
                            <SelectedStudyCRFPopup flag = {flag} from="ecs" editData={editData} editData1={editData1} color={"#0460a9"} indexx={details.cart_source === 'custom'?1:2} data={details} parameter={param} from="ecs" cartdata={currentPosts} cartId  = {props.ids}/>
                            <CustomFormModal
                              open={openCustomModal}
                              onClose={closeCustomModal}
                              formName = {appState.ecs_data.DraftFormName}
                              formOID = {appState.ecs_data ? appState.ecs_data.FormOID:""}
                              closeOnDimmerClick
                            ></CustomFormModal>
                            <SelectedStudyCRFPopup flag = {flag} from="ecs" editData={editData} editData1={editData1} color={"#0460a9"} data={details} parameter={param} from="ecs" cartdata={currentPosts} cartId  = {props.ids} />
                            {props && props.role && (props.role === Roles.RoleOptions[0].value) ? <StyledAddIcon
                              name="minus"
                              size="small"
                              circular
                              onClick={() => handleRemove(details, index)}
                            /> : ''}
                          </span>

                        </GridColumn>
                        <GridColumn width={16}>
                          <div style={{ display: "inline-block", marginTop: "2%" }}>

                            {details.cart_source !== "custom" && details.compatibility.ActionType !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to incompatible Check Action.</SRWarnings>
                              : ""}
                            {details.cart_source !== "custom" && details.compatibility.FormOID !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to FormOID mismatch.</SRWarnings>
                              : ""}
                            {details.cart_source !== "custom" && details.compatibility.FieldOID !== "compatible" ?
                              <SRWarnings  >Check is not compatible with target ALS due to FieldOID mismatch.</SRWarnings>
                              : ""}
                            {checkSourceFolderOID(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                              <SRErrors  >This is a folder level check (edit check/ derivation). Please select the appropriate Folder names from the dropdown for the check against the Folder OIDs from source check</SRErrors>
                              : ""}
                            {checkFormLength(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                              <SRErrors  >This edit check has Check Action ‘AddForm’. Please select the appropriate Form name from the dropdown for the check against the Form OIDs from source check.</SRErrors>
                              : ""}
                              {details.User_requirement === "" && details.preview_data.PD_Specs && details.preview_data.PD_Specs['PDIdentificationMethod'] === "P" ?
                              <SRErrors  >User Requirement is required</SRErrors>
                              : ""}

                          </div>
                        </GridColumn>
                      </>
                      )}
                    </GridRow>
                  </Grid>
                </div>
              </SRSegment>
            ))
            : "Please select the edit checks from the recommendations section"}
          {selectStudiesArray.length > 0 ? <Grid.Row>
            <Grid.Column>
             <StyledPagination
                  onPageChange={ecsCartPaginate}
                  totalPages={Math.ceil(totalECSCartCount/10)}
                  firstItem={null}
                  lastItem={null}
                  prevItem={{ content: <Icon name="angle left" />, icon: true }}
                  nextItem={{
                    content: <Icon name="angle right" />,
                    icon: true,
                  }}
                  activePage={currentECSPageNum}

                />
            </Grid.Column>
          </Grid.Row> : null}

        </Card.Content>
        <div id = "recList"></div>
      </Card>

      <Card fluid style={{ borderRadius: "0px", padding: "2%" }}>
        <Card.Content>
                  {
                    (flag ===0 ) ? <Grid style={{ marginBottom: "2rem" }} style={{display: "flex", justifyContent: "space-between", flexDirection: "row", border:"1px solid #0460a9", borderRadius:"5px", padding:"5px"}}>
                        <GridRow width={flag === 0 ? 6 : 0} style = {{display:"flex", justifyContent:"center", flexDirection: "row", fontWeight:"bold"}}>
                          <label>Click 'Recommend' to get recommendations or when any changes in study recommendations or version updates in selected studies and global library</label>
                        </GridRow>
                        <GridColumn width={flag === 0 ? 2 : 5} >
                        <UpdateButton className="loadbutton" onClick={() => loadECS()} style={{display:"flex", justifyContent:"left"}}>
                            Recommend
                        </UpdateButton>
                        </GridColumn>
                        <GridColumn width={flag === 0 ? 6 : 0}>
                          <TimeLabel></TimeLabel>
                        </GridColumn>
                    </Grid>
                    : ""
                  }
          


          <Grid style={{ marginBottom: "2rem" }}>
          <GridRow>
              <GridColumn width={3}>
                <b>Recommendations</b>
              </GridColumn>

              <GridColumn
                width={flag === 0 ? 8 : 2}
                style={{ display: "flex", justifyContent: "space-evenly" }}
              >
                {(flag === 0) ?
                  <div>
                    <span>
                      Showing {SRCurrentArray.length} of {(recomendationLength > SRCurrentArray.length) ? recomendationLength : SRCurrentArray.length} results
                    </span>

                  </div>
                  : ""}
              </GridColumn>

              <GridColumn width={flag === 0 ? 2 : 11} >
              <UpdateButton disabled={copybtnDisable ? true : false} onClick={() => copyallStudyCode()}>
                  Copy All
              </UpdateButton>
              </GridColumn>
              {flag === 0 ?
                <GridColumn width={flag === 0 ? 3 : 5}>
                  <StyledSearchDiv>
                    <Search
                      data-filter="search"
                      showNoResults={false}
                      placeholder="Search"
                      className={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code == "Custom" ? "disabled" : ""}
                      onSearchChange={handleSearch}
                      onKeyDown={handleKeyDown}
                      value={searchValue}
                      icon={<Icon name="search" style={{ cursor: 'pointer', pointerEvents: 'all' }} onClick={handleIconClick}
                      />}
                    />
                  </StyledSearchDiv>
                </GridColumn> : null}

            </GridRow>
            {
              flag === 0 ? <GridRow>
                <GridColumn width={flag === 0 ? 3 : 5} style={{ paddingRight: "2%" }} >
                  <StyledSearch>
                    <StyledDropdown
                      data-filter="Global"
                      clearable
                      placeholder="Generic Filter"
                      fluid
                      disabled={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code == "Custom" ? true : false}
                      selection
                      options={genericFilterData()}
                      onChange={handleFilter}
                      clearable={true}
                      value={dropDownValue}
                      selectOnBlur={false}
                    />
                  </StyledSearch>
                </GridColumn>
                <GridColumn width={flag === 0 ? 3 : 5} style={{ paddingRight: "2%" }}>
                  <StyledSearch>
                    <StyledDropdown
                      data-filter="study_code"
                      clearable
                      placeholder="Study Codes"
                      fluid
                      disabled={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code == "Custom" ? true : false}
                      selection
                      options={studyTypeData()}
                      onChange={handleFilter}
                      clearable={true}
                      selectOnBlur={false}
                      value={studyFilterValue}
                    />
                  </StyledSearch>
                </GridColumn>
                <GridColumn width={flag === 0 ? 3 : 5} style={{ paddingRight: "2%" }}>
                  <StyledSearch>
                    <StyledDropdown
                      data-filter="FieldOID"
                      clearable
                      placeholder="Field Label"
                      fluid
                      disabled={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code
                       == "Custom" ? true : false}
                      selection
                      options={preTextDataArray()}
                      onChange={handleFilter}
                      clearable={true}
                      selectOnBlur={false}
                      value={fieldLableValue}
                    />
                  </StyledSearch>
                </GridColumn>
                <GridColumn width={flag === 0 ? 3 : 5} style={{ paddingRight: "2%" }}>
                  <StyledSearch>
                    <StyledDropdown
                      data-filter="marking_group"
                      clearable
                      placeholder="Marking Group"
                      fluid
                      disabled={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code == "Custom" ? true : false}
                      selection
                      options={markingGroupData()}
                      onChange={handleFilter}
                      clearable={true}
                      selectOnBlur={false}
                      value={makingGroupValue}
                    />
                  </StyledSearch>
                </GridColumn>
                <GridColumn width={flag === 0 ? 4 : 5}>
                  <StyledSearch>
                    <StyledDropdown
                      data-filter="check_type"
                      clearable
                      placeholder="Check Type"
                      fluid
                      disabled={typeof appState.ecs_data !=='undefined'&&appState.ecs_data.Form_study_code == "Custom" ? true : false}
                      selection
                      options={checkTypeData()}
                      onChange={handleFilter}
                      clearable={true}
                      closeOnChange={oncheckTypeclose}
                      selectOnBlur={false}
                      value={checkTypeValue}
                    />
                  </StyledSearch>
                </GridColumn>

              </GridRow> : null
            }

          </Grid>

          {SRCurrentArray && SRCurrentArray.length > 0 ? SRCurrentArray.map((details, index) => (
            <SRSegment style={{
              border: details.item_type === 'derivation' && details.logline === false ? 'solid #ADD4F7 0.5px' : '',
              border: details.item_type === 'check' && details.logline === false ? '' : '',
              background: details.item_type === 'derivation' ? '#E5EFF8' : '',
              borderLeft: details.logline === true ? 'solid #0460A9 3px' : '',
            }} className={typeof details.ishiglight != 'undefined' && details.ishiglight ? "selected" : ""}>
              <div>
                <Grid padded>
                  {/* <GridRow>
                    <GridColumn width={flag === 0 ? 6 : 10} style={{ display: "flex" }}>
                      <div style={{ 'width': '70%', 'float': 'left', 'wordBreak': 'break-all' }}>
                        <SRHeadingOne>{details.item_type === "check" ? details.CheckName : details.DerivationName}</SRHeadingOne>
                        <GridRow>{details.logline === true ? 'Logline Check' : ''}</GridRow>
                      </div>
                      <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%' }}>
                        <SRHeadingDesc >{details.source_type === "ALS" ? details.study_code : "Global Library"}</SRHeadingDesc>
                      </div>



                    </GridColumn>
                    <GridColumn width={flag === 0 ? 2 : 9}>
                      <SRHeadingTwo>{details.FieldOID.map((items, index) => {
                        return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>)
                      })}</SRHeadingTwo>
                    </GridColumn>

                    {(flag === 0) ?
                      <GridColumn width={6}>
                        <SRHeadingTwo style={{wordBreak:'break-all'}}>{details.User_requirement}</SRHeadingTwo>
                      </GridColumn>
                      : ""}
                    <GridColumn
                      width={flag === 0 ? 2 : 3}
                      floated="right"
                      style={{
                        marginRight: "-20px",
                        display: "flex",
                        justifyContent: "space-evenly",
                      }}
                    >

                      <RecommendedStudyCRFPopup details={details} editData={closerecommendationPopup} editData1={openrecommendationPopup} handleAdd={handleAdd} checkname={details.item_type === "check" ? details.CheckName : details.DerivationName} type={details.item_type} role={props.role} />

                      {details.in_cart === "yes" ? 
                      <div style={{ marginRight: "7px", color:'#0460A9'}}>
                        Added to cart
                        </div>
                      : null}
                       
                      {props && props.role && (props.role === Roles.RoleOptions[0].value) && details.in_cart === "no"?
                        <div style={{ marginRight: "7px", "cursor": "pointer" }}><img width="30px" src={plus_outline} onClick={() => handleAdd(details, index)} /></div> : ''}

                    </GridColumn>

                  </GridRow> */}
                  <GridRow>
                    <Grid.Column width={flag === 0 ? 4 : 9} style={{ justifyContent: "space-around", wordBreak: "break-word" }}>
                      <SRHeadingOne>{details.item_type === "check" ? details.CheckName : details.DerivationName}</SRHeadingOne>
                      <GridRow>{details.logline === true ? 'Logline Check' : ''}</GridRow>
                    </Grid.Column>
                    <Grid.Column width={flag === 0 ? 2 : 4} style={{ wordBreak: "break-word" }}>
                      <SRHeadingDesc >{details.protocol_version}</SRHeadingDesc>
                    </Grid.Column>

                    {(flag === 0) ? <GridColumn width={flag === 0 ? 2 : 5}>
                      <SRHeadingTwo>{details.FieldOID.map((items, index) => {
                        return (<span key={index} data-tooltip={details.PreText[0].replace(/<[^>]+>/g, '')} >{items}</span>)
                      })}</SRHeadingTwo>
                    </GridColumn> : ""}
                    {(flag === 0) ?
                      <GridColumn width={5}>
                        <UserDesc>{trimmedString( details.User_requirement ) }</UserDesc>
                      </GridColumn>
                      : ""}
                    <GridColumn
                      width={flag === 0 ? 3 : 3}
                      floated="right"
                      style={{

                        textAlign: "right",
                        justifyContent: "space-evenly",
                      }}
                    >
                      <div style={details.in_cart === "yes" && isAlsupdate?{ float: "right"}:{float: "right",display: "flex" }}>
                        
                        {details.in_cart === "yes" ? isAlsupdate(details) ?
                        <span style={{ color: '#F5A623', textAlign: "right", float: "right" ,paddingBottom:'5px'}}>&#10003; Old version added to cart</span>:
                        <span style={{ color: '#0460A9', textAlign: "right", float: "right" }}>&#10003; Added to cart</span>
                          : null}
                          <RecommendedStudyCRFPopup flag = {flag} details={details} editData={closerecommendationPopup} editData1={openrecommendationPopup} handleAdd={handleAdd} checkname={details.item_type === "check" ? details.CheckName : details.DerivationName} type={details.item_type} role={props.role} isAlsupdate={isAlsupdate(details)} />

                        {props && props.role && (props.role === Roles.RoleOptions[0].value) && details.in_cart === "no" ?
                          <div style={{ marginRight: "0px", "cursor": "pointer" }}><img width= {flag === 0? "30px": "20px"} src={plus_outline} onClick={() => handleAdd(details, index)} /></div> : ''}
                      </div>
                    </GridColumn>
                  </GridRow>
                </Grid>
              </div>
            </SRSegment>
          ))
                    : <GridRow style={{ 'padding': "20px 0", 'textAlign': 'center' }}>{messages.crfMessage}</GridRow>}
          {SRCurrentArray && SRCurrentArray.length > 0 ?<>
             <Grid.Row style={{display:'flex',justifyContent:'flex-end',marginTop:'3%'}}>
          <Grid.Column
                width={newWidth?2:3}
                textAlign="center"
                style={{textAlign:newWidth?'left':'center',marginTop:'1em',marginRight:'1em',fontFamily : "Segoe UI Regular" }}
              >
                  <span>
                    Showing {SRCurrentArray.length} of {(recomendationLength > SRCurrentArray.length) ? recomendationLength : SRCurrentArray.length} results
                  </span>
             
              </Grid.Column>
              <GridColumn style={{textAlign:newWidth?'left':'center',marginBottom:'2em'}}>
                <StyledPagination
                  onPageChange={paginate}
                  totalPages={Math.ceil(recomendationLength / postsPerPage)}
                  firstItem={null}
                  lastItem={null}
                  prevItem={{ content: <Icon name="angle left" />, icon: true }}
                  nextItem={{
                    content: <Icon name="angle right" />,
                    icon: true,
                  }}
                  activePage={finalData.pageNo}

                />
              </GridColumn>
              </Grid.Row>
            </>
            : null}
        </Card.Content>
      </Card>

    </div>
  );
}

export { Recommendations };
