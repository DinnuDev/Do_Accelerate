import React, {useState, useEffect, useContext,useRef} from 'react';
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
  Pagination,
  Container
} from "semantic-ui-react";
import styled from "styled-components";
import { StyledCheckBox } from "../../Components/Forms/FormFields";
import { TopBorderedGrid } from "../../Components/Grids/Grids";

import {getCartDetails,getCRFPreviewDetails} from '../../Services/ViewpopupServices'
import { AppContext } from '../../Store/AppContext';
import ReactHtmlParser from 'react-html-parser'
import Roles from '../../Utils/Roles.json';
import ic_chat_bubble_outline_24 from "../../Assets/img/ic_chat_bubble_outline_24.svg";
import Comments from "./Comments";
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm'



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

}`;
const BadgeNew = styled.div`{
  position: absolute;
  top: -16px;
  right: -1px;
  //padding: 5px 10px;
  border-radius: 50%;
  //background-color: red;
  color: #0460a9;

}`;


    const StyledDropdown = styled(Dropdown)`
        &&&& {
            color: #0460a9;

            border-radius: 0;
        }

        &.ui.fluid.selection.dropdown {
            min-height: 0;

            height: 18px;

            width: 10px;

            line-height: 1px;
        }

        &.ui.fluid.dropdown > .dropdown.icon {
            top: 4px;
        }

        &.ui.selection.active.dropdown .menu {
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
      
    const StyledInput = styled(Input)`
        &.ui.input > input {
            border-radius: 0px;
        }
    `;

    
    const CloseButton = styled(Icon)`
    &&&& {
        position: relative;
        color: #0460a9;
        border: 1px solid #0460a9;
    }
    background-color: #f1f9ff;
    cursor: pointer;
    `;

    const StyledBackground = styled.span`
        background: #f1f9ff;
        width: -webkit-fill-available;
        padding: inherit;
        margin-left: -20px;
        margin-right: -20px;
        margin-top: -20px;
        `;

    const CommentIcon = styled(Icon)`
        color: #5291dd;
        cursor: pointer;
    `;

    const TextStyle = styled.span`
        font-size: 10px;
    `;
      
    const StyledInfo = styled(Icon)`
        &&&& {
          border: 1px solid #bce0fd;
          color: #0460a9;
          margin-top: 5px;
          margin-right: 10px;
        }
        cursor: pointer;
      `;

const Heading = styled.div`
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  font: Semibold 18px/24px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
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

const SubHeading = styled.div`
  text-align: left;
  font-size: 10px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;


const Title = styled.div`
  font-size: 16px;

  text-align: left;
  font: Semibold 22px/30px Segoe UI;
  letter-spacing: 0px;
  color: #0460a9;
  opacity: 1;
`;

const TitleStyle = styled.span`
  font-size: 13px;
`;
const ContentWrapper = styled(Container)`
   {
    &&&& {
      margin: 85px 0 0 0;
      padding-top: 10px;
      width:100%
    }
  }
`
const DateDiv = styled.div`{
  border: 1px solid;
  padding: 3px;
  border-radius: 2px;
  margin-right: 6px;
}`;
const StyledTab = styled(Tab)`
  {
    &&&& {
      .ui.attached.menu {
        border-bottom : none;
      }
      .ui.tabular.menu .active.item{
        background: none #fff;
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

const FLDButton = styled(Button)`{
  &&&& {
      background-color: #0460A9;
      color: white;
      border-radius: 0;
      width:116px;
  }
}`;

export default function PopUpView(props){
  const urlStudyCode = props.match.params.studyCode;
  const urlCartId = props.match.params.cartid;
  const urlParentStudyCode = props.match.params.parentStudy;
  const urlOid = props.match.params.urlOid;
    const { appState } = useContext(AppContext);
    const [closePopup, setClosePopup] = useState(false);
    const [isopen, setisopen] = useState(false);
    const [flag, setFlag] = useState(0);
    //const appdata = JSON.parse(localStorage.getItem('ecsdata'));
    const [formData, setformData] = useState({})
    const [dftFName,handledftName] = useState('');
    const [formoID,handleFormOID] = useState('');
     const [popviewurl,setpvu] =useState('')
  const [customFields, handleCustomFields] = useState([]);
  const [previewData, handlePreviewData] = useState({});
  const popUpRef= useRef(null);
  const helpTextRef =useRef(null);
  const [metaField,handleMetaField] = useState("");
  const [metaFields,handleMetaFields] = useState([]);
  const [logLineFields,handleLogLineFields] = useState([]);
  const [showFormLevelDynamic,toggleFLD] = useState(false);
  const [fldVisits,handleFLDVisits]= useState([]);
  const [viewMore,handleViewMore] = useState(false);
  const [metaHeight,handleMetaHeight] = useState("");
  const [fldVisitTextArea,handleFldVisitTextArea] = useState([])
  const [activeIndex,handleActiveIndex] = useState(0);
  const [commentSource,handleCommentSource]= useState('');
  const [comments,handleComments] = useState([]);
  const [isCustom,handleIsCustom] = useState(false);
  const [isSelected,handleisselected]=useState(false)
  const [fldOID,handleFldOID] = useState('');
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
  const [commentCount,handleCommentCount] = useState(0);
  const [openCRFModal, toggleCRFModal] = useState(false);
  const preivewDataRef = useRef();
  const [logLineHeaders,handleLogLineHeaders] = useState([]);
  const [logLineBody,handleLogLineBody] = useState([]);
   const [isFirstPage,handleFirstPage] = useState(false);
  const [isLastPage,handleLastPage] = useState(false);
  const [paginationLoglineHeaders,handlePGLH] = useState([])
  const [paginationLoglineBody,handlePGLB] = useState([])
   const [fieldOIDs,handleFieldOIDS] = useState([]);

    useEffect( ()=>{
    if(urlCartId ==="recommendation"){

        getCRFPreviewDetails(urlStudyCode,urlOid,urlParentStudyCode).then((res)=>{
            handledftName(urlParentStudyCode)
        handleFormOID(urlOid)
            handlePreviewData({ ...res.data.results });
             preivewDataRef.current ={...res.data.results};
          let logLineFields = res.data.results.fields.filter(field => field.IsLog === true && field.IsVisible === true);
          handleLogLineFields([...logLineFields])
           if(logLineFields && logLineFields.length > 0)
          {
            // let headers = logLineFields.filter(lf => lf.HeaderText !== '').map(el => (el.HeaderText));
            let headers = logLineFields;
            handleLogLineHeaders([...headers])
            logLineHeadersRef.current = [...headers]
            logLineRef.current = [...logLineFields]
            let val = Math.ceil(logLineFields.length/dataPerPage.current)
            handleTotalPages(val)
            let bodyValue = logLineFields.filter( el => (el.DefaultValue !== '' ))
        if(bodyValue.length > 0) {
         handleLogLineDefaultValueExists(true)
         let dfValues = logLineFields.filter( el => el.DefaultValue !== '')
         .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== "").map(v=> (fd.DataDictionaryName.length > 0 ? fd.DataDictionaryName.map( dd => { if(dd["CodedData"] === v) return dd["UserDataString"]}).find(l => l !== undefined) : v)),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length,ordinal:fd.Ordinal}))
        //  logLineFields.filter( el => el.DefaultValue !== '')
        //                 .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== ""),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length}))
         let noOfRows = Math.max(...dfValues.map( el => (el.length)))
         let final =[];
         for (let i = 0; i < dfValues.length; i++) {
           for (let j = 0; j < noOfRows; j++) {
             if(!final[j]) {
               final[j] =[]
             }
             final[j][i] = {val :dfValues[i].vals[j] ?dfValues[i].vals[j]:'',ordinal:dfValues[i].ordinal};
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
        }).catch((err) => console.log(err))

    }else {
       getCartDetails(urlStudyCode,urlCartId ).then((res)=>{
        console.log("getCartDetails",res.data.result.cart_items[0])
        handledftName(res.data.result.cart_items[0].DraftFormName)
        handleFormOID(res.data.result.cart_items[0].OID)
        console.log("handlePreviewData",res.data.result.cart_items[0].form_preview_data)
        handleFldVisitTextArea([...res.data.result.cart_items[0].form_dynamics])
        
         handlePreviewData(res.data.result.cart_items[0].form_preview_data);
         let form_preview_data = res.data.result.cart_items[0].form_preview_data 
          let logLineFields = form_preview_data  && form_preview_data.fields && form_preview_data.fields.length >0 ? form_preview_data.fields.filter(field => field.IsLog === true && field.IsVisible === true) : [];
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
        if(logLineFields && logLineFields.length > 0)
          {
            // let headers = logLineFields.filter(lf => lf.HeaderText !== '').map(el => (el.HeaderText));
            let headers = logLineFields;
            handleLogLineHeaders([...headers])
            logLineHeadersRef.current = [...headers]
            logLineRef.current = [...logLineFields]
            let val = Math.ceil(logLineFields.length/dataPerPage.current)
            handleTotalPages(val)
            let bodyValue = logLineFields.filter( el => el.DefaultValue !== '')
            if(bodyValue.length > 0) {
              handleLogLineDefaultValueExists(true)
              let dfValues = logLineFields.filter( el => el.DefaultValue !== '')
              .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== "").map(v=> (fd.DataDictionaryName.length > 0 ? fd.DataDictionaryName.map( dd => { if(dd["CodedData"] === v) return dd["UserDataString"]}).find(l => l !== undefined) : v)),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length,ordinal:fd.Ordinal}))
             //  logLineFields.filter( el => el.DefaultValue !== '')
             //                 .map( fd => ( { vals:fd.DefaultValue.split('|').filter(sp => sp !== ""),length:fd.DefaultValue.split('|').filter(sp => sp !== "").length}))
              let noOfRows = Math.max(...dfValues.map( el => (el.length)))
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
                  }else {
               handleLogLineDefaultValueExists(false)
               let bodydata = [...logLineFields]
               handleLogLineBody([...bodydata])
               logLineBodysRef.current = [...bodydata]
             }
            paginate();
            
          }
        
    })
    }
    console.log("props.id",props)
 
    }, []);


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
  
   let slicedDataBody = []
   if(isSelected){
   if(previewData  && previewData.fields && previewData.fields.length >0 && previewData.fields.filter(field => field.IsLog === true  && field.IsVisible === true).filter(lf => lf.DefaultValue !== "").length > 0) {
    slicedDataBody = paginatedRows.map( v => (v.slice(indexOfFirstVisit,indexOfLastVisit)))
   } else {
   slicedDataBody = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
   } 
  } else {
    if(preivewDataRef.current  && preivewDataRef.current.fields && preivewDataRef.current.fields.length >0 && preivewDataRef.current.fields.filter(field => field.IsLog === true  && field.IsVisible === true).filter(lf => lf.DefaultValue !== "").length > 0)
      {
        slicedDataBody = paginatedRows.map( v => (v.slice(indexOfFirstVisit,indexOfLastVisit)))
      } else {
       slicedDataBody  = paginatedRows.slice(indexOfFirstVisit,indexOfLastVisit)
      }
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
  const renderHtml = (html) => {
    if (html === undefined || html === "") return;
    return html.replace(/<[^>]*>/g, "");
  };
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
    metaFieldData.push({heading:'Coding Dictionary',value:field.CodingDictionary})
    metaFieldData.push({heading:'View Restrictions',value:field.ViewRestrictions})
    metaFieldData.push({heading:'Entry Restrictions',value:field.EntryRestrictions})
    metaFieldData.push({heading:'Analyte Name',value:field.AnalyteName + ' ' + field.IsClinicalSignificance })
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
  
const getDictionaryNames = (dictionary) => {
    let names = '';
   for (let index = 0; index < dictionary.length; index++) {
     names  += dictionary[index].DataDictionaryName
   }
   return names;
  }
const closeForm = () => {
    //crfData();
    setClosePopup(false);
    setisopen(false);
    //closeFullscreen();
    //setNewWidth(false);
  };

  const back = () => {
    let flagg = 0;
    setFlag(flagg);
  };
  const submit = () => {
    let flagg = 1;
    setFlag(flagg);
  };

  const segment = () => {
    let flagg = 2;
    setFlag(flagg);
  };
    const setFLD = () => {
    handleMetaField("Form Level Dynamic Requirements");
    setFlag(2);
   popUpRef && popUpRef.current && popUpRef.current.scrollIntoView();
  }
    const reset =() => {
    handleMetaField("");
    handleMetaFields([]);
    handleViewMore(false)
    setFlag(0);
    //handleFldVisitTextArea([]);
    handleActiveIndex(0)
    handleIsCustom(false)
    currentPage.current = 1;
   // paginate();
  }
   const formValuesPopUp = (data) => {
    let finalValue = ''
    if(Array.isArray(data)){
      data.map(opt => (
       finalValue += opt["UserDataString"] + '\n')
      
    )
    return finalValue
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
      
      if(field && field.DefaultValue && field.DefaultValue.length>0){
 
       return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }else{
        return (
            <StyledInput style={{ width: "50%", height: "10px" }}></StyledInput>
        )
   
      }
      case "Dynamic SearchList":
      if(field && field.DefaultValue && field.DefaultValue.length>0){
       return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }else{
        return (
             <StyledDropdown
            selection
            fluid
          />
        )
   
      }

      case "DropDownList":
      case "SearchList":
      //debugger
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }else{
          return (
          <StyledDropdown
            selection
            fluid
          />
        );
      }
       
      case "DateTime":
        return (
          <div style={{display:'flex'}}>
          {
            field && field.DataFormat && field.DataFormat.length>0?field.DataFormat:<><DateDiv>DD</DateDiv>
            <DateDiv>MMM</DateDiv>
            <DateDiv>YYYY</DateDiv>
            </>
          }
           
          </div>
        )
      case "Time":
         return (
          <div style={{display:'flex'}}>
            <DateDiv>HH</DateDiv>
            <DateDiv>nn</DateDiv>
            
          </div>
        )
      case "CheckBox":
        return (
          <StyledCheckBox style={{pointerEvents:'none'}}/>
        )
      case "LongText":
      if(field && field.DefaultValue && field.DefaultValue.length>0){
      return (
         <div style={{display:'flex'}}>
           {field.DefaultValue}
          </div>
       )
      }else{
         return (
          <TextArea  style={{pointerEvents:'none',resize:'none'}}/>
        )
      }
       
      case "RadioButton":
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }else{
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
      if(field && field.DefaultValue && field.DefaultValue.length>0 && field.DataDictionaryName && field.DataDictionaryName.length && field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length>0){
        //console.log(field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue).length,field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString)
         return (
         <div style={{display:'flex'}}>
           {field.DataDictionaryName.filter(DDM=>DDM.CodedData===field.DefaultValue)[0].UserDataString}
          </div>
       )
      }else{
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
          <Grid style={{height:isCustom?'200px':!viewMore?'570px':'auto',overflow:isCustom?'':!viewMore?'hidden':''}}>
         
          {metaFields && metaFields.length > 0 && metaFields.map(field =>(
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
             popUpRef && popUpRef.current &&  popUpRef.current.scrollIntoView();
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
    // {
    //   menuItem: 'Comments (' + commentCount  + ')',
    //   render: () => (
    //     <StyledTab.Pane attached={false}>
    //       <Comments crfId={crfId} cartstatus={cartstatus} role={''} from={commentSource} handleCC={handleCC} handleCommentsProp={handleCommentsProp} comments={comments && comments.length >0 ? comments :[]} cartId={cartId} protocolStudyCode={protocolStudyCode} fieldOID={fldOID}></Comments>
    //     </StyledTab.Pane>
    //   ),
    // },
  ];


    return( 
        <ContentWrapper>
            <div style={{margin: '2%'}}>
            <TopBorderedGrid style={{padding: "2% 3%"}}>
              <StyledBackground
                style={{
                  borderBottom: "0.5px #0460A9 solid",
                  padding: "inherit",
                }}
                >
                <Grid>
                  <Grid.Row
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "-webkit-fill-available",
                      color: "#0460A9",
                    }}
                  >
                    <Title>{dftFName} - {formoID}</Title>
                  
                  </Grid.Row>

                <Grid.Column width={16} textAlign="left" style={{paddingLeft:'0'}}>
                    <Breadcrumb style={{display:'flex'}}>
                      <Breadcrumb.Section onClick={reset}>Preview</Breadcrumb.Section>

                      {metaField && metaField !== "" &&
                      <>
                      <Icon name="right angle right"/>
                      <Breadcrumb.Section>{metaField}</Breadcrumb.Section>
                      </>
                      }
                    </Breadcrumb>
                    </Grid.Column>
                 
                </Grid>
              </StyledBackground>
               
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
                            borderRadius:'0'
                          }}
                          
                        >
                   
                          <Grid>
                            {field.IsVisible === true?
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
                                  content={field.HelpText}
                                />
                              )}
                            </Grid.Column>
                            {field.VariableOID !== "" ?
                            <Grid.Column
                              width={7}
                              style={{display:'flex'}}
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
                                  content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                /> : null
                              }
                            </Grid.Column> : null
                            }
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                            {isSelected && field.IsCustom && field.IsCustom === true ?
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
                    logLineFields.length > 0 ? (
                      <Segment
                          style={{
                          border: "1px solid #BCE0FD",
                          width: "100%",
                          borderRadius:'0'
                        }}
                      >
                        <Grid>
                            <Grid.Row>
                              <Grid.Column width={16} textAlign='left' style={{paddingBottom:'10px'}}>
                                  <Heading>Logline Field</Heading>
                              </Grid.Column> 
                            </Grid.Row>
                            <Grid.Row>
                            <Grid.Column width={16}>
                            <div style={{overflowX:'auto'}}>
                              <Table>
                                <Table.Header>
                                  <Table.Row>
                                  <Table.HeaderCell>
                                    <Pagination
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
                                      <Table.HeaderCell style={{cursor:'pointer'}} onClick={()=>setMetaField(field,false)}>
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
                                                position="top center"
                                                content={field.HelpText}
                                              />
                                              )}
                                               <br />
                                              {ReactHtmlParser(field.PreText)}
                                              <br />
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
                                                    position="top center"
                                                    content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                                  /> : null
                                              }
                                               <br />
                                              {isSelected && (
                                          // <Grid.Column  width={2}>
                                          <Notification>
                                               {/* <CommentIcon
                                            style={{ cursor:'pointer' }}
                                            name="comment outline"
                                            onClick={()=>setMetaField(field,true,field.FieldOID)}
                                          />                            */}
                                    <img src = {ic_chat_bubble_outline_24}  width = "35%" onClick={()=>setMetaField(field,true,field.FieldOID)} style={{ marginLeft:'20px',cursor:'pointer' }}/>

                                   <Badge>{comments.filter((co)=>
                                        co.fieldOID==field.FieldOID
                                            ).length}</Badge>
                                       </Notification>
                                          // </Grid.Column>
                                        )}
                                            </Grid.Column>
                                          </Grid.Row>
                                        </Grid>
                                      </Table.HeaderCell>
                                    ))
                                  }
                                  <Table.HeaderCell>
                                    <Pagination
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
                                  </Table.Row>
                                </Table.Header>
                                {logLineDefaultValueExists? <Table.Body>
                                    {paginationLoglineBody && paginationLoglineBody.length > 0 && 
                                      paginationLoglineBody.map((b,index) => {
                                        return (
                                          <Table.Row key={index}>
                                            <Table.Cell />
                                            {b.map( (e,i)=>{
                                                return (
                                                  <Table.Cell>
                                                      {(((e === 'RadioButton (Vertical)') || (e === 'Text') ||
                                                        (e === 'DropDownList') || (e === 'Dynamic SearchList') ||
                                                        (e === 'SearchList') || (e === 'DateTime') ||
                                                        (e === 'CheckBox') || (e === 'LongText') ||
                                                        (e === 'RadioButton')) && e.VariableOID !== "" ) ? formControl(e,[]) : e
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
                                </Table.Body>: <Table.Body>
                                  <Table.Row>
                                  <Table.Cell />
                                    {paginationLoglineBody && paginationLoglineBody.length > 0 && 
                                      paginationLoglineBody.map(b => (
                                        <Table.Cell>
                                          {b.VariableOID === "" ? "":  formControl(b.ControlType,[])}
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
                            borderRadius:'0'
                          }}
                          
                        >
                   
                          <Grid>
                            {field.IsVisible === true?
                            <Grid.Row>
                            <Grid.Column style={{alignSelf:'center',display:'flex',width:field.VariableOID === ""?'100%':'37.5%'}}>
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
                                  content={field.HelpText}
                                />
                              )}
                            </Grid.Column>
                            {field.VariableOID !== "" ?
                            <Grid.Column
                              width={7}
                              style={{display:'flex'}}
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
                                  content={field.DataDictionaryName !== []?formValuesPopUp(field.DataDictionaryName):""}
                                /> : null
                              }
                            </Grid.Column> : null
                            }
                            <Grid.Column width={1} style={{alignSelf:'center'}}>
                            {isSelected && field.IsCustom && field.IsCustom === true ?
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
                          borderRadius:'0'
                        }}
                        
                      >
                        <Grid>
                          <Grid.Row>
                            <Grid.Column width={6} style={{alignSelf:'center'}}>
                              <Heading> View Restrictions</Heading>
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
                                {/*<img onClick={()=>showComments('view_restrictions')} src = {ic_chat_bubble_outline_24}  width = "70%"/> 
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
                      borderRadius:'0'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6} style={{alignSelf:'center'}}>
                          <Heading> Entry Restrictions</Heading>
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
                            {/*<img onClick={()=>showComments('entry_restrictions')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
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
                      borderRadius:'0'
                    }}
                    
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6}>
                          <Heading> Coder Configuration</Heading>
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
                          {/*<img onClick={()=>showComments('coder_configuration')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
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

               {flag === 0 ? 
                (<Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "100%",
                      borderRadius:'0'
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
                         {/* <img onClick={()=>showComments('form_level_dynamic_requirements')} src = {ic_chat_bubble_outline_24}  width = "70%"/>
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
                 
               {flag ===1 ?
             (<StyledTab onTabChange={handleTabChange} isSelected={isSelected} activeIndex={activeIndex}  panes={isSelected ? panes : panes.filter(item => item.menuItem === "Meta Data")}/>):null
             }
             {flag ===2 &&
                (
                <Segment style={{border:'none',width:'100%',boxShadow:'none'}}>
                  <Grid>
                  <Grid.Row columns={16}>
                    <Grid.Column width={16}>
                      <Title>Form Level Dynamic Requirement </Title>
                    </Grid.Column>
                  </Grid.Row>
                  
                  {
                    fldVisitTextArea && fldVisitTextArea.length > 0 ?
                    fldVisitTextArea.map( visit=>(
                      visit.label !== '' ?
                        <Segment style={{width:'100%'}}>
                          <Grid>
                          <Grid.Row  columns={16}>
                            <Grid.Column width={14}>
                              {visit.label}
                            </Grid.Column>
                            <Grid.Column width={2}>
                          
                           
                            </Grid.Column>
                          </Grid.Row>
                          <Grid.Row  columns={16} style={{paddingTop:'14px'}}>
                            <Grid.Column width={16}>
                              <TextAreaEdit disabled={true} placeholder="Enter Information here" value={visit.value} />
                            </Grid.Column>
                          </Grid.Row>
                          </Grid>
                        </Segment>:null
                    ))
                    :null
                  }
                 
                </Grid>
                </Segment>
                )
              }
                 
                  
                  </TopBorderedGrid>
                  </div> 
                  </ContentWrapper>       
                 
                 
    )
}