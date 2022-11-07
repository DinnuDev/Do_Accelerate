import React, { useState, useEffect, useContext,useRef,forwardRef,useImperativeHandle } from "react";
import {
  Icon,
  Grid,
  Form,
  Segment,
  Dropdown,
  Radio,
  Table,
  Input,
  Tab,
  GridColumn,
  Popup,
  GridRow,
  Divider,
  Breadcrumb,
  Ref,
  TextArea,
  Button,
  Pagination
} from "semantic-ui-react";
import { SubHeadings } from "../../Components/Typography/Typography";
import styled from "styled-components";
import { TopBorderedGrid } from "../../Components/Grids/Grids";
import { StyledCheckBox } from "../../Components/Forms/FormFields";
import { Heading3, Heading1 } from "../../Components/Headings/headings";
//import MetaForm from "./MetaForm";
import CRFModal from "./CRFModal";
import Comments from "./Comments";
import Post from "../../Store/CRFRecommendation.json";
import { AppContext } from "../../Store/AppContext";
import { getCRFPreviewDetails , updateCRFRecommendations,getCartCommentDetails,addCRFRecommendations} from "../../Services/CRFServices";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  SRHeadingThree,
} from "../../Components/Headings/headings";
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm'
import ReactHtmlParser from 'react-html-parser'
import Roles from '../../Utils/Roles.json';
import ic_chat_bubble_outline_24 from "../../Assets/img/ic_chat_bubble_outline_24.svg";
import { Link } from "@reach/router";
import Fullscreen from "react-full-screen";
import assessmentschedule from '../../Assets/img/assessmentschedule.svg';
import eye_outline from "../../Assets/img/eye_outline.svg";
import comment_outline from "../../Assets/img/comment_outline.svg";
import CustomFormModal from "./CustomFormModal";
import { uniqBy,sortBy } from 'lodash';
import moment from 'moment';
import messages from '../../Utils/messages.json';
import DraftFormNameEditModal from './DraftFormNameEditModal'

const StyledPopUp = styled(Popup)`
  &&&&.ui.right.center.popup:before {
    top: 48%
  }
  &&&&.ui.popup:before {
    width: 0.9em;
    height:0.9em
  }
  &:before{
    display:none
  }
`;

const options = [
  { key: "screening", text: "Screening", value: "screening" },
  { key: "medicalHistory", text: "Medical History", value: "medicalHistory" },
  { key: "visit1", text: "Visit 1", value: "visit1" },
  { key: "visit2", text: "Visit 2", value: "visit2" },
  { key: "visit3", text: "Visit 3", value: "visit3" },
  { key: "visit4", text: "Visit 4", value: "visit4" },
];


const FLDButton = styled(Button)`{
  &&&& {
      background-color: #0460A9;
      color: white;
      border-radius: 0;
      width:116px;
      margin-right:-1em;
  }
}`;
const StyledForm = styled(Form)`
  &&&& {
    text-align: left;
  }
`;

const StyledInput = styled(Input)`
  &.ui.input > input {
    border-radius: 0px;
    width : 50%;
    height:10px;
    pointer-events:none;
  }
`;

const PopupBodydiv =  styled.div`
  {
   &&&&{
     height: 65vh;
    overflow-y: auto;
    padding: 10px 20px;
    margin-bottom:30px
   }
  }
`;

const StyledTab = styled(Tab)`
  {
    font-family : Segoe UI Semibold;
    &&&& {
      width:100%;
      .ui.attached.menu {
        border-bottom : none;
      }
      .ui.tabular.menu .active.item{
        background: none #fff;
        font-family : Segoe UI Semibold;
        color: #0460a9;
        border-top-width: 1px;
        border-color: #0460a9;
        font-weight: 700;
        margin-bottom: -1px;
        box-shadow: none;
        border-radius: .28571429rem .28571429rem 0 0!important;
        border-top: 0;
        border-left: 0;
        border-right: 0;
        border-bottom: ${props=>props.isSelected?'1px solid':''};
      }
    }
  }
`;


const ResponsiveDiv = styled.div`
   {
    &&&& {
       width: ${props=>props.fs?'100%':'41vw'} ; 
    }
  }
`
const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    color: #0460a9;
    border: 1px solid #0460a9;
    cursor: pointer;
  }
  background-color: #f1f9ff;
`;

const StyledForms = styled(Form)`
  text-align: left;
  /* padding: 0px 15px 0px 15px; */
`;

const StyledBackground = styled.span`
  background: #f1f9ff;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
  font-family : Segoe UI Semibold;
`;

const CommentIcon = styled(Icon)`
  color: #5291dd;
`;

const CircleIcon = styled(Icon)`
  color: #bce0fd;
`;

const TextStyle = styled.span`
  font-size: 10px;
  font-family : Segoe UI Semibold;
`;

const TitleStyle = styled.span`
  font-size: 0.875rem;
  font-family : Segoe UI Regular;
`;

const StyledInfo = styled(Icon)`
  &&&& {
    border: 1px solid #bce0fd;
    color: #0460a9;
    margin-top: 5px;
    margin-right: 10px;
    margin-left: 15px;
    cursor:pointer;
  }
  &:hover {
    background: "blue";
  }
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
}`

const Badge = styled.div`{
  position: absolute;
  top: -16px;
  right: 3px;
  //padding: 5px 10px;
  border-radius: 50%;
  //background-color: red;
  color: #0460a9;
//   border-radius: 50%;
// padding: 7px 4px;
// background: #fff;
// border: 1px solid #0460a9;
// color: #666;
// //font: 8px Arial,sans-serif;
// font-size:70%;
// line-height: 0px;
// position: absolute;
// top: -12px;
// right: -4px;

}`;
const BadgeNew = styled.div`{
    position: absolute;
  top: -16px;
  right: -3px;
  //padding: 5px 10px;
  border-radius: 50%;
  //background-color: red;
  color: #0460a9;
// border-radius: 50%;
// padding: 7px 4px;
// background: #fff;
// border: 1px solid #0460a9;
// color: #666;
// //font: 8px Arial,sans-serif;
// font-size:70%;
// line-height: 0px;
// position: absolute;
// top: -12px;
// right: -9px;

}`;


const StyledDropdown = styled(Dropdown)`
  &&&& {
    color: #0460a9;

    border-radius: 0;
    pointer-events:none;
  
  }



  &.ui.fluid.selection.dropdown {
    min-height: 0;

    height: 18px;

    //width: 10px;

    line-height: 1px;
  }

  &.ui.fluid.dropdown > .dropdown.icon {
    top: 4px;
  }

  &.ui.selection.active.dropdown .menu {
  }
`;

const StyledRadio = styled(Radio)`
  background-color: blue;
`;

const StyledBorder = styled.span`
  border-bottom: 1px solid black;
`;
// const StyledSegment = styled(Segment)`
//   background-color:#E8E5E5;
// `;
const StyledDivider = styled(Divider)`
  width: 100%;
`;

const PencilIcon = styled(Icon)`
  color: #0460a9;
`;

const MessageIcon = styled(Icon)`
  color: #0460a9;
  cursor:pointer;
`;

const Heading = styled.div`
  text-align: left;
  font-size: 1rem;
  font-weight: bold;
  font-family: Segoe UI Semibold;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
  cursor:pointer;
`;

const SubHead = styled.div`
  text-align: left;
  font-size: 14px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;
const MetaRow = styled(GridRow)`{
  &&&&{
    &.ui.grid>.row:not(:last-child){
      border-bottom : 1px solid #d4d4d5;
    }
  }
}`;
const SubHeading = styled.div`
  text-align: left;
  font-size: 10px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;

const StyledHead = styled.div`
  font-size: 13px;
  display : inline;
  font-family:Segoe UI  Regular;

  color: #0460a9;
  cursor:pointer;
`;

const Title = styled.div`
  font-size: 16px;

  text-align: left;
  font: Semibold 22px/30px Segoe UI;
  letter-spacing: 0px;
  color: #0460a9;
  opacity: 1;
  cursor:pointer;
`;
const DateDiv = styled.div`{
  border: 1px solid;
  padding: 3px;
  border-radius: 2px;
  margin-right: 6px;
}`;
const TextAreaEdit = styled(TextArea)`
    &&&& {
            border-radius: 1px;
            border: 'solid 0.5px #9d9d9d';
            background-color: #ffffff;
            resize: none;
            min-height: 100%;
            overflow-y: auto;
            width:100%;
            padding:10px;
    }
`;
const StyledPagination = styled(Pagination)`
    &&&&{
        box-shadow:none;
        margin-top: 3%;
      //  border: 0px ;
        float: right;
        border-radius: 0;
        font-size: 7px;
        border: none
    }
    &.ui.pagination.menu .item {
        border: 1px solid #D2EAFD;
        margin: 2px;
        border-radius: 0;
        cursor:${props => props.cursorallowed?'not-allowed !important':''};
        min-width: 17px;
        min-height: 17px;
  
    }
  
    &::selection{
        background-color: #0460a9;
       //display: none
    }
    &.ui.pagination.menu .active.item{
        background: #0460a9;
        color: white;
        
    }
    &.ui.menu a.item{
        color: #0460a9;
        
        
    }
    
`;
const PopUp = forwardRef(({
  cartdetails,
  isupdateals,
  handlecustomefieldpreview,
  formHelpText,
  formsourceDraftFormName,
  created_by,
  created_on,
  cfedit,
  crfdraftformnameedit,
  cart_source,
  selectStudiesArray,
 role,
 cart_label_id,
  colortoggle,
  indexvalue,
  cartsource,
  etag,
  protocolversionno,
  popupsource,
  handleFld,
  crfData,
  crfData1,
  draftFormName,
  formOID,
  isSelected,
  studyCode,
  visits,
  cartId,
  protocolStudyCode,
  crfId,
  form_preview_data,
  form_dynamics,
  OID,
  DraftName,
  SourceType,
  DraftFormName,
  study_indication,
  form_identifier,
  newWidth,
  handleAdd,
  value,
  index
},ref) =>{
  /* const [newWidth, setNewWidth] = useState(false); */

  const { appState, appDispatch } = useContext(AppContext);
  const [popviewurl,setpvu] =useState('')
  const [closePopup, setClosePopup] = useState(false);
  const [customFields, handleCustomFields] = useState([]);
  const [previewData, handlePreviewData] = useState({});
  const popUpRef= useRef(null);
  const helpTextRef =useRef(null);
  const [metaField,handleMetaField] = useState("");
  const [flag, setFlag] = useState(0);
  const [metaFields,handleMetaFields] = useState([]);
  const [logLineFields,handleLogLineFields] = useState([]);
  const [showFormLevelDynamic,toggleFLD] = useState(false);
  const [fldVisits,handleFLDVisits]= useState([]);
  const [viewMore,handleViewMore] = useState(false);
  const [metaHeight,handleMetaHeight] = useState("");
  const [fldVisitTextArea,handleFldVisitTextArea] = useState([])
  const [fldVisitTextAreapayload,handleFldVisitTextAreaPayload] = useState([])
  const [activeIndex,handleActiveIndex] = useState(0);
  const [commentSource,handleCommentSource]= useState('');
  const [formoID,handleFormOID] = useState('');
  const [dftFName,handledftName] = useState('');
  const [fldOID,handleFldOID] = useState('');
  const [comments,handleComments] = useState([]);
  const [fieldOIDs,handleFieldOIDS] = useState([]);
  const [isCustom,handleIsCustom] = useState(false);
  const [commentCount,handleCommentCount] = useState(0);
  const [logLineHeaders,handleLogLineHeaders] = useState([]);
  const [logLineBody,handleLogLineBody] = useState([]);
  const [isFirstPage,handleFirstPage] = useState(false);
  const [isLastPage,handleLastPage] = useState(false);
  const [paginationLoglineHeaders,handlePGLH] = useState([])
  const [paginationLoglineBody,handlePGLB] = useState([])
  let currentPage = useRef(1);
  let dataPerPage = useRef(5);
  const logLineHeadersRef = useRef();
  const logLineBodysRef = useRef();
  const logLineRef = useRef(null);
  const [totalPages,handleTotalPages] = useState(0);
  const [customFieldEdit,handleCustomFieldEdit] = useState(false);
  const [ customFieldValue,handleCustomFieldValue] = useState({
    PreText:'',
    FieldOID:'',
    ControlType:'',
    ViewRestrictions:'',
    EntryRestrictions:'',
    ALSFieldOID:''
  })
  const [otherCommentsCount,handleOtherCommentsCount] = useState(0);
  const [fieldNames,handleFieldNames] = useState([])
  const [logLineDefaultValueExists,handleLogLineDefaultValueExists] =  useState(false)
  const [disablefldsavebtn,SetDisablefldsavebtn] = useState(false)
  const [cartstatus,setcartstatus] = useState('')
  const maximizableElement = useRef(null);
  const  [fs,handlefullScreen]=useState(false)
  const [openCustomModal, toggleCustomModal] = useState(false);
  const [duplicatedraftname,setDuplicatedraftname]=useState(false)
  //   const [newWidth, setNewWidth] = useState(false);
  
  /* const openPopUp = () => {
        //   setNewWidth(true);
        }; */
  const [isopen, setisopen] = useState(false);
  const preivewDataRef = useRef()
  const closeForm = () => {
    colortoggle(form_identifier,indexvalue)
    let x=document.getElementsByClassName("closepopup")
 
    setClosePopup(false);
     setisopen(false);
    setTimeout(()=>{
      if(x.length==0){
      
       crfData(cartId);
  
      }
    })
    setFlag(0)
    handleMetaField("");
    handleMetaFields([]);
    
    //setNewWidth(false);
    handleFldVisitTextArea([]);
    handleFldVisitTextAreaPayload([])
    handleCommentSource('');
    currentPage.current = 1;
  };
  const getDictionaryNames = (dictionary) => {
   
      let dictionaryuniq=dictionary && dictionary.length && uniqBy(dictionary,"DataDictionaryName")
   
    let names = '';
   for (let index = 0; index < dictionaryuniq.length; index++) {
     if(index===dictionaryuniq.length-1){
      names  += dictionary[index].DataDictionaryName
     }else{
      names  += dictionary[index].DataDictionaryName+','
     }
    
   }
  return names;
  // return (
  //     <div style={{width: 'max-content'}}>
  //     {
        
  //     dictionaryuniq && dictionaryuniq.map(opt=>(<div>
  //     {console.log("opt",opt.DataDictionaryName)}
  //     {opt.DataDictionaryName}</div>))
  //     }
  //   </div>)
 
  }
   const closeduplicatedraftnamemodal = () => {
    setDuplicatedraftname(false)
   }
   const Editdraftformname = () => {
      setDuplicatedraftname(true)
   }
    const addcartitemwithdraftname = (selectedrecommendation,updateddraftformname) =>{
  //selectedrecommendation["sourceDraftFormName"] = selectedrecommendation["DraftFormName"]
      let origindraftformname=selectedrecommendation["DraftFormName"]
      selectedrecommendation["DraftFormName"] = updateddraftformname 
      updateCRFRecommendations(selectedrecommendation).then((res)=>{
        if(res.data.status === 'SUCCESS'){
        selectedrecommendation['_etag'] = res.data.etag[0]['_etag'];
        console.log("in popup.js 1 etag",selectedrecommendation['_etag'],res.data.etag)
        const { ecscountdata } = appState
        let ecscountinndex = ecscountdata && ecscountdata.length > 0 && ecscountdata.findIndex(ecscount => ecscount.cart_item_id === cartId)
        let ecscountdataobj = ecscountdata && ecscountdata.length > 0 && ecscountdata.find(ecscount => ecscount.cart_item_id === cartId)
        ecscountdataobj["DraftFormName"]=selectedrecommendation["DraftFormName"].trim()
        if(ecscountinndex !== -1){
         ecscountdata[ecscountinndex] = ecscountdataobj
        }
       appDispatch({ type: "ECS_Count_data", payload: ecscountdata })
        const { cart_crf } = appState;
        let cartIndex = cart_crf && cart_crf.length >0 && cart_crf.findIndex( crf => crf.id === cartId)
        let cartData = cart_crf && cart_crf.length >0 && cart_crf.find( crf => crf.id === cartId)
        cartData["DraftFormName"]=selectedrecommendation["DraftFormName"].trim()
        cartData["_etag"] = selectedrecommendation['_etag'];
        cartData["cumulative_comment_count"]++
        if(cartIndex !== -1) {
          cart_crf[cartIndex] = cartData
        }
        appDispatch({type:'CART_CRF',payload:cart_crf})
        crfdraftformnameedit(selectedrecommendation,cartId)
        setDuplicatedraftname(false)
         var commentadd={
            cart_item_id: cartId,
            comment_description:"FormName has been changed from "+origindraftformname +" to "+updateddraftformname ,
            comment_type: "CRF",
            //display_date: today+", "+hours+":"+minutes+" "+AmorPm,
            user_role:appState.user_role,
            doc_types: "comments",
            fieldOID: 'Comments' ,
            is_task: true,
            label_name:appState.label_name,
            cart_label_id:appState.cart_label_id,
           study_code: protocolStudyCode,
          user_id: appState.userdetails.displayName,
          }
          addCRFRecommendations(commentadd).then((res)=>{
             if(res.data.status === 'SUCCESS') {
             commentadd["id"] = res.data.id
             commentadd["created_on"]=res.data.created_on
             commentadd["created_by"]=res.data.created_by
             commentadd["_etag"]=res.data.etag[0]['_etag']
             handleCommentsProp([commentadd,...comments])
             const { crf } = appState;
             let cart_count_index=appState.crf.findIndex(crf=>crf.id==crfId)
             let cartData = crf && crf.length >0 && crf.find( crf => crf.id === crfId)
             if(cartData){
              cartData["cmt_count"] =cartData.cmt_count+1;
             if(cart_count_index !== -1) {
               crf[cart_count_index] = cartData
             }
              appDispatch({type:'CRF_EDIT',payload:crf})
             }
             }
          })

          console.log("commentadd",commentadd)
        } else {
          setDuplicatedraftname(false)
           if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      }else {
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Form level dynamic requirements'), type : "error", time: new Date()}})

  }
        }
      })
  //handleAdd(selectedrecommendation)
  }
  const getCodingDictionaryName=(dn)=>{
    
    return typeof dn!=='undefined'?dn:''
  }
  const handleCFADD = (data) => {
    const { cart_crf } = appState;
    let cartIndex = cart_crf && cart_crf.length >0 && cart_crf.findIndex( crf => crf.id === cartId)
    let cartData = cart_crf && cart_crf.length >0 && cart_crf.find( crf => crf.id === cartId)
    cartData["form_preview_data"] = { ...data}
    cartData["cumulative_comment_count"]=cartData["cumulative_comment_count"]+1
    if(cartIndex !== -1) {
        cart_crf[cartIndex] = cartData
      
    }
    appDispatch({type:'CART_CRF',payload:cart_crf})
    if(popupsource=="cartpage"){
    handlecustomefieldpreview(data,cartId)
    }
    handlePreviewData({...data  });
  }
  const handleCommentsProp = (data) => {
    handleComments([...data])
  }
  const fetchPreviewDataComment = () =>{
    setpvu('/viewpopup/'+protocolStudyCode+'/'+cartId+'/oid/parentstudycode')
    getCartCommentDetails(protocolStudyCode,cartId)
    .then(res=> {
      if(res.data.status === "SUCCESS") {
        if(res.data.result&&typeof res.data.result&&typeof res.data.result.comments&& res.data.result.comments.length>0){
         handleComments([...res.data.result.comments.sort(function(a,b){return moment( b.created_on , 'DD.MM.YYYY HH:mm:ss') - moment( a.created_on , 'DD.MM.YYYY HH:mm:ss')})])      
        }else{
         handleComments([])
        }
        
      } else {
        handleComments([])
      }
      
      let alscartitemstatus=appState.cart_label.filter(cl=>cl.label_id===cart_label_id)
      if(alscartitemstatus && alscartitemstatus.length){
        setcartstatus(alscartitemstatus[0].label_status)
      }

      if(form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0  )
      {
        form_preview_data.fields = form_preview_data.fields.sort((a, b) => a["Ordinal"] - b["Ordinal"])
        handlePreviewData({...form_preview_data});
        let logLineFields = form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0 ? form_preview_data.fields.filter(field => field.IsLog === true) : [];
        handleLogLineFields([...logLineFields])
        let fieldOIDss = form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0 ? form_preview_data.fields
        .map(field => {
          if(field.ALSFieldOID && field.ALSFieldOID ) {
            return field.ALSFieldOID
          } else {
          return field.FieldOID
          }
        }
        ) : []
        handleFieldOIDS([...fieldOIDss])
      }
        if(logLineFields && logLineFields.length > 0)
          {
            // let headers = logLineFields.filter(lf => lf.HeaderText !== '').map(el => (el.HeaderText));
            let headers = logLineFields.sort((a, b) => a["Ordinal"] - b["Ordinal"]);
            
            handleLogLineHeaders([...headers])
            logLineHeadersRef.current = [...headers]
            logLineRef.current = [...logLineFields]
            let val = Math.ceil(logLineFields.length/dataPerPage.current)
            handleTotalPages(val)
            let bodyValue = logLineFields.filter( el => el.DefaultValue !== '')
            if(bodyValue.length > 0) {
              handleLogLineDefaultValueExists(true)
              let dfValues = logLineFields.filter( el => el.DefaultValue !== '')
              .map( fd => ( { vals:fd.DefaultValue.split('|').map(v=> (fd.DataDictionaryName.length > 0 ? fd.DataDictionaryName.map( dd => { if(dd["CodedData"] === v) return dd["UserDataString"]}).find(l => l !== undefined) : v)),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length,ordinal:fd.Ordinal}))
             //  logLineFields.filter( el => el.DefaultValue !== '')
             //                 .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== ""),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length}))
              let noOfRows = Math.max(...dfValues.map( el => (el.length)))
              if(noOfRows == 0){
                noOfRows = 1
              }
              //let bodyData = 
               //Array.from({length:noOfRows},(v,i)=>({val1:dfValues[0].vals[i],val2:dfValues[1].vals[i] !== undefined ?dfValues[1].vals[i]:'',cTypes:logLineFields.slice(dfValues.length).map( lf => lf.ControlType)}))
              //let bodyData = bodyValue.DefaultValue.split('|').map(val => { if(val !== "" ) { return { 'rowHeading':val,'controlTypes':logLineFields.slice(1).map(lf => (lf.ControlType)) } } }).filter( b => b !== undefined)
             //  handleLogLineBody([...bodyData])
             //  logLineBodysRef.current = [...bodyData]
             console.log("dfValues",dfValues)
              let final =[];
              for (let i = 0; i < dfValues.length; i++) {
                for (let j = 0; j < noOfRows; j++) {
                  if(!final[j]) {
                    final[j] =[]
                  }
                  final[j][i] = {val :dfValues[i].vals[j] ?dfValues[i].vals[j]:'',ordinal:dfValues[i].ordinal};
                 
                 //  final[j]['val' + (i + 1)] = dfValues[i].vals[j] ?dfValues[i].vals[j]:'';
                 //  for (let k = 0; k < logLineFields.slice(dfValues.length).length; k++) {
                 //   final[j]['val' + (+k + +logLineFields.slice(dfValues.length).length)] =  logLineFields.slice(dfValues.length)[k].ControlType
                 //  }
                }
              }
              for (let k = 0; k < final.length; k++) {
               for (let l = 0; l < logLineFields.filter(fd => fd.DefaultValue === "").length; l++) {
                 final[k].push({val:logLineFields.filter(fd => fd.DefaultValue === "")[l].ControlType,ordinal:logLineFields.filter(fd => fd.DefaultValue === "")[l].Ordinal})
               }
              }
             // console.log('Final data',final, dfValues)

              let sortedData  = final.map( v => (v.sort((a,b)=> (a["ordinal"] -b["ordinal"])).map(c => (c["val"]))))
              console.log("sortedData",sortedData)
               handleLogLineBody([...sortedData])
               logLineBodysRef.current = [...sortedData]
                  }else {
               handleLogLineDefaultValueExists(false)
               let bodydata = [...logLineFields]
               handleLogLineBody([...bodydata])
               logLineBodysRef.current = [...bodydata]
             }
            paginate();
            
          }
      // } else {
      //   handlePreviewData([])
      //   handleLogLineFields([])
      //   handleFieldOIDS([])
      // }
      const { cart_crf } = appState;
      let crfDataFd = cart_crf.find(cart => cart.id === cartId)
      if(crfDataFd && crfDataFd["form_dynamics"] &&  crfDataFd["form_dynamics"].length >0) {
        let fdarray=crfDataFd["form_dynamics"].map((fd)=>{
          let visitname=visits && visits.length > 0 && visits.filter((v)=>fd.id===v.id)
            if(visitname && visitname.length>0){
               fd["label"] = visitname[0].name
              }
           return fd
        })
       // console.log("fdarray",fdarray)
        handleFldVisitTextArea([...fdarray])
        handleFldVisitTextAreaPayload([...crfDataFd["form_dynamics"]])
      } else {
        handleFldVisitTextArea([])
        handleFldVisitTextAreaPayload([])
      }
      if(isopen===false){
       crfData1(cartId);
         let x=document.getElementsByClassName("closepopup")
      if(x.length >=1){
        x[0].click()
      }
      setisopen(true);
      }
   
      handleMetaField('Comments');
      setFlag(3);
      popUpRef.current.scrollIntoView();
      handleCommentSource('Comments');
     // handleFormOID(fd);
     // handledftName(dftName);
      setTimeout(() => {
        popUpRef.current.scrollIntoView();
      }, 100);
    })
    .catch((err) => console.log(err));
}
  useImperativeHandle(ref, () => ({

    fetchPreviewDataCommentClick(sc,fd,dftName){
      //appDispatch({ type: "LOADING", payload: true });
      getCRFPreviewDetails(sc, fd)
      .then((res) => {
        handlePreviewData({ ...res.data.results });
        let logLineFields = res.data.results.fields.filter(field => field.IsLog === true);
        handleLogLineFields([...logLineFields])
        //appDispatch({ type: "LOADING", payload: false });
        crfData1(cartId);
        setisopen(true);
        handleMetaField('Comments');
        setFlag(3);
        popUpRef.current.scrollIntoView();
        handleCommentSource('Comments');
        handleFormOID(fd);
        handledftName(dftName);
        setTimeout(() => {
          popUpRef.current.scrollIntoView();
        }, 100);
      })
      .catch((err) => console.log(err));
},
    index:index,
    isSelected:isSelected
  }));
  const setMetaField =(field,isComments,fieldOID) => {
    handleMetaField(renderHtml(field.PreText));
    let metaFieldData = [];
    if(field.IsCustom && field.IsCustom)
    {
      metaFieldData.push({heading:'Field OID',value:field.ALSFieldOID && field.ALSFieldOID})
      metaFieldData.push({heading:'View Restrictions',value:field.ViewRestrictions})
      metaFieldData.push({heading:'Entry Restrictions',value:field.EntryRestrictions})
    }
    else  {
    metaFieldData.push({heading:'Field OID',value:field.FieldOID})
    metaFieldData.push({heading:'IsRequired',value:field.IsRequired})
    metaFieldData.push({heading:'DataFormat',value:field.DataFormat})
    metaFieldData.push({heading:'Query Non Conformance',value:field.QueryNonConformance})
    metaFieldData.push({heading:'Default Values',value:field.DefaultValue})
    metaFieldData.push({heading:'Data Dictionary Name',value:getDictionaryNames(field.DataDictionaryName !== undefined && field.DataDictionaryName.length >0 ?field.DataDictionaryName:[])})
    metaFieldData.push({heading:'Unit Dictionary Name',value:field.UnitDictionaryName})
    metaFieldData.push({heading:'Coding Dictionary',value:getCodingDictionaryName(field.CodingDictionaryName)})
    metaFieldData.push({heading:'View Restrictions',value:field.ViewRestrictions})
    metaFieldData.push({heading:'Entry Restrictions',value:field.EntryRestrictions})
    metaFieldData.push({heading:'Analyte Name',value:field.AnalyteName})
    metaFieldData.push({heading:'IsClinicalSignificance',value:field.IsClinicalSignificance})
    metaFieldData.push({heading:'Draft Field Name',value:field.DraftFieldName})
    metaFieldData.push({heading:'Variable OID',value:field.VariableOID})
    metaFieldData.push({heading:'Acceptable File Extensions',value:field.AcceptableFileExtensions})
    metaFieldData.push({heading:'Indent Level',value:field.IndentLevel})
    metaFieldData.push({heading:'Help Text',value:field.HelpText})
    metaFieldData.push({heading:'Source Document',value:field.SourceDocument})
    metaFieldData.push({heading:'SAS Label',value:field.SASLabel})
    metaFieldData.push({heading:'SAS Format',value:field.SASFormat})
    metaFieldData.push({heading:'EPro Format',value:field.EproFormat})
    metaFieldData.push({heading:'Query Future Date',value:field.QueryFutureDate})
    metaFieldData.push({heading:'Is Translation Required',value:field.IsTranslationRequired})
    metaFieldData.push({heading:'Other Visits',value:field.OtherVisits})
    metaFieldData.push({heading:'Can Set RecordDate',value:field.CanSetRecordDate})
    metaFieldData.push({heading:'Can Set Data Page Date',value:field.CanSetDataPageDate})
    metaFieldData.push({heading:'Can Set Instance Date',value:field.CanSetInstanceDate})
    metaFieldData.push({heading:'Can Set Subject Date',value:field.CanSetSubjectDate})
    metaFieldData.push({heading:'Does Not Break Signature',value:field.DoesNotBreakSignature})
    metaFieldData.push({heading:'Lower Range',value:field.LowerRange})
    metaFieldData.push({heading:'Upper Range',value:field.UpperRange})
    metaFieldData.push({heading:'NC Lower Range',value:field.NCLowerRange})
    metaFieldData.push({heading:'NC Upper Range',value:field.NCUpperRange})
    metaFieldData.push({heading:'Review Groups',value:field.ReviewGroups})
    metaFieldData.push({heading:'Is Visual Verify',value:field.IsVisualVerify})
    
    }
    setFlag(1);
    handleMetaFields([...metaFieldData]);
    handleFldOID(field.FieldOID)
    if(isComments) {
      handleActiveIndex(1)
      handleFldOID(fieldOID)
    }
    if(field.IsCustom && field.IsCustom) {
      handleIsCustom(true)
    }
    if(field.IsCustom && field.IsCustom) {
      let commentsData =
        comments && comments.length > 0
          ? comments.filter((co) => co.fieldOID === field.ALSFieldOID)
          : [];
    handleCommentCount(commentsData.length)
    }
    else {
      let commentsData =
        comments && comments.length > 0
          ? comments.filter((co) => co.fieldOID === field.FieldOID)
          : [];
    handleCommentCount(commentsData.length)
    }
   
  }
  const reset =() => {
    handleMetaField("");
    handleMetaFields([]);
    handleViewMore(false)
    setFlag(0);
    //handleFldVisitTextArea([]);
    handleActiveIndex(0)
    handleIsCustom(false)
    //currentPage.current = 1;
    paginate();
  }
  const setFLD = () => {
    handleMetaField("Form Level Dynamic Requirements");
    setFlag(2);
    popUpRef.current.scrollIntoView();
  }
  const showComments = (from) => {
    let name ="";
    switch (from) {
      case "view_restrictions":
        name = "View Restrictions"
        break;
      case "entry_restrictions":
          name = "Entry Restrictions"
          break;
      case "coder_configuration":
            name = "Coder Configuration"
            break;
      case "form_level_dynamic_requirements":
            name = "Form Level Dynamic Requirements"
            break;
      case "Comments":
            name ="Comments"
            break;
      default:
        break;
    }
    handleMetaField(name);
    setFlag(3);
    popUpRef.current.scrollIntoView();
    handleCommentSource(from);
  }
  const [openCRFModal, toggleCRFModal] = useState(false);

  const closeCRFModal = () => {
    toggleCRFModal(false);
    handleCustomFieldEdit(false)
  };

  const renderHtml = (html) => {
    if (html === undefined || html === "") return;
    return html.replace(/<[^>]*>/g, "");
  };
  const formValuesPopUp = (data) => {
    let finalValue = ''
    if(Array.isArray(data)){
      data.map(opt => (
       finalValue += opt["UserDataString"] + '\n')
      
    )
    return (
      <div style={{width: 'max-content',maxHeight:'35vh',overflowY:'auto'}}>
      {
      data && data.map(opt=>(<div>{opt["UserDataString"]}</div>))
      }
    </div>)
    } else {
      return data
    }
  }
  const formControl = (type,value,field) => {
    let options = value.length > 0 && value.map(opt => ({
      key:opt["CodedData"],
      value:opt["UserDataString"],
      text:opt["UserDataString"]
    }))
    switch (type) {
      case "Text":
      
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DefaultValue !== "|"){
       return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
        return (
          <StyledInput style={{ width: "50%", height: "10px" }}></StyledInput>
      )
      }
      case "Dynamic SearchList":
      if(field && field.DefaultValue && field.DefaultValue !== "|" && field.DefaultValue.length>0){
       return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
        return (
             <StyledDropdown
            selection
            fluid
          />
        )
   
      }

      case "DropDownList":
        // Fix for handling Logline Fields - Start
        if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DefaultValue !== "|" && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
          //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
           return (
           <div style={{display:'flex'}}>
             {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
            </div>
         )
        }
        else if(field && field.DefaultValue && field.DefaultValue == "|"){
          return(
            <div style={{display:'flex'}}>
            </div>
          )
        }
        else{
            return (
            <StyledDropdown
              selection
              fluid
            />
          );
        }
        // Fix for handling Logline Fields - End

      case "SearchList":
      if(field && field.DefaultValue && field.DefaultValue.length>0  && field.DefaultValue !== "|" && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
          return (
          <StyledDropdown
            selection
            fluid
          />
        );
      }
       
      // case "DateTime":
      //   return (
      //     <div style={{display:'flex',height:'30px'}}>
      //     {
      //       field && field.DataFormat && field.DataFormat.length>0?field.DataFormat:<><DateDiv>DD</DateDiv>
      //       <DateDiv>MMM</DateDiv>
      //       <DateDiv>YYYY</DateDiv>
      //       </>
      //     }
           
      //     </div>
      //   )

      case "DateTime":
        if(field &&field.DefaultValue && field.DefaultValue.length > 0 && field.DefaultValue !== "|"){
          return(
            <div>
              {field.DefaultValue}
            </div>
          )
        }
        else{
          return(
            <div style={{display:'flex',height:'30px'}}>
              <>
                {field.DataFormat}
              </>
            </div>
          )
        }
      case "Date":
        if(field && field.DefaultValue && field.DefaultValue.length > 0 && field.DefaultValue !== "|"){
          return(
            <div style={{display:'flex',height:'30px'}}>
              {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
            </div>
          )
        }
        else if(field && (field.DefaultValue == "" || field.DefaultValue !== undefined) && field.DataFormat){
          return(
            <div style={{display:'flex',height:'30px'}}>
              {field.DataFormat}
            </div>
          )
        }
        else{
          return(
            <div style={{display:'flex', height:'30px'}}>
              <label>dd MMM yyyy</label>
            </div>
          )
        }
        
      case "Time":
        
        if(field && field.DefaultValue && field.DefaultValue.length > 0 && field.DefaultValue !== "|"){
          return(
            <div style={{display:'flex',height:'30px'}}>
              {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
            </div>
          )
        }
        else if(field && (field.DefaultValue == "" || field.DefaultValue !== undefined) && field.DataFormat){
          return(
            <div style={{display:'flex',height:'30px'}}>
              {field.DataFormat}
            </div>
          )
        }
        else{
          return (
            <div style={{display:'flex',height:'30px'}}>
              <label>HH nn</label>
            </div>
          )
        }
      case "CheckBox":
        return (
          <StyledCheckBox style={{pointerEvents:'none'}}/>
        )
      case "LongText":
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DefaultValue !== "|"){
      return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
         return (
          <TextArea  style={{pointerEvents:'none',resize:'none',width:'120px',height:'50px'}}/>
        )
      }
       
      case "RadioButton":
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DefaultValue !== "|" && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
          return (
          <>
            <Radio
              label='Option 1'
              name='radioGroup'
              style={{pointerEvents:'none',paddingRight:'10px'}}
            />
            <Radio
              label='Option 2'
              name='radioGroup'
              style={{pointerEvents:'none',paddingRight:'10px'}}
            />
          </>
        )
      }
        
      case "RadioButton (Vertical)":
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DefaultValue !== "|" && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }
      else if(field && field.DefaultValue && field.DefaultValue == "|"){
        return(
          <div style={{display:'flex'}}>
          </div>
        )
      }
      else{
         return (
          <div style={{display:'flex',flexDirection:'column'}}>
            <Radio
              label='Option 1'
              name='radioGroup'
              style={{pointerEvents:'none',paddingRight:'10px'}}
            />
            <Radio
              label='Option 2'
              name='radioGroup'
              style={{pointerEvents:'none',paddingRight:'10px'}}
            />
          </div>
        )
      }
     
      default:
        break;
    }
  };
  const handleTabChange = (e, { activeIndex }) => handleActiveIndex(activeIndex)
  const handleCC= (count) => handleCommentCount(count);
  const panes = [
    {
      menuItem: "Meta Data",
      render: () => (
        <StyledTab.Pane attached={false}>
          <Grid style={{height:'auto',overflow:isCustom?'':!viewMore?'hidden':''}}>
          {viewMore &&metaFields && metaFields.length > 0 && metaFields.map(field =>(
                <Grid.Row  columns={16}>
                  <Grid.Column width={8}>
                    {field.heading}
                  </Grid.Column>
                  <Grid.Column width={8} style={{wordBreak: "break-word"}}>
                    {field.value.toString()}
                  </Grid.Column>
                </Grid.Row>
          ))}
          {!viewMore && metaFields && metaFields.length > 0 && metaFields.slice(0,11).map(field =>(
                <Grid.Row  columns={16}>
                  <Grid.Column width={8}>
                    {field.heading}
                  </Grid.Column>
                  <Grid.Column width={8} style={{wordBreak: "break-word"}}>
                    {field.value.toString()}
                  </Grid.Column>
                </Grid.Row>
          ))}
          </Grid>
          
          {!isCustom ? !viewMore &&
              <Grid.Row onClick={()=>handleViewMore(true)} style={{paddingTop:'30px'}}>
                <Grid.Column width={16} style={{display:'flex'}}>
                  <Title >
                    View More
                  </Title>
                  <Icon name="arrow right" style={{color:'#0460a9',cursor:'pointer',paddingLeft:'12px'}} />
                </Grid.Column>
              </Grid.Row> : null
            }
           {!isCustom ? viewMore &&
             <Grid.Row onClick={()=>{handleViewMore(false);
              popUpRef.current.scrollIntoView();
             }} style={{paddingTop:'30px'}}>
              <Grid.Column width={16} style={{display:'flex'}}>
                <Title >
                  View Less
                </Title>
              <Icon name="arrow left" style={{color:'#0460a9',cursor:'pointer',paddingLeft:'12px'}} />
             </Grid.Column>
           </Grid.Row> : null
          }
        </StyledTab.Pane>
      ),
    },
    {
      menuItem: 'Comments  (' + commentCount  + ')',
      render: () => (
        <StyledTab.Pane attached={false}>
          <Comments crfId={crfId} cartstatus={cartstatus} role={role} from={commentSource} handleCC={handleCC} handleCommentsProp={handleCommentsProp} comments={comments && comments.length >0 ? comments :[]} cartId={cartId} protocolStudyCode={protocolStudyCode} fieldOID={fldOID}></Comments>
        </StyledTab.Pane>
      ),
    },
  ];
  const commentsPane = [
    {
      menuItem: 'Comments (' + commentCount + ')',
      render: () => (
        <StyledTab.Pane attached={false}>
          <Comments crfId={crfId} cartstatus={cartstatus} role={role} from={commentSource} handleCC={handleCC} handleCommentsProp={handleCommentsProp} comments={comments && comments.length >0 ? comments :[]} cartId={cartId} protocolStudyCode={protocolStudyCode} fieldOID=""></Comments>
        </StyledTab.Pane>
      ),
    }
  ]
  const visitsOnChange =(e,data) => {
    let FLD =fldVisitTextArea;
    let FLDpayload = fldVisitTextAreapayload
    let text = data.options.find(opt => opt.value === data.value).text;
    let index = fldVisitTextArea.findIndex(v => v.id === data.value );
    let indexpayload= fldVisitTextAreapayload.findIndex(v => v.id === data.value )
    if(index === -1)
    {
      let visitObj ={
        label:text !== undefined ? text :'' ,
        value:'',
        id : data.value
      }
      FLD.unshift(visitObj)
      SetDisablefldsavebtn(true)
      handleFldVisitTextArea([...FLD]);
     
    }
    if(indexpayload===-1){
       let visitObjpayload ={
        value:'',
        id : data.value
      }
       FLDpayload.unshift(visitObjpayload)
       handleFldVisitTextAreaPayload([...FLDpayload])
    }
  }
  const fldTextAreaChange = (e,{value},visit) => {
    let index = fldVisitTextArea.findIndex(v => v.id === visit );
    let data = fldVisitTextArea;
    // if(index === -1)
    // {
    //   let visitObj ={
    //     label:visit,
    //     value:value
    //   }
    //   handleFldVisitTextArea([...fldVisitTextArea,visitObj]);
    // } else{
    let obj = fldVisitTextArea.find(v => v.id === visit);
    obj["value"] = value;
    data[index] = obj;
    handleFldVisitTextArea([...data]);
    SetDisablefldsavebtn(true)
    let indexpayload=fldVisitTextAreapayload.findIndex(v => v.id === visit );
    let datapayload=fldVisitTextAreapayload
      let objpayload = fldVisitTextAreapayload.find(v => v.id === visit);
    objpayload["value"] = value;
    datapayload[indexpayload]=objpayload
    handleFldVisitTextAreaPayload([...datapayload])
    // }
  }
  const removeVisit =(visit) => {
    let filteredData = fldVisitTextArea.filter(v => v.id !== visit );
    let filteredDatapayload = fldVisitTextAreapayload.filter(v => v.id !== visit );
    if (
      appState.cart_crf !== null &&
      appState.cart_crf !== undefined &&
      cartdetails.id !== undefined &&
      cartdetails._etag !== undefined
    ) {
      let etagobj = appState.cart_crf;
      for (let i = 0; i < etagobj.length; i++) {
        if (appState.cart_crf[i].id == cartdetails.id) {
          cartdetails._etag = appState.cart_crf[i]._etag;
        }
      }
    }
    var selectedCrf={
      ...cartdetails,
      "study_code": protocolStudyCode,
      "OID":OID,
      "DraftName":DraftName,
      "SourceType": SourceType,
      "DraftFormName": DraftFormName,
      "study_indication": study_indication,
      "form_identifier":form_identifier,
      "doc_types": "cart_items",
      "cart_type":"CRF",
      "_etag":etag,
      "protocolversion":protocolversionno,
      "cart_label_id":appState.cart_label_id,
      "cart_label_name":appState.label_name,
      //"cart_label_id":cart_label_id,
      //"label_id":'',
      "cart_source":cartsource,
      "parent_study_code": studyCode,
      "assessment_id": crfId,
      "id":cartId,
      "created_on":typeof created_on!=='undefined'?created_on:'',
      "created_by":typeof created_by!=='undefined'?created_by:'',
      "HelpText":formHelpText,
      "sourceDraftFormName":formsourceDraftFormName,
      // "form_preview_data":{...previewData},
      "form_preview_data" : {...cartdetails.form_preview_data},
      "form_dynamics": [...filteredData]        
      }
      updateCRFRecommendations(selectedCrf)
  .then(res => {
    // console.log(res)
    if(res.data.status === "SUCCESS"){
    selectedCrf['_etag'] = res.data.etag[0]['_etag'];
    const { cart_crf } = appState;
    let cartIndex = cart_crf && cart_crf.length >0 && cart_crf.findIndex( crf => crf.id === cartId)
    let cartData = cart_crf && cart_crf.length >0 && cart_crf.find( crf => crf.id === cartId)
    cartData["form_dynamics"] =[...filteredData]
    cartData["_etag"] = res.data.etag[0]['_etag'];
    if(cartIndex !== -1) {
        cart_crf[cartIndex] = cartData
    }
    appDispatch({type:'CART_CRF',payload:cart_crf})
    handleFldVisitTextArea([...filteredData]);
    handleFldVisitTextAreaPayload([...filteredDatapayload])
    SetDisablefldsavebtn(true)
    if(selectedCrf.form_dynamics.length == 0){
      SetDisablefldsavebtn(false)
    }
  }
  })
   
  }
  const handleFLDSave = () => {
    if (
      appState.cart_crf !== null &&
      appState.cart_crf !== undefined &&
      cartdetails.id !== undefined &&
      cartdetails._etag !== undefined
    ) {
      let etagobj = appState.cart_crf;
      for (let i = 0; i < etagobj.length; i++) {
        if (appState.cart_crf[i].id == cartdetails.id) {
          cartdetails._etag = appState.cart_crf[i]._etag;
        }
      }
    }
    var selectedCrf={
      ...cartdetails,
    "study_code": protocolStudyCode,
    "OID":OID,
    "DraftName":DraftName,
    "SourceType": SourceType,
    "DraftFormName": DraftFormName,
    "study_indication": study_indication,
    "form_identifier":form_identifier,
    "doc_types": "cart_items",
    "cart_type":"CRF",
    //label_id:'',
    "cart_source":cartsource,
    "_etag":etag,
    "protocolversion":protocolversionno,
   // "cart_label_id":cart_label_id,
    "cart_label_id":appState.cart_label_id,
    "cart_label_name":appState.label_name,
    "parent_study_code": studyCode,
    "assessment_id": crfId,
    "id":cartId,
    "created_on":typeof created_on!=='undefined'?created_on:'',
    "created_by":typeof created_by!=='undefined'?created_by:'',
    "HelpText":formHelpText,
    "sourceDraftFormName":formsourceDraftFormName,
    // "form_preview_data":{...previewData},
    "form_preview_data" : {...cartdetails.form_preview_data},
    "form_dynamics": [...fldVisitTextArea]        
    }
    
  updateCRFRecommendations(selectedCrf)
  .then(res => {
    if(res.data.status === 'SUCCESS') {
      selectedCrf['_etag'] = res.data.etag[0]['_etag'];
    console.log("in popup.js 3 etag",selectedCrf['_etag'],res.data.etag)
    if(popupsource=="cartpage"){
    handleFld(selectedCrf,cartId)
    }
    
    const { cart_crf } = appState;
    let cartIndex = cart_crf && cart_crf.length >0 && cart_crf.findIndex( crf => crf.id === cartId)
    let cartData = cart_crf && cart_crf.length >0 && cart_crf.find( crf => crf.id === cartId)
    cartData["form_dynamics"] =[...fldVisitTextArea]
    cartData["_etag"] = res.data.etag[0]['_etag'];
    if(cartIndex !== -1) {
        cart_crf[cartIndex] = cartData
    }
    appDispatch({type:'CART_CRF',payload:cart_crf})
    SetDisablefldsavebtn(false)
    if(selectedCrf.form_dynamics.length == 0){
      SetDisablefldsavebtn(true)
    }
    console.log(res)
    //handleFldVisitTextArea([]);
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.formLevelDynamic, type : "success",  time: new Date()}})
  } else if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      }else {
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationCreate.replace('component','Form level dynamic requirements'), type : "error", time: new Date()}})

  }
  })
  }
  // const TabStatus =()=>(
  //   <Tab
  //   menu={{
  //     secondary:true,
  //     pointing:true,
  //     color:"blue",
  //     style:{width:"60%", borderBottom:"none"}
  //   }}
  //   panes={panes}></Tab>
  // )
  const fetchPreviewData = () => {
        //appDispatch({ type: "LOADING", payload: true });
         setpvu('/viewpopup/'+protocolStudyCode+'/recommendation/'+formOID+'/'+studyCode)
        getCRFPreviewDetails(studyCode, formOID)
        .then((res) => {
          handlePreviewData({ ...res.data.results });
          preivewDataRef.current ={...res.data.results};
          let logLineFields = res.data.results.fields.filter(field => field.IsLog === true);
          handleLogLineFields([...logLineFields])
          if(logLineFields && logLineFields.length > 0)
          {
            // let headers = logLineFields.filter(lf => lf.HeaderText !== '').map(el => (el.HeaderText));
            let headers = logLineFields.sort((a, b) => a["Ordinal"] - b["Ordinal"]);
            handleLogLineHeaders([...headers])
            logLineHeadersRef.current = [...headers]
            logLineRef.current = [...logLineFields]
            let val = Math.ceil(logLineFields.length/dataPerPage.current)
            handleTotalPages(val)
            let bodyValue = logLineFields.filter( el => (el.DefaultValue !== '' && el.DefaultValue !== "|" ))
        if(bodyValue.length > 0) {
         handleLogLineDefaultValueExists(true)
         let dfValues = logLineFields.filter( el => el.DefaultValue !== '' && el.DefaultValue !== "|")
         .map( fd => ( { vals:fd.DefaultValue.split('|').map(v=> (fd.DataDictionaryName.length > 0 ? fd.DataDictionaryName.map( dd => { if(dd["CodedData"] === v) return dd["UserDataString"]}).find(l => l !== undefined) : v)),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length,ordinal:fd.Ordinal}))
        //  logLineFields.filter( el => el.DefaultValue !== '')
        //                 .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== ""),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length}))
         let noOfRows = Math.max(...dfValues.map( el => (el.length)))
         if(noOfRows == 0){
           noOfRows = 1
         }
         //let bodyData = 
          //Array.from({length:noOfRows},(v,i)=>({val1:dfValues[0].vals[i],val2:dfValues[1].vals[i] !== undefined ?dfValues[1].vals[i]:'',cTypes:logLineFields.slice(dfValues.length).map( lf => lf.ControlType)}))
         //let bodyData = bodyValue.DefaultValue.split('|').map(val => { if(val !== "" ) { return { 'rowHeading':val,'controlTypes':logLineFields.slice(1).map(lf => (lf.ControlType)) } } }).filter( b => b !== undefined)
        //  handleLogLineBody([...bodyData])
        //  logLineBodysRef.current = [...bodyData]
         let final =[];
         for (let i = 0; i < dfValues.length; i++) {
           for (let j = 0; j < noOfRows; j++) {
             if(!final[j]) {
               final[j] =[]
             }
             final[j][i] = {val :dfValues[i].vals[j] ?dfValues[i].vals[j]:'',ordinal:dfValues[i].ordinal};
            
            //  final[j]['val' + (i + 1)] = dfValues[i].vals[j] ?dfValues[i].vals[j]:'';
            //  for (let k = 0; k < logLineFields.slice(dfValues.length).length; k++) {
            //   final[j]['val' + (+k + +logLineFields.slice(dfValues.length).length)] =  logLineFields.slice(dfValues.length)[k].ControlType
            //  }
           }
         }
         for (let k = 0; k < final.length; k++) {
          for (let l = 0; l < logLineFields.filter(fd => fd.DefaultValue === "").length; l++) {
            final[k].push({val:logLineFields.filter(fd => fd.DefaultValue === "")[l].ControlType,ordinal:logLineFields.filter(fd => fd.DefaultValue === "")[l].Ordinal})
          }
         }
         console.log('Final data',final)
         let sortedData  = final.map( v => (v.sort((a,b)=> (a["ordinal"] -b["ordinal"])).map(c => (c["val"]))))
          handleLogLineBody([...sortedData])
          logLineBodysRef.current = [...sortedData]
             } else {
               handleLogLineDefaultValueExists(false)
               let bodydata = [...logLineFields]
               handleLogLineBody([...bodydata])
               logLineBodysRef.current = [...bodydata]
             }
            paginate();
            
          }
          if(isopen===false){
             crfData1(cartId);
         let x=document.getElementsByClassName("closepopup")
        if(x.length >= 1){
          x[0].click()
        }
          setisopen(true);
          }
         
          setTimeout(() => {
            popUpRef.current.scrollIntoView();
          }, 100);
        })
        .catch((err) => console.log(err));
    //return () => {};
  }
  const fetchPreviewDataFromProps = () => {
    setpvu('/viewpopup/'+protocolStudyCode+'/'+cartId+'/oid/parentstudycode')
      getCartCommentDetails(protocolStudyCode,cartId)
      .then(res=> {
        if (res.data.status === "SUCCESS") {
          if (
            res.data.result &&
            typeof res.data.result &&
            typeof res.data.result.comments &&
            res.data.result.comments.length > 0
          ) {
            handleComments([
              ...res.data.result.comments.sort(function(a, b) {
                return (
                  moment(b.created_on, "DD.MM.YYYY HH:mm:ss") -
                  moment(a.created_on, "DD.MM.YYYY HH:mm:ss")
                );
              })
            ]);
            let generalCommentsCount = res.data.result.comments.filter(
              co => co.fieldOID === "Comments"
            ).length;
            handleOtherCommentsCount(generalCommentsCount);
          } else {
            handleComments([]);
            handleOtherCommentsCount(0);
          }
        } else {
          handleComments([]);
          handleOtherCommentsCount(0);
        }
        let alscartitemstatus = appState.cart_label.filter(
          cl => cl.label_id === cart_label_id
        );
        if (alscartitemstatus && alscartitemstatus.length) {
          setcartstatus(alscartitemstatus[0].label_status);
          }
          if(form_preview_data && form_preview_data !== undefined && form_preview_data.fields !== undefined){
            form_preview_data.fields = form_preview_data.fields.sort(
              (a, b) => a["Ordinal"] - b["Ordinal"]
            );
          }
        handlePreviewData({ ...form_preview_data });
        let logLineFields =
          form_preview_data &&
          form_preview_data.fields &&
          form_preview_data.fields.length > 0
            ? form_preview_data.fields.filter(field => field.IsLog === true)
            : [];
        handleLogLineFields([...logLineFields]);
        let fieldOIDss =
          form_preview_data &&
          form_preview_data.fields &&
          form_preview_data.fields.length > 0
            ? form_preview_data.fields.map(field => {
                if (field.ALSFieldOID && field.ALSFieldOID) {
                  return field.ALSFieldOID;
                } else {
                  return field.FieldOID;
                }
              })
            : [];
        handleFieldOIDS([...fieldOIDss]);

        //  else {
        //   handlePreviewData([])
        //   handleLogLineFields([])
        //   handleFieldOIDS([])
        // }
        if (logLineFields && logLineFields.length > 0) {
          // let headers = logLineFields.filter(lf => lf.HeaderText !== '').map(el => (el.HeaderText));
          let headers = logLineFields.sort(
            (a, b) => a["Ordinal"] - b["Ordinal"]
          );
          handleLogLineHeaders([...headers]);
          logLineHeadersRef.current = [...headers];
          logLineRef.current = [...logLineFields];
          let val = Math.ceil(logLineFields.length / dataPerPage.current);
          handleTotalPages(val);
          let bodyValue = logLineFields.filter(el => el.DefaultValue !== "" && el.DefaultValue !== "|");
          if (bodyValue.length > 0) {
            handleLogLineDefaultValueExists(true);
            let dfValues = logLineFields
              .filter(el => el.DefaultValue !== "")
              .map(fd => ({
                vals: fd.DefaultValue.split("|").map(v =>
                  fd.DataDictionaryName.length > 0
                    ? fd.DataDictionaryName.map(dd => {
                        if (dd["CodedData"] === v) return dd["UserDataString"];
                      }).find(l => l !== undefined)
                    : v
                ),
                length: fd.DefaultValue.split("|").filter(sp => sp !== "")
                  .length,
                ordinal: fd.Ordinal
              }));
            //  logLineFields.filter( el => el.DefaultValue !== '')
            //                 .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== ""),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length}))
            let noOfRows = Math.max(...dfValues.map(el => el.length));
            if(noOfRows == 0){
              noOfRows =1
            }
            //let bodyData =
            //Array.from({length:noOfRows},(v,i)=>({val1:dfValues[0].vals[i],val2:dfValues[1].vals[i] !== undefined ?dfValues[1].vals[i]:'',cTypes:logLineFields.slice(dfValues.length).map( lf => lf.ControlType)}))
            //let bodyData = bodyValue.DefaultValue.split('|').map(val => { if(val !== "" ) { return { 'rowHeading':val,'controlTypes':logLineFields.slice(1).map(lf => (lf.ControlType)) } } }).filter( b => b !== undefined)
            //  handleLogLineBody([...bodyData])
            //  logLineBodysRef.current = [...bodyData]
            let final = [];
            for (let i = 0; i < dfValues.length; i++) {
              for (let j = 0; j < noOfRows; j++) {
                if (!final[j]) {
                  final[j] = [];
                }
                final[j][i] = {
                  val: dfValues[i].vals[j] ? dfValues[i].vals[j] : "",
                  ordinal: dfValues[i].ordinal
                };

                //  final[j]['val' + (i + 1)] = dfValues[i].vals[j] ?dfValues[i].vals[j]:'';
                //  for (let k = 0; k < logLineFields.slice(dfValues.length).length; k++) {
                //   final[j]['val' + (+k + +logLineFields.slice(dfValues.length).length)] =  logLineFields.slice(dfValues.length)[k].ControlType
                //  }
              }
            }
            for (let k = 0; k < final.length; k++) {
              for (
                let l = 0;
                l < logLineFields.filter(fd => fd.DefaultValue === "").length;
                l++
              ) {
                final[k].push({
                  val: logLineFields.filter(fd => fd.DefaultValue === "")[l]
                    .ControlType,
                  ordinal: logLineFields.filter(fd => fd.DefaultValue === "")[l]
                    .Ordinal
                });
              }
            }

            let sortedData = final.map(v =>
              v.sort((a, b) => a["ordinal"] - b["ordinal"]).map(c => c["val"])
            );
            handleLogLineBody([...sortedData]);
            logLineBodysRef.current = [...sortedData];
          } else {
            handleLogLineDefaultValueExists(false);
            let bodydata = [...logLineFields];
            handleLogLineBody([...bodydata]);
            logLineBodysRef.current = [...bodydata];
          }
          paginate();
        }
        const { cart_crf } = appState;
        let crfDataFd = cart_crf.find(cart => cart.id === cartId);
        if (
          crfDataFd &&
          crfDataFd["form_dynamics"] &&
          crfDataFd["form_dynamics"].length > 0
        ) {
          // handleFldVisitTextArea([...crfDataFd["form_dynamics"]])
          let fdarray = crfDataFd["form_dynamics"].map(fd => {
            let visitname =
              visits && visits.length > 0 && visits.filter(v => fd.id === v.id);
            if (visitname && visitname.length > 0) {
              fd["label"] = visitname[0].name;
            }
            return fd;
          });
          // console.log("fdarray",fdarray)
          handleFldVisitTextArea([...fdarray]);
          handleFldVisitTextAreaPayload([...crfDataFd["form_dynamics"]]);
        } else {
          handleFldVisitTextArea([]);
          handleFldVisitTextAreaPayload([]);
        }
        if (isopen === false) {
          crfData1(cartId);
          let x = document.getElementsByClassName("closepopup");
          if (x.length >= 1) {
            x[0].click();
          }
          setisopen(true);
        } else {
          setFlag(0);
        }

        setTimeout(() => {
          popUpRef.current.scrollIntoView();
        }, 100);
      })
      
}
const paginate = (e,data) => {
  if(data) {
    if(currentPage.current !== data.activePage) {
      currentPage.current = data.activePage
    }
  }
    const indexOfLastVisit = (currentPage.current) * dataPerPage.current;
    const indexOfFirstVisit = indexOfLastVisit - dataPerPage.current;
    let paginatedColumns = JSON.parse(JSON.stringify(logLineHeadersRef.current))
    let paginatedRows = JSON.parse(JSON.stringify(logLineBodysRef.current))
   const slicedData = paginatedColumns.slice(indexOfFirstVisit,indexOfLastVisit)
   //const slicedDataBody = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
   console.log(preivewDataRef.current)
   let slicedDataBody = []
   if(isSelected){
   if(form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0 && form_preview_data.fields.filter(field => field.IsLog === true  && (field.IsVisible === true || field.IsVisible === false)).filter(lf => lf.DefaultValue !== "" && lf.DefaultValue !== "|").length > 0) {
    slicedDataBody = paginatedRows.map( v => (v.slice(indexOfFirstVisit,indexOfLastVisit)))
   } else {
   slicedDataBody = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
   } 
  } else {
    if(preivewDataRef.current  && preivewDataRef.current.fields && preivewDataRef.current.fields.length >0 && preivewDataRef.current.fields.filter(field => field.IsLog === true  && (field.IsVisible === true || field.IsVisible === false)).filter(lf => lf.DefaultValue !== "" && lf.DefaultValue !== "|").length > 0)
      {
        slicedDataBody = paginatedRows.map( v => (v.slice(indexOfFirstVisit,indexOfLastVisit)))
      } else {
       slicedDataBody  = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
      }
  }
  //  if(isSelected){
  //  if(form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0 && form_preview_data.fields.filter(field => field.IsLog === true  && field.IsVisible === true).length <= dataPerPage.current)
  //  {
  //   slicedDataBody = [...paginatedRows]
  //  } else {
  //   slicedDataBody  = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
  //  } } else {
  //   if(preivewDataRef.current  && preivewDataRef.current.fields && preivewDataRef.current.fields.length >0 && preivewDataRef.current.fields.filter(field => field.IsLog === true  && field.IsVisible === true).length <= dataPerPage.current)
  //   {
  //    slicedDataBody = [...paginatedRows]
  //   } else {
  //    slicedDataBody  = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
  //   }
  //  }
  if(slicedDataBody.length == 0 || slicedDataBody == undefined){
   slicedDataBody = slicedData 
  }
   handlePGLH([...slicedData])
   handlePGLB([...slicedDataBody])
  
    if((currentPage.current === 1) && (Math.ceil(logLineRef.current.length/dataPerPage.current) === 1)) {
      handleFirstPage(true);
      handleLastPage(true);
  } else if(currentPage.current === Math.ceil(logLineRef.current.length/dataPerPage.current)) {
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
const setCustomFieldEdit = (PreText,FieldOID,ALSFieldOID,ControlType,ViewRestrictions,EntryRestrictions) => {
  handleCustomFieldValue({
    PreText:PreText,
    FieldOID:FieldOID,
    ControlType:ControlType,
    ViewRestrictions:ViewRestrictions,
    EntryRestrictions:EntryRestrictions,
    ALSFieldOID:ALSFieldOID
  })
  toggleCRFModal(true)
  handleCustomFieldEdit(true)
          
}
const handleSetFullScreen = () =>{
handlefullScreen(true)
     // window.open(popviewurl, '_blank');
}
const handleExitFullscreen = () =>{
handlefullScreen(false)
}
    const handleEscExitFullscreen = (e) => {
        if (!document.fullscreenElement) {
            handlefullScreen(false);
            // dataPerPage.current = 7;
            // handlePageChange();
            // maximizableElement.current.node.scrollIntoView({behavior: "smooth"});
        }
    }
       const handleMSEscExitFullscreen = () => {
        if(!document.msFullscreenElement) {
            handlefullScreen(false);
            // dataPerPage.current = 7;
            // handlePageChange();
        }
    }
   const EditCustomForm = () => {
     //alert()
       toggleCustomModal(true)
   }
   const closeCustomModal = () => {
    toggleCustomModal(false);
  };
   const handleAddCF = (customeFieldValues) =>{
     console.log("in popup.js update",customeFieldValues)
    toggleCustomModal(false)
    var selectedCrf={
    ...cartdetails,
    "study_code": protocolStudyCode,
    "OID":customeFieldValues["OID"].trim(),
    "DraftName":DraftName,
    "SourceType": SourceType,
    "DraftFormName": customeFieldValues["DraftFormName"].trim(),
    "study_indication": study_indication,
    "form_identifier":form_identifier,
    "doc_types": "cart_items",
    "cart_type":"CRF",
    //label_id:'',
    "cart_source":cartsource,
    "_etag":etag,
    "protocolversion":protocolversionno,
   // "cart_label_id":cart_label_id,
    "cart_label_id":appState.cart_label_id,
    "cart_label_name":appState.label_name,
    "parent_study_code": studyCode,
    "assessment_id": crfId,
    "id":cartId,
    "created_on":typeof created_on!=='undefined'?created_on:'',
    "created_by":typeof created_by!=='undefined'?created_by:'',
    "HelpText":formHelpText,
    "sourceDraftFormName":formsourceDraftFormName,
    "form_preview_data":{...previewData,EntryRestrictions:customeFieldValues["Entry Restrictions"],ViewRestrictions:customeFieldValues["View Restrictions"]},
    "form_dynamics": [...fldVisitTextArea]        
    }
   console.log("selected crf before update obj",selectedCrf);
       updateCRFRecommendations(selectedCrf)
  .then(res => {
    if(res.data.status === 'SUCCESS') {
      selectedCrf['_etag'] = res.data.etag[0]['_etag'];
    customeFieldValues._etag = res.data.etag[0]['_etag'];
    console.log("in popup.js 4 etag",selectedCrf['_etag'],res.data.etag)
    cfedit(customeFieldValues,cartId)
    // previewData.ViewRestrictions
    //previewData, handlePreviewData
    let editpreviewData = previewData
       //edititem.form_preview_data["EntryRestrictions"] = customevalues["Entry Restrictions"]
      //edititem.form_preview_data["ViewRestrictions"] = customevalues["View Restrictions"]
    editpreviewData["EntryRestrictions"] = customeFieldValues["Entry Restrictions"]
    editpreviewData["ViewRestrictions"] = customeFieldValues["View Restrictions"]
    handlePreviewData({...editpreviewData})
    const { ecscountdata } = appState
    let ecscountinndex = ecscountdata && ecscountdata.length > 0 && ecscountdata.findIndex(ecscount => ecscount.cart_item_id === cartId)
    let ecscountdataobj = ecscountdata && ecscountdata.length > 0 && ecscountdata.find(ecscount => ecscount.cart_item_id === cartId)
    ecscountdataobj["DraftFormName"]=customeFieldValues["DraftFormName"].trim()
    ecscountdataobj["FormOID"]=customeFieldValues["OID"].trim()
    if(ecscountinndex !== -1){
      ecscountdata[ecscountinndex] = ecscountdataobj
    }
    appDispatch({ type: "ECS_Count_data", payload: ecscountdata })
    const { cart_crf } = appState;
    let cartIndex = cart_crf && cart_crf.length >0 && cart_crf.findIndex( crf => crf.id === cartId)
    let cartData = cart_crf && cart_crf.length >0 && cart_crf.find( crf => crf.id === cartId)
    cartData ={selectedCrf}
    if(cartIndex !== -1) {
        cart_crf[cartIndex] = cartData
    }
    appDispatch({type:'CART_CRF',payload:cart_crf})
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.customCrfEdit, type : "success", class: 'successType', time: new Date()}})

  } else if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      } 
      else {
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component','Custom CRF'), type : "error", time: new Date()}})

  }
  })
   }
  useEffect(() => {
     let visitsFLD = visits && visits.length > 0 ? visits.map((visit,i) => ({
      key:visit.id,
      value:visit.id,
      text:visit.name
    })) :[]
    handleFLDVisits([...visitsFLD])
    handleFormOID(formOID)
    handledftName(draftFormName)
    const { cart_crf } = appState;
    let crfDataFd = cart_crf.find(cart => cart.id === cartId)
    if(crfDataFd && crfDataFd["form_dynamics"] &&  crfDataFd["form_dynamics"].length >0) {
      //handleFldVisitTextArea([...crfDataFd["form_dynamics"]])
       let fdarray=crfDataFd["form_dynamics"].map((fd)=>{
          let visitname=visits && visits.length > 0 && visits.filter((v)=>fd.id===v.id)
            if(visitname && visitname.length>0){
               fd["label"] = visitname[0].name
              }
           return fd
        })
       // console.log("fdarray",fdarray)
        handleFldVisitTextArea([...fdarray])
         handleFldVisitTextAreaPayload([...crfDataFd["form_dynamics"]])
    } else {
      handleFldVisitTextArea([])
       handleFldVisitTextAreaPayload([])
    }
    if(crfDataFd && crfDataFd["form_preview_data"] &&  crfDataFd["form_preview_data"]["fields"] && crfDataFd["form_preview_data"]["fields"].length >0)
    {
      let fieldOIDss = crfDataFd["form_preview_data"]["fields"].map(field => {
        if(field.ALSFieldOID && field.ALSFieldOID ) {
          return field.ALSFieldOID
        } else {
        return field.FieldOID
        }
      }
      )
      let fieldNames = crfDataFd["form_preview_data"]["fields"].map( field => (field.PreText))
      handleFieldOIDS([...fieldOIDss])
      handleFieldNames([...fieldNames])
    }
    let generalCommentsCount = comments.filter((co) => co.fieldOID === 'Comments').length;
    handleOtherCommentsCount(generalCommentsCount)

         document.addEventListener("fullscreenchange",handleEscExitFullscreen)
        // }
        return()=>{
           document.removeEventListener("fullscreenchange",handleEscExitFullscreen)
        }
  }, [draftFormName, formOID, visits, form_dynamics, appState, cartId, comments]);
  const renderpretext=(pretext)=>{
   let nonhtml=renderHtml(pretext)
   let renderelement=''
  //  if(nonhtml.length>20){
  //  renderelement=    <Popup
  //             trigger={
                        
  //             nonhtml.slice(0,20)
                
  //            }
  //              position="right center"
  //                  content={nonhtml}
  //                               />
  //  }else{
  //    renderelement=nonhtml
  //  }
   return renderelement
  }

  return (
    <div >
      <StyledPopUp
        trigger={
          isSelected === true ?
          <div style ={{float:"left",display:'flex'}}>
          <div style={{display:'flex'}}>
              <Popup
                trigger={
               <img alt = "comment" src = {comment_outline} onClick={fetchPreviewDataComment} width = {newWidth? "20px": "30px"} style = {{marginRight:newWidth ?'10px':'20px',cursor: "pointer"}}/>       
                  }
                position="left center"    
                   content= {<>
                     <div>
                          {            
          appState&&appState.cart_crf&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["global_comment_count"]!='undefined'&& appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]+appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["global_comment_count"]
            } Total comments
                     </div>
                     <div>
                     {appState&&appState.cart_crf&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]!='undefined'&& appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]} Form level comments</div>
                      </>}
                 />
           <div    style={
            newWidth
          ? {position:'absolute',top: '-15px',paddingLeft:'15px',color: 'rgb(14, 110, 224)',fontSize: '11px'}
          : {position:'absolute',top: '-15px',paddingLeft:'25px',color: 'rgb(14, 110, 224)'}
          }
          >
             {            
          appState&&appState.cart_crf&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["global_comment_count"]!='undefined'&& appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["cumulative_comment_count"]+appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]["global_comment_count"]
            }
            </div>
            </div>
        
          <img alt ="preview" src = {eye_outline} onClick={fetchPreviewDataFromProps}  width = {newWidth? "20px": "30px"} style = {{marginRight: newWidth?"8px":"20px",cursor: "pointer"}}/>
          </div> 
          :
          <div style = {!isupdateals?{float: "left"}:{float: "right"}}><img alt ="preview" src = {eye_outline} onClick={fetchPreviewData} width = {newWidth ? "20px": "30px"} style = {{marginRight: newWidth?"12px":"18px",cursor: "pointer",marginLeft: newWidth? "0":"65px"}} /></div>

          // <Icon
          //   name="eye"
          //   size="small"
          //   circular
          //   style={{
          //     color: "#0460a9",
          //     border: "1px solid #0460a9",
          //     cursor:'pointer'
          //   }}
          //   onClick={fetchPreviewData}
          // />
        }
        open={isopen}
        on='click'
        //onOpen={fetchPreviewData}
        // openOnTriggerClick
        position="right center"
        size="large"
        style={{ marginLeft: "6.5%", zIndex: "2", top: "80px", padding:'0px' }}
        content={
       <Fullscreen enabled={fs} ref={maximizableElement}>
          <ResponsiveDiv ref={popUpRef} fs={fs} class='responsievwidth' style={{ scrollMargin:"100px"}}>
          <div>
            <TopBorderedGrid style={{ background: "#BCE0FD", margin: "0px",boxShadow:"none", borderBottom: "0.5px #0460A9 solid", padding:"10px"}}>
             
                  <Grid.Row>
                    <Grid.Column width={12} textAlign="left">
                    <div style={{display:'flex'}}>
                    {
                      typeof formsourceDraftFormName !== 'undefined' && typeof dftFName !== 'undefined' && dftFName !==formsourceDraftFormName?  <Popup
                       trigger={<h3 style={{fontFamily : "Segoe UI Semibold" }}> {dftFName}*- {formoID} &nbsp;</h3>}
                       content={<div style={{fontFamily : "Segoe UI Semibold" }}> {formsourceDraftFormName}</div>}                     
                       /> :<> <h3 style={{fontFamily : "Segoe UI Semibold" }}> {dftFName}- {formoID} &nbsp;</h3></>
                    }
               
                     
                         { cart_source  && cart_source ==='custom' && role==Roles.RoleOptions[0].value   ?
                                <Icon
                                  style={{ cursor:'pointer',color:'#0460a9'}}
                                  name="pencil alternate"
                                  onClick={()=>EditCustomForm()}
                                /> :
                                isSelected  && role==Roles.RoleOptions[0].value ?
                               <Icon
                                  style={{ cursor:'pointer',color:'#0460a9'}}
                                  name="pencil alternate"
                                  onClick={()=>Editdraftformname()}
                                />:null
                              }
                        
                               <DraftFormNameEditModal open={duplicatedraftname} closeduplicatedraftnamemodal={closeduplicatedraftnamemodal} editselecteditem={appState.cart_crf.filter(crfitem=>crfitem.id===cartId)[0]} addcartitemwithdraftname={addcartitemwithdraftname} isEdit={true}></DraftFormNameEditModal>
                            
                             
                             <CustomFormModal
                            open={openCustomModal}
                            onClose={closeCustomModal}
                            handleAddCF={handleAddCF}
                            closeOnDimmerClick
                            selectStudiesArray={selectStudiesArray}
                            isEdit={true}
                            previewData={previewData}
                            dftFName={dftFName}
                            formoID={formoID}
                          ></CustomFormModal>
                          </div>
                    </Grid.Column>
                    
                      
                     
                    
                
                    <Grid.Column width={2} textAlign="right">
                      {fs&&<img src={assessmentschedule} alt="placeholder" style={{ color: "#0460a9", cursor: "pointer", marginLeft:'1em' }} onClick={handleSetFullScreen} data-cy="assessment-fullscreen"/>}
                       
                    </Grid.Column>
                    <Grid.Column width={2} textAlign="right">
                    {fs&&<Icon name="times" onClick={handleExitFullscreen} style={{ color: "#0460a9", cursor: "pointer", marginLeft:'1em'  }}  data-cy="assessment-fullscreen"/>}
                    {!fs && 
                       <CloseButton
                      name="close"
                      size="small"
                      circular
                      className="closepopup"
                      onClick={() => closeForm()}
                    />}
                   
                    </Grid.Column>
                  </Grid.Row>

                  <Grid.Row
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <Grid.Column width={12} textAlign="left">
                    <Breadcrumb >

                      <Breadcrumb.Section style={ metaField === ""?{cursor:'default',fontFamily : "Segoe UI Semibold",color:'black'}:{cursor:'pointer',fontFamily : "Segoe UI Semibold"}} onClick={reset}>Preview</Breadcrumb.Section>


                      {metaField && metaField !== "" &&  metaField.length<=50 &&
                      <>
                      <Icon name="right angle right"/>

                      
                        <Breadcrumb.Section style={{fontFamily : "Segoe UI Semibold" }}>{metaField}</Breadcrumb.Section>
                      
                      
                      </>
                      }
                      {
                        metaField && metaField !== "" &&  metaField.length>50 &&
                      <>
                      <Icon name="right angle right"/>

                          <Popup
                                  trigger={
                                  
                                    <Breadcrumb.Section style={{fontFamily : "Segoe UI Semibold",color:'black' }}> {metaField.slice(0,50)}...</Breadcrumb.Section>
                                 
                                  }
                                  position="right center"
                                 
                                  content={metaField}
                                />

                      
                        
                      
                      
                      </>
                      }
                      
                    </Breadcrumb>
                    
                  
                    </Grid.Column>
                    {isSelected && 
                    <>
                    
                      <Grid.Column width={4} textAlign="right">
                     
                      
                      {
                        
                      metaField === "" && role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0?<><Icon
                      name="file alternate outline"
                      color="blue"
                      onClick={() => toggleCRFModal(true)}
                    ></Icon>
                    <StyledHead onClick={() => toggleCRFModal(true)}>Custom Field</StyledHead></>:null
                      }
                
                    </Grid.Column>

                      <CRFModal
                        open={openCRFModal}
                        onClose={closeCRFModal}
                        fs={fs}
                        role={role}
                        handleCommentsProp={handleCommentsProp} 
                        comments={comments && comments.length >0 ? comments :[]}
                        cartsource={cartsource}
                        etag = {etag}
                        protocolversionno={protocolversionno}
                        cart_label_id={cart_label_id}
                        closeOnDimmerClick
                        formOID={formOID}
                        crfId={crfId}
                        cartId={cartId}
                        parentStudyCode={studyCode}
                        protocolStudyCode={protocolStudyCode}
                        form_preview_data={ previewData &&
                          previewData}
                        form_dynamics={form_dynamics}
                        OID={OID}
                        DraftName={DraftName}
                        DraftFormName={DraftFormName}
                        form_identifier={form_identifier}
                        study_indication={study_indication}
                        SourceType={SourceType}
                        handleCFADD={handleCFADD}
                        fieldOIDs ={fieldOIDs}
                        PreText={customFieldValue.PreText}
                        FieldOID={customFieldValue.FieldOID}
                        ALSFieldOID={customFieldValue.ALSFieldOID}
                        ControlType={customFieldValue.ControlType}
                        ViewRestrictions={customFieldValue.ViewRestrictions}
                        EntryRestrictions={customFieldValue.EntryRestrictions}
                        isEdit={customFieldEdit}
                        fieldNames={fieldNames}
                        created_by={created_by}
                        created_on={created_on}
                        formsourceDraftFormName={formsourceDraftFormName}
                        formHelpText={formHelpText}
                        title={`${dftFName} - ${formoID}`}
                        cartdetails={cartdetails}
                      />

                    
                      </>
                  }
                  </Grid.Row>
                
              </TopBorderedGrid>
              
             <PopupBodydiv>
                <Grid container style={{marginTop:"5px"}}>
                   {
                flag === 0 ? 
                  previewData &&
                    previewData.fields &&
                    previewData.fields.length > 0 &&
                    previewData.fields.map((field) => (
                    //   <div>
                     
                   (field.IsLog === false && !field.hasOwnProperty('IsCustom') ) ?
                        <Segment
                          style={{
                            backgroundColor: field.IsCustom && field.IsCustom ? '#bce0fd' :!field.IsVisible?"#f5c799":"#FAFAFA",
                            width: "100%",
                            borderRadius:'0',
                            boxShadow:'none',
                            margin:'10px 0'
                          }}    
                        >
                          <Grid>
                            {field.IsVisible === true || !field.IsVisible === true ?
                            <Grid.Row>
                           
                            <Grid.Column width={field.VariableOID !== "" ?'':13} style={{alignSelf:'center',display:'flex',width:field.VariableOID === ""?'100%':'37.5%'}}>
                              <Heading onClick={()=>setMetaField(field,false)}>{renderHtml(field.PreText)}</Heading>
                              {field.HelpText && field.HelpText !== "" && (                                
                                <Popup
                                  trigger={
                                    <span ref={helpTextRef}>
                                      <StyledInfo
                                        name="info"
                                        circular
                                        size="tiny"
                                      />
                                    </span>
                                  }
                                  position="bottom center"
                                   on='click'
                                  content={<div style={{maxHeight:'100px',overflowY:'auto'}}>{field.HelpText}</div>}
                                />
                              )}
                            </Grid.Column>
                            {field.VariableOID !== "" ?
                            <Grid.Column
                              width={7}
                              style={{display:'flex',alignSelf:'center'}}
                            >
                            { 
                              formControl(field.ControlType,field.DataDictionaryName !== undefined && field.DataDictionaryName.length>0?field.DataDictionaryName:[],field)																																			  
                            }
                              {field.DataDictionaryName !== undefined && field.DataDictionaryName.length >0  ? 
                                  <Popup
                                  trigger={
                                    <span ref={helpTextRef}>
                                      <StyledInfo
                                        name="info"
                                        circular
                                        size="tiny"
                                      />
                                    </span>
                                  }
                                  style={{width:'10px',zIndex: "2"}}
                                  position="bottom center"
                                   on='click'
                                  content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                /> : null
                              }
                            </Grid.Column> : null
                            }
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                            {role==Roles.RoleOptions[0].value && isSelected && field.IsCustom && field.IsCustom === true ?
                                <Icon
                                  style={{ cursor:'pointer',color:'#0460a9'}}
                                  name="pencil alternate"
                                  onClick={()=>setCustomFieldEdit(field.PreText,field.FieldOID,field.ALSFieldOID,field.ControlType,field.ViewRestrictions,field.EntryRestrictions)}
                                /> : null
                              }
                            </Grid.Column>
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                              {isSelected && (
                                 <Notification>
                                {/* <CommentIcon
                                  style={{ marginLeft:'20px',cursor:'pointer' }}
                                  name="comment outline"
                                  onClick={()=>setMetaField(field,true,field.FieldOID)}
                                ></CommentIcon> */}
                    <img src = {ic_chat_bubble_outline_24}  width = "14px" onClick={()=>setMetaField(field,true,field.FieldOID)} style={{cursor:'pointer',marginLeft: "20px" }}/>
                    <BadgeNew>{comments.filter((co)=>
                          co.fieldOID==field.FieldOID
                        ).length}</BadgeNew>
                      </Notification>
                                
                              )}
        
                            </Grid.Column>
                          </Grid.Row>
                            :
                            <Grid.Column width={16} style={{alignSelf:'center',display:'flex'}}>
                              <Heading >{renderHtml(field.PreText)}</Heading>
                            </Grid.Column>
                            }
                          </Grid>
                        </Segment> : null
                    //   </div>
                    )): null}
           
                    {flag === 0 && 
                      (logLineFields.length > 0 ) ? (
                      <Segment
                          style={{
                          border: "1px solid #BCE0FD",
                          width: "100%",
                          borderRadius:'0',
                          boxShadow:'none'
                        }}
                      >
                        <Grid>
                            <Grid.Row>
                              <Grid.Column width={16} textAlign='left' style={{paddingBottom:'3px',fontFamily : "Segoe UI Semibold" }}>
                                 <Heading> Logline Field </Heading>
                              </Grid.Column> 
                            </Grid.Row>
                            <Grid.Row style={{paddingTop:'0'}} >
                            <Grid.Column width={16}>
                            <div style={{overflowX:'auto'}}>
                              <Table>
                                <Table.Header>

                                <Table.Row>
                                <Table.HeaderCell style={isFirstPage?{cursor:'not-allowed',borderBottom:'none'}:{borderBottom:'none'}} >
                                
                                   <StyledPagination
                                      onPageChange={paginate}
                                      firstItem={null}
                                      lastItem={null}
                                      nextItem={null}
                                      pageItem={null}
                                      ellipsisItem={null}
                                      totalPages={totalPages}
                                      activePage={currentPage.current}
                                      // disabled={isFirstPage}
                                      cursorallowed={isFirstPage}
                                      style={isFirstPage?{cursor:'not-allowed'}:{}}
                                      prevItem={{ content: <Icon name="angle left" disabled={isFirstPage} style={{ color: !isFirstPage?"#0460a9":'',cursor: isFirstPage?"not-allowed":"" }}/>, icon: true , disabled:isFirstPage}}
                                     />

                                </Table.HeaderCell  >
                                 {paginationLoglineHeaders && paginationLoglineHeaders.length >0 && 
                                    paginationLoglineHeaders.map(field => (
                                        
                                      <Table.HeaderCell style={{borderBottom:'none'}} >
                                        
                                          {field.HelpText && field.HelpText !== "" && (                                
                                              <Popup
                                                trigger={
                                                  <span ref={helpTextRef}>
                                                    <StyledInfo
                                                      name="info"
                                                      circular
                                                      size="tiny"
                                                      style={{cursor:'pointer'}}
                                                    />
                                                  </span>
                                                }
                                                position="bottom center"
                                                on='click'
                                                content={field.HelpText}
												
                                              />
                                              )}
                                       
                                      </Table.HeaderCell>
                                        
                                    ))
                                  }
                                     <Table.HeaderCell style={isLastPage?{cursor:'not-allowed',borderBottom:'none'}:{borderBottom:'none'}}>
									
									  
                                        <StyledPagination
                                      onPageChange={paginate}
                                      firstItem={null}
                                      lastItem={null}
                                      prevItem={null}
                                      pageItem={null}
                                      ellipsisItem={null}
                                      style={isLastPage?{cursor:'not-allowed'}:{}}
                                      cursorallowed={isLastPage}
                                      nextItem={{ content: <Icon name="angle right" style={{ color: !isLastPage?"#0460a9":'',cursor: isLastPage?"not-allowed":""  }} />, icon: true,disabled:isLastPage }}
                                      totalPages={totalPages}
                                      activePage={currentPage.current}
                                     />
									
									
									 
								
                                     </Table.HeaderCell>
                                  </Table.Row>
                                  
                                   <Table.Row>
								   
                                         <Table.HeaderCell style={{borderBottom:'none'}}>
								  
                                    </Table.HeaderCell>
                                        
                                 {paginationLoglineHeaders && paginationLoglineHeaders.length >0 && 
                                    paginationLoglineHeaders.map(field => (
                                        
                                      <Table.HeaderCell style={{borderBottom:'none', backgroundColor:!field.IsVisible ? "#f5c799" : !field.DraftFieldActive ? "#d9d9d9" : "#FAFAFA"}} >
									  
                                        {
                                          renderHtml(field.PreText).length>20&&
                                           <Popup
                                        trigger={
                                     <Heading style={{cursor:'pointer',width:'150px'}} onClick={()=>setMetaField(field,false)}>{renderHtml(field.PreText).slice(0,20)}... </Heading>
								 
								 
                                  }
                                  position="right center"
								 
                                  content={renderHtml(field.PreText)}
                                />
                                        }
                                        {
                                           renderHtml(field.PreText).length<=20&&
                                            <Heading style={{cursor:'pointer',width:'150px'}} onClick={()=>setMetaField(field,false)}>{renderHtml(field.PreText)}</Heading>
                                        }
                                        <Heading style={{cursor:'pointer',width:'150px'}} onClick={()=>setMetaField(field,false)}>{renderpretext(field.PreText)} </Heading>
									  
                                      </Table.HeaderCell>
										
                                    ))
                                  }
                                  <Table.HeaderCell style={{borderBottom:'none'}}>
									
                                  </Table.HeaderCell>
                                  </Table.Row>
                                  {
                                    isSelected && 
                                        <Table.Row>
                                         <Table.HeaderCell style={{border:'none'}}>
                                          </Table.HeaderCell>
                                 {isSelected && paginationLoglineHeaders && paginationLoglineHeaders.length >0 && 
                                    paginationLoglineHeaders.map(field => (
                                        
                                      <Table.HeaderCell style={{border:'none'}}>
                                      
                                                  {isSelected && (
                                          <Notification>       
                                    <img src = {ic_chat_bubble_outline_24}  width = "35%" onClick={()=>setMetaField(field,true,field.FieldOID)} style={{ marginLeft:'20px',cursor:'pointer' }}/>
                                   <Badge>{comments.filter((co)=>
                                        co.fieldOID==field.FieldOID
                                            ).length}</Badge>
                                       </Notification>                                      
                                        )}
                                       
                                      </Table.HeaderCell>
                                        
                                    ))
                                  }
                                   <Table.HeaderCell style={{border:'none'}}>
                                          </Table.HeaderCell>
                                  
                                    </Table.Row>
                                    }
                                    
                                           <Table.Row>
                                           <Table.HeaderCell style={!isSelected ? {borderTop:"none"} :{}}>
                                          </Table.HeaderCell>
                                    {paginationLoglineHeaders && paginationLoglineHeaders.length >0 && 
                                    paginationLoglineHeaders.map(field => (
                                        
                                      <Table.HeaderCell style={!isSelected ? {borderTop:""} :{}} >
                                      
                                               {field.DataDictionaryName !== undefined && field.DataDictionaryName.length >0  ? 
                                                    <Popup
                                                    trigger={
                                                      <span ref={helpTextRef}>
                                                        <StyledInfo
                                                          name="info"
                                                          circular
                                                          size="tiny"
                                                          style={{cursor:'pointer'}}
                                                        />
                                                      </span>
                                                    }
                                                    style={{width:'10px'}}
                                                     on='click'
                                                     
                                                    position="bottom center"
                                                    content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                                  /> : null
                                              }
                                    
                                      </Table.HeaderCell>
                                        
                                    ))
                                    }
                                     <Table.HeaderCell style={!isSelected ? {borderTop:""} :{}}>
                                          </Table.HeaderCell>
                                  
                                  </Table.Row>

                                  {/*
							 
                                  <Table.Row>
                                  <Table.HeaderCell>
                                    <StyledPagination
                                      onPageChange={paginate}
                                      firstItem={null}
                                      lastItem={null}
                                      nextItem={null}
                                      pageItem={null}
                                      ellipsisItem={null}
                                      totalPages={totalPages}
                                      activePage={currentPage.current}
                                      prevItem={{ content: <Icon name="angle left" style={{ color: !isFirstPage?"#0460a9":'' }}/>, icon: true , disabled:isFirstPage}}
                                     />
                                  </Table.HeaderCell>
                                  
                                  {paginationLoglineHeaders && paginationLoglineHeaders.length >0 && 
                                    paginationLoglineHeaders.map(field => (
                                      <Table.HeaderCell style={{cursor:'pointer'}} >
                                        <Grid>
                                        <Grid.Row>
                                        <Grid.Column width={16}>
                                          {field.HelpText && field.HelpText !== "" && (                                
                                              <Popup
                                                trigger={
                                                  <span ref={helpTextRef}>
                                                    <StyledInfo
                                                      name="info"
                                                      circular
                                                      size="tiny"
                                                    />
                                                  </span>
                                                }
                                                position="right"
                                                on='click'
                                                content={field.HelpText}
                                                
                                              />
                                              )}
                                        </Grid.Column>
                                        </Grid.Row>
                                        <Grid.Row>
                                        <Grid.Column width={16}>
                                        <Heading  onClick={()=>setMetaField(field,false)}>{ReactHtmlParser(field.PreText)} </Heading>
                                        </Grid.Column>
                                        </Grid.Row>
                                        <Grid.Row>
                                        
                                        <Grid.Column width={16}>
                                                  {isSelected && (
                                          <Notification>       
                                    <img src = {ic_chat_bubble_outline_24}  width = "35%" onClick={()=>setMetaField(field,true,field.FieldOID)} style={{ marginLeft:'20px',cursor:'pointer' }}/>
                                   <Badge>{comments.filter((co)=>
                                        co.fieldOID==field.FieldOID
                                            ).length}</Badge>
                                       </Notification>                                      
                                        )}
                                        </Grid.Column>
                                    
                                        </Grid.Row>
                                        <Grid.Row>
                                            <Grid.Column width={16}>
                                           {field.DataDictionaryName !== undefined && field.DataDictionaryName.length >0  ? 
                                                    <Popup
                                                    trigger={
                                                      <span ref={helpTextRef}>
                                                        <StyledInfo
                                                          name="info"
                                                          circular
                                                          size="tiny"
                                                        />
                                                      </span>
                                                    }
                                                    style={{width:'10px'}}
                                                     on='click'
                                                     
                                                    position="top center"
                                                    content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                                  /> : null
                                              }
                                        </Grid.Column>
                                        </Grid.Row>
                                        </Grid>
                                      </Table.HeaderCell>
                                    ))
                                  }
                                  <Table.HeaderCell>
                                    <StyledPagination
                                      onPageChange={paginate}
                                      firstItem={null}
                                      lastItem={null}
                                      prevItem={null}
                                      pageItem={null}
                                      ellipsisItem={null}
                                      nextItem={{ content: <Icon name="angle right" style={{ color: !isLastPage?"#0460a9":'' }} />, icon: true,disabled:isLastPage }}
                                      totalPages={totalPages}
                                      activePage={currentPage.current}
                                     />
                                  </Table.HeaderCell>
                                  </Table.Row>*/}
                                </Table.Header>
                               
                                {logLineDefaultValueExists? <Table.Body style={{fontFamily : 'Segoe UI Semibold'}}>
                                 
                                    {paginationLoglineBody && paginationLoglineBody.length > 0 && 
                                      paginationLoglineBody.map((b,index) => {
                                        return (
                                          <Table.Row key={index}>
                                            <Table.Cell />
                                            {b&&b.length>0&&b.map( (e,i)=>{
                                                return (
                                                  <Table.Cell>
                                                      {(((e === 'RadioButton (Vertical)') || (e === 'Text') ||
                                                        (e === 'DropDownList') || (e === 'Dynamic SearchList') ||
                                                        (e === 'SearchList') || (e === 'DateTime') ||
                                                        (e === 'CheckBox') || (e === 'LongText') ||
                                                        (e === 'Text') || (e === 'Text (Label)') ||
                                                        (e === 'RadioButton')) && e.VariableOID !== "" ) ? formControl(e,[],paginationLoglineHeaders[i]) : e
                                                        //The below line is to render form with input fields when multiple pipes ("|") are  present in metadata. 
                                                        // (e === 'RadioButton')) && e.VariableOID !== "" ) ? formControl(e,[],paginationLoglineHeaders[i]) : (e.length >0 || e !== "") ? e : formControl(paginationLoglineHeaders[i].ControlType,[],[])
                                                      }
                                                  </Table.Cell>
                                                )
                                            })
                                            }
                                            {/* <Table.Cell>
                                              {b.val2}
                                            </Table.Cell> */}
                                            {/* {b.cTypes.map(ctype =>{
                                              return (
                                                <Table.Cell>
                                                  {formControl(ctype,[])}
                                                </Table.Cell>
                                              )
                                            })} */}
                                            <Table.Cell />
                                          </Table.Row>
                                          )
                                      })}
                                </Table.Body>: <Table.Body style={{fontFamily:'Segoe UI Semibold'}}>
                                  <Table.Row>
                                  <Table.Cell />
                                    {paginationLoglineBody && paginationLoglineBody.length > 0 && 
                                      paginationLoglineBody.map(b => (
                                        <Table.Cell>
                                          {b.VariableOID === "" ? "":  formControl(b.ControlType,b.DataDictionaryName !== undefined && b.DataDictionaryName.length >0 ? b.DataDictionaryName : [], b)}
                                        </Table.Cell>
                                      ))
                                    }
                                    <Table.Cell />
                                  </Table.Row>
                                </Table.Body>}
                              </Table>
                              </div>
                            </Grid.Column>
                          </Grid.Row>
                        </Grid>
                      </Segment>
                    ) :null
                      
                    }
    {
                flag === 0 ? 
                  previewData &&
                    previewData.fields &&
                    previewData.fields.length > 0 &&
                    previewData.fields.map((field) => (
                    //   <div>
                     
                   (field.IsCustom === true) ?
                        <Segment
                          style={{
                            backgroundColor: field.IsCustom && field.IsCustom ? '#bce0fd' :!field.IsVisible?"#f5c799":"#FAFAFA",
                            width: "100%",
                            borderRadius:'0',
                            boxShadow:'none'
                          }}
                          
                        >
                   
                          <Grid>
                            {field.IsVisible === true?
                            <Grid.Row>
                            <Grid.Column  style={{alignSelf:'center',display:'flex',width:field.VariableOID === ""?'100%':'37.5%'}}>
                              <Heading style={{wordBreak:'break-word'}} onClick={()=>setMetaField(field,false)}>{renderHtml(field.PreText)}</Heading>
                              {field.HelpText && field.HelpText !== "" && (                                
                                <Popup
                                  trigger={
                                    <span ref={helpTextRef}>
                                      <StyledInfo
                                        name="info"
                                        circular
                                        size="tiny"
                                      />
                                    </span>
                                  }
                                  position="bottom center"
                                   on='click'
                                  content={field.HelpText}
                                />
                              )}
                            </Grid.Column>
                            {field.VariableOID !== "" ?
                            <Grid.Column
                              width={7}
                              style={{display:'flex',alignSelf:'center'}}
                            >
                            {
                              formControl(field.ControlType,field.DataDictionaryName !== undefined && field.DataDictionaryName.length>0?field.DataDictionaryName:[],field)
                            }
                              {field.DataDictionaryName !== undefined && field.DataDictionaryName.length >0  ? 
                                  <Popup
                                  trigger={
                                    <span ref={helpTextRef}>
                                      <StyledInfo
                                        name="info"
                                        circular
                                        size="tiny"
                                      />
                                    </span>
                                  }
                                  style={{width:'10px'}}
                                  position="bottom center"
                                   on='click'
                                  content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                /> : null
                              }
                            </Grid.Column> : null
                            }
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                            {role==Roles.RoleOptions[0].value && isSelected && field.IsCustom && field.IsCustom === true ?
                                <Icon
                                  style={{ cursor:'pointer',color:'#0460a9'}}
                                  name="pencil alternate"
                                  onClick={()=>setCustomFieldEdit(field.PreText,field.FieldOID,field.ALSFieldOID,field.ControlType,field.ViewRestrictions,field.EntryRestrictions)}
                                /> : null
                              }
                            </Grid.Column>
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                              {isSelected && (
                                 <Notification>
                                {/* <CommentIcon
                                  style={{ marginLeft:'20px',cursor:'pointer' }}
                                  name="comment outline"
                                  onClick={()=>setMetaField(field,true,field.FieldOID)}
                                ></CommentIcon> */}
                    <img src = {ic_chat_bubble_outline_24}  width = "14px" onClick={()=>setMetaField(field,true,field.FieldOID)} style={{cursor:'pointer',marginLeft: "20px" }}/>
                    <BadgeNew>{comments.filter((co)=>
                          co.fieldOID==field.FieldOID
                        ).length}</BadgeNew>
                      </Notification>
                                
                              )}
        
                            </Grid.Column>
                          </Grid.Row>
                            :
                            <Grid.Column width={6} style={{alignSelf:'center',display:'flex'}}>
                              <Heading >{renderHtml(field.PreText)}</Heading>
                            </Grid.Column>
                            }
                          </Grid>
                        </Segment> : null
                    //   </div>
                    )): null}
               
              
                     {/* {flag === 0 ? previewData  &&  !previewData.hasOwnProperty('CoderConfiguration') && 
                (<Segment
                    style={{
                      width: "100%",
                      borderRadius:'0',
                      border:'none',
                      display:'flex',
                      justifyContent:'center',
                      paddingTop:'26px',
                      boxShadow:'none'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={16} textAlign="center">
                          <Heading> Please add fields using custom field link</Heading>
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>) : null 
            } */}
                    {flag === 0 &&
                  previewData &&
                    previewData.fields &&
                    previewData.fields.length > 0 ? <Divider style={{width:'100%'}}/> : null}
                    {flag === 0 ?
                    previewData &&
                    (<Segment
                        style={{
                          backgroundColor: "#F1F9FF",
                          border: "1px solid #BCE0FD",
                          width: "100%",
                          borderRadius:'0',
                           boxShadow:'none'
                        }}
                        
                      >
                        <Grid>
                          <Grid.Row>
                            <Grid.Column width={6} style={{alignSelf:'center'}}>
                              <Heading style={{cursor: "default"}}> View Restrictions</Heading>
                            </Grid.Column>
                            <Grid.Column width={6}>
                            <TitleStyle>{ previewData.ViewRestrictions && previewData.ViewRestrictions !== "" ?previewData.ViewRestrictions:"" }</TitleStyle>
                            </Grid.Column>
                            <Grid.Column
                              width={4}
                              style={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              {isSelected && <Notification>
                                <img onClick={()=>showComments('view_restrictions')} src = {ic_chat_bubble_outline_24}  width = "70%"/> 
                                {/* <MessageIcon onClick={()=>showComments('view_restrictions')} name="comment outline"></MessageIcon> */}
                            <Badge>{comments.filter((co)=>
                          co.fieldOID=="view_restrictions"
                        ).length}</Badge>
                      </Notification>}
                            </Grid.Column>
                          </Grid.Row>
                        </Grid>
                      </Segment>)
                          :null
            }
            {flag === 0 ? previewData &&   
                (<Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "100%",
                      borderRadius:'0',
                       boxShadow:'none'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6} style={{alignSelf:'center'}}>
                          <Heading style={{cursor: "default"}}> Entry Restrictions</Heading>
                        </Grid.Column>
                        <Grid.Column width={6}>
                          <TitleStyle> {previewData.EntryRestrictions && previewData.EntryRestrictions !== "" ?previewData.EntryRestrictions:""}</TitleStyle>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          {isSelected && <Notification> 
                            <img onClick={()=>showComments('entry_restrictions')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
                            {/* <MessageIcon onClick={()=>showComments('entry_restrictions')}  name="comment outline"></MessageIcon> */}
                        <Badge>{comments.filter((co)=>
                          co.fieldOID=="entry_restrictions"
                        ).length}</Badge>
                      </Notification>}
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>) : null 
            }
            {flag === 0 ? previewData  &&  previewData.hasOwnProperty('CoderConfiguration') &&
                (<Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "100%",
                      borderRadius:'0',
                       boxShadow:'none'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6}>
                          <Heading style={{cursor: "default"}}> Coder Configuration</Heading>
                        </Grid.Column>
                        <Grid.Column width={6}>
                          {previewData.CoderConfiguration === "" ? <TitleStyle>Not Available</TitleStyle> : <TitleStyle>Available</TitleStyle>}
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         {isSelected &&  <Notification>
                          <img onClick={()=>showComments('coder_configuration')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
                            {/* <MessageIcon onClick={()=>showComments('coder_configuration')} name="comment outline"></MessageIcon> */}
                        <Badge>{comments.filter((co)=>
                          co.fieldOID=="coder_configuration"
                        ).length}</Badge>
                      </Notification>}
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>) : null 
            }
            {flag === 0 ? isSelected=== true &&  
                (<Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "100%",
                      borderRadius:'0',
                       boxShadow:'none'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={14}>
                          <Heading onClick={setFLD}> Form Level Dynamic Requirements</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={2}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         {isSelected &&  <Notification> 
                          <img onClick={()=>showComments('form_level_dynamic_requirements')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
                           {/* <MessageIcon onClick={()=>showComments('form_level_dynamic_requirements')} name="comment outline"></MessageIcon> */}
                        <Badge>{comments.filter((co)=>
                          co.fieldOID=="form_level_dynamic_requirements"
                        ).length}</Badge>
                       </Notification>}
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>) : null 
            }
            {flag === 0 ? isSelected=== true &&  
                (<Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "100%",
                      borderRadius:'0',
                       boxShadow:'none'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={12}>
                          <Heading onClick={()=>showComments('Comments')}>Form Level Comments</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         {isSelected &&  
                        //  <MessageIcon onClick={()=>showComments('Comments')} name="comment outline"></MessageIcon>
                         <Notification>
                           {/* <Icon onClick={()=>showComments('Comments')} name="comment outline" /> */}
                           <img src = {ic_chat_bubble_outline_24}  onClick={()=>showComments('Comments')} width = "70%"/>
                            <Badge>{otherCommentsCount}</Badge>
                         </Notification>
                         }
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>) : null 
            }
             {flag ===1 ?
             (<StyledTab onTabChange={handleTabChange} isSelected={isSelected} activeIndex={activeIndex}  panes={isSelected ? panes : panes.filter(item => item.menuItem === "Meta Data")}/>):null
             }
             {flag ===2 &&
                (
                <Segment style={{border:'none',width:'100%',boxShadow:'none'}}>
                  <Grid>
                  <Grid.Row columns={16}>
                    <Grid.Column width={16} style={{paddingLeft:'1px'}}>
                      <Title>Form Level Dynamic Requirements </Title>
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={16}>
                    <Grid.Column width={16} style={{paddingLeft:'1px'}}>
                    {
                      role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0?<Dropdown selection fluid onChange={visitsOnChange} placeholder="Add Visit" options={fldVisits.length >0 ?fldVisits:[]} style={{width:'102%'}}/>:null
                    }
                      
                    </Grid.Column>
                  </Grid.Row>
                  {
                    fldVisitTextArea && fldVisitTextArea.length > 0 ?
                    fldVisitTextArea.map( visit=>(
                      visit.label !== '' ?
                        <Segment style={{width:'100%', boxShadow:'none'}}>
                          <Grid>
                          <Grid.Row  columns={16}>
                            <Grid.Column width={14}>
                              {visit.label}
                            </Grid.Column>
                            <Grid.Column width={2} style={{textAlign:'end'}}>
                            {
                              role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0? <Icondelete 
                               content="Confirm Delete?"
                               name="close"
                               handleDeleteCB={() => removeVisit(visit.id)}
                            />:null
                            }
                           
                            </Grid.Column>
                          </Grid.Row>
                          <Grid.Row  columns={16} style={{paddingTop:'14px'}}>
                            <Grid.Column width={16}>
                              <TextAreaEdit placeholder="Enter Information here" disabled={role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0?false:true} value={visit.value} onChange={(e,data)=>fldTextAreaChange(e,data,visit.id)}/>
                            </Grid.Column>
                          </Grid.Row>
                          </Grid>
                        </Segment>:null
                    ))
                    :null
                  }
                  <Grid.Row columns={16}>
                    <Grid.Column width={16} textAlign="right">
                    {
                      role==Roles.RoleOptions[0].value && appState.cart_label_id.length!=0?<FLDButton disabled={!disablefldsavebtn} onClick={handleFLDSave}>Save</FLDButton>:null
                    }
                      
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
                </Segment>
                )
              }
              {flag ===3 ?
             (<StyledTab   panes={commentsPane}/>):null
             }
             {flag === 0 && !isSelected && !isupdateals ?
             <Grid style={{width:'100%'}}>
               <Grid.Row>
                 <Grid.Column width={16} textAlign="center">
                    <Icon name="cart" style={{color:'#0460a9',cursor:'pointer'}} onClick={()=>{handleAdd(value,index)}}/>
                </Grid.Column>
              </Grid.Row>
             </Grid>
             :null}
             
            </Grid>
            </PopupBodydiv>
            </div>
          </ResponsiveDiv>
          </Fullscreen >
        }
      />
    </div>
  );
})

export default PopUp
