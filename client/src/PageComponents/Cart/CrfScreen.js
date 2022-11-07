import React, { useState, useEffect, useLayoutEffect,useContext, useRef ,forwardRef, useImperativeHandle} from "react";
import styled from "styled-components";
import BlockUi from 'react-block-ui';
import { AppContext } from '../../Store/AppContext';
import {getCrfCartdata,getAssessmentDetails} from "../../Services/CartServices";
import {retiveCartDetails} from "../../Services/ECSServices";
//import PopUp from "./PopUp";
import PopUp from "../CRF/PopUp"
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
} from "semantic-ui-react";
import Post from "../../Store/CRFRecommendation.json";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  SRHeadingThree,
} from "../../Components/Headings/headings";

import StyledIcon from "../../Components/Icons/StyledIcon";
import { SubHeadings } from "../../Components/Typography/Typography";
import { TopBorderedGrid } from "../../Components/Grids/Grids";
import PostDescription from "../../Store/demographics.json";
import SRData from "../../Store/studyRecommendationData";
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm';
import StudyRecommPaginate from '../StudyRecommendationPage/StudyRecommPaginate'
import MapAssessmentModal from './MapAssessmentModal'
import {deleteCRFSelectedScreens} from "../../Services/CRFServices"
import { uniqBy } from 'lodash'
import { authContext } from '../../adalConfig';
import {graphapi} from '../../Services/graphapiService';
import { updateCRFRecommendations} from "../../Services/CRFServices";
import {fetchCartLabel,getStudyDetails} from "../../Services/StudyDashBoardServices";
import Roles from '../../Utils/Roles.json';
import Loader from '../../Utils/Loader';
import DeleteFailureModal from "../CRF/DeleteFailureModal";
import messages from '../../Utils/messages.json';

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

const SRDescription = styled.div`
text-align: left;
font-size:0.75rem;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: #000000;
opacity: 1;
`;
const showdiv = styled.div`

  margin-bottom:-4em;
  padding-left:40em
`;
const StyledPagination = styled(Pagination)`
  &&&& {
    margin-top: 0%;
    border: 0px;
    float: right;
    border-radius: 0;
  }
  &.ui.pagination.menu .item {
    border: 1px solid #d2eafd;
    margin: 5px;
    border-radius: 0;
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

  &:hover {
    background: #0460a9;
    color: white;
  }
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
//     border: 1px solid #0460a9;
//     color: #0460a9;
//     border-radius: 5px;
//     min-width:10em; 
//     min-height:1em; 
//     padding-left:3em;
//    // padding:2px
//   }
//   &.ui.fluid.selection.dropdown {
//     border: 1px solid #0460a9;
//     min-height: 0;
//     height: 28px;
//     line-height: 1px;
//   }
//   &.ui.fluid.dropdown > .dropdown.icon {
//     top: 4px;
//   }
//   &.ui.selection.active.dropdown .menu {
//     border: 1px solid #0460a9;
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
             min-width: 160px;
             margin-right:5px;
             height: 28px;
             line-height: 1px;
             width:auto;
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

// const StyledSearch = styled.div`
//   & {
//     margin-right: 0px;
//    // padding-left:3em;
//   }
//   .input{
//    padding-left:2em;
//   }
//   .ui.search .prompt {
//     border: 1px solid #0460a9;
//     height: 25px;
//   }
//   i.icon {
//     color: #0460a9;
//     opacity: 0;
//   }
//   .ui.search .prompt {
//     width: 160px;
//   }
// `;
const StyledSearch = styled.div`
    &{
        margin-right: 0px;
    }
    .ui.search .prompt {
        border: 1px solid #acacac;
        height: 28px;
    }
    i.icon{
        color: #acacac;
        opacity: 0;
    }
    .ui.search .prompt {
        width: 160px;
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

const SDiv = styled.div`
  color: #0460a9;
`;

const AngleWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StyledDiv = styled.div`
  margin: -5% 2% 3% 0%;
  width: 100%;
`;
const StyledSegment = styled(Segment)`
&&&{border-radius : 0px;
 background: ${props=>props.isOpen?"#BCE0FD":props.duplicate?'rgb(252, 249, 242)':props.cart_source=="custom"?'#c6c6c6':''} ;

  border-left: ${props=>props.isOpen?"3px solid #0460A9":props.duplicate?'1px solid #F5A623':props.cart_source=="custom"?'2px solid #9d9d9d':''};

  border-right: ${props=>props.isOpen?"0px solid #0460A9":props.duplicate?'1px solid #F5A623':props.cart_source=="custom"?'':''};
   border-top: ${props=>props.isOpen?"0px solid #0460A9":props.duplicate?'1px solid #F5A623':props.cart_source=="custom"?'':''};
    border-bottom: ${props=>props.isOpen?"0px solid #0460A9":props.duplicate?'1px solid #F5A623':props.cart_source=="custom"?'':''};
 
  box-shadow : none;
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
  &:hover {
   background: #BCE0FD;
   border-left:3px solid #0460A9;
   
   }}
   `;
const DuplicateMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : #F5A623;
`;
const MapAssessment = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : #0460A9;
`;

const  CrfScreen = forwardRef((props,ref) =>{
  const {appState,appDispatch} = useContext(AppContext);
  console.log("crfprops",props);
  
  const [closePopup, setClosePopup] = useState(false);
  const [flag, setFlag] = useState(0);
  const [newWidth, setNewWidth] = useState(false);
  const [crfcartItem,setcrfcartItem] = useState([])
 // console.log('crfcartItem',crfcartItem)
  const childRef = useRef();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(10);
  const [ecscartitems,setEcsCartItems]=useState([])
  const [crffilter,setCF]=useState([])
  const displayfilter=useRef(null)
  const [displayfilter1, setdf1]=useState([])
  const [contcartitems,setconstcartitems]=useState([])
  const [protocolversion,setPCV]=useState('')
  const [isOpenmodal,setisOpenmodal]=useState(false)
  const [ShowLoader,setShowLoader] =  useState(true);
  const [selectedmapitem,setselectedmapitem]=useState('')
  const [ShowMsg , setShowMsg]=useState(true)
  const [filtervalue,setfiltervalue]=useState({"dropdownvalue":"","searchvalue":"","labelvalue":""})
  const [SearchValue,setSearchValue]=useState('')
  const [dropdownvalue,setdropdownvalue]=useState({})
  const [showsuccess,setshowsuccess]=useState(false)
  const [currentCRFCartPageNum,setCurrentCRFCartPageNum] = useState(1)
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  let  currentPosts = crfcartItem.slice(indexOfFirstPost, indexOfLastPost);
  console.log("currentPosts",currentPosts)
  console.log("selectedFilter",props.selectedFilter.value)
  if(props.selectedFilter && props.selectedFilter.value && props.selectedFilter.value.length ){
 let cartlablefilter=crfcartItem.filter(sf=>sf.cart_label_id===props.selectedFilter.value)
  console.log("cartlablefilter",cartlablefilter)
  //setcrfcartItem([...cartlablefilter])
  }
 
  const paginate = pageNumber => 
    {
        handleclosepopup()
        setCurrentPage(pageNumber);
        var elmnt = document.getElementById("crfCart");
        elmnt.scrollIntoView();
    }
const crfCartPaginate = (e,pageInfo) => {
  let activePg;
  if (pageInfo) {
    activePg = pageInfo.activePage;
    if (activePg !== currentCRFCartPageNum) {
      setCurrentCRFCartPageNum(activePg);
      const crfCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":activePg,
        "filters": {
          "cart_type": ["CRF"]
        }
      };
      if (filtervalue.searchvalue !== "") {
        crfCartPayloadData.search = filtervalue.searchvalue;
      }
      if (filtervalue.dropdownvalue !== "") {
        crfCartPayloadData.filters.assessment_id = filtervalue.dropdownvalue;
      }
      if (filtervalue.labelvalue !== "") {
        crfCartPayloadData.filters.cart_label_id = filtervalue.labelvalue;
      }
      retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
        if (
          cartCRFResponse &&
          cartCRFResponse.data &&
          cartCRFResponse.data.results
        ) {
          let crfCartItems = cartCRFResponse.data.results.cart_items;
          appDispatch({ type: "CART_CRF", payload: crfCartItems });
          setcrfcartItem(crfCartItems);
        }
      });
    }
  }
};
const cfedit=(customevalues,cartid) =>{
      let ssdetails=crfcartItem
      let  edititemidindex=crfcartItem.findIndex( crf => crf.id === cartid)
      let edititem = crfcartItem && crfcartItem.length >0 && crfcartItem.find( crf => crf.id === cartid)
      edititem["DraftFormName"] = customevalues["DraftFormName"].trim()
      edititem["OID"] = customevalues["OID"].trim()
      edititem.form_preview_data["EntryRestrictions"] = customevalues["Entry Restrictions"]
      edititem.form_preview_data["ViewRestrictions"] = customevalues["View Restrictions"]
      ssdetails["edititemidindex"] = edititem
      setcrfcartItem([...ssdetails])      
}

const crfdraftformnameedit=(selectedrecommendation,cartid)=>{
      let ssdetails=crfcartItem
      let  edititemidindex=crfcartItem.findIndex( crf => crf.id === cartid)
      let edititem = crfcartItem && crfcartItem.length >0 && crfcartItem.find( crf => crf.id === cartid)
      edititem["DraftFormName"] = selectedrecommendation["DraftFormName"].trim()
      ssdetails[edititemidindex] = edititem
      setcrfcartItem([...ssdetails])
}

  let displayfiltername=crffilter && crffilter.length >0 && crffilter.map((item,i)=>({key:item["id"],text:item["name"],value:item["id"],type:'specific'}))
  displayfiltername=displayfiltername && displayfiltername.length>0 && [{key:'',text:'',value:'',type:'specific'},...displayfiltername]
  console.log("crf filter", displayfiltername);
  useEffect(() => {
   // console.log("appstatecrf",appState.cart_crf)
     props.setcartHeader()
      let crfmap=appState && appState.crf && appState.crf.filter((crf)=>{
              if(crf.assessment_type=="CRF"){return crf}
        }).sort((a,b)=>{
          return a.ordinal-b.ordinal
        })
        setCF([...crfmap])
      let count=0
       let findduplicateoidarray=findDuplicateOid(appState.cart_crf).map((m)=>{
          return {
            ...m,
            "indexvalue":count++,
            "combination":m.OID+m.DraftFormName,
            "isOpen":false
          }
        }) 
        setconstcartitems([...findduplicateoidarray]) 
    setcrfcartItem([...findduplicateoidarray])
    if(props.selectedFilter.value){
    let constvalues=[...findduplicateoidarray]
   // console.log("constvalues",constvalues)
     // valuesobject={...filtervalue,"labelvalue":props.selectedFilter.value}
      setfiltervalue({...filtervalue,"labelvalue":props.selectedFilter.value})
    let filterarraylabels=constvalues.filter(fd=>fd.cart_label_id===props.selectedFilter.value)
    setcrfcartItem([...filterarraylabels])
    
    }

    //  let  manageDuplicateOidArray
    //  let defaultcrfcartitem
    //  getCrfCartdata(props.cartdata).then((response)=>{
    //     if(response.data.status=="SUCCESS"){
    //      // if(appState.cart_label_id.length==0){
    // fetchCartLabel(props.cartdata).then((res)=>{
    //     if(response.data.result.cart_items.length==undefined){       
    //    setcrfcartItem([response.data.result.cart_items])
    //    appDispatch({type:'CART_CRF',payload:response.data.result.cart_items})
    //     }else{
    //       let mappeddetails=mappstatus(response,res.data.cart_count_details) 
    //       console.log("mappeddetails",mappeddetails.length) 
    //       if(mappeddetails.length){
    //        let onlyCrfCartItem=mappeddetails.filter((cis)=>{
    //          return cis.cart_type=="CRF"
    //       })
    //       let onlyEcsCartItem = mappeddetails.filter((cis)=>{
    //         return cis.cart_type=="ECS"
    //       })
          
    //       props.ecscart(onlyEcsCartItem)
    //       setEcsCartItems(...onlyEcsCartItem);

    //       appDispatch({type:'CART_CRF',payload:onlyCrfCartItem})
    //       props.crfItemslength(onlyCrfCartItem.length)
    //         let count=0 
    //      manageDuplicateOidArray=findDuplicateOid(onlyCrfCartItem).map((m)=>{
    //       return {
    //         ...m,
    //         "indexvalue":count++,
    //         "combination":m.OID+m.DraftFormName,
    //         "isOpen":false
    //       }
    //     })
    //     appDispatch({type:'CART_CRF',payload:onlyCrfCartItem})
    //               getStudyDetails(props.cartdata).then((res)=>{      
    //     if(res.data.status=="SUCCESS"){
    //         appDispatch({type:'LOAD_CRF',payload:res.data.result})
    //         appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details})
    //     setPCV(res.data.result.study_details.protocol_version)
    //     let crfmap=res.data.result.assessment_details.filter((crf)=>{
    //           if(crf.assessment_type=="CRF"){return crf}
    //     }).sort((a,b)=>{
    //       return a.ordinal-b.ordinal
    //     })
    //     let assessmetdetails=res.data.result.assessment_details.sort((a,b)=>{
    //       return a.ordinal-b.ordinal
    //     })
    //      // debugger
    //     let  crf=crfmap.map((m)=>{
    //       return {
    //         key: m.id,
    //         text: m.name,
    //         value: m.name,
    //       }
    //     })
    //    // setCF([...crfmap])
       
    //      orderByOdinal(assessmetdetails,manageDuplicateOidArray)
    //     //console.log(crfmap,"crfmap")
    //    // setCrfFilters([...crfarray])
    //   }

    //   })
    //       }
         
          
          
        
    //    // console.log("manageDuplicateOidArray",manageDuplicateOidArray)
    //   //   setconstcartitems([...manageDuplicateOidArray]) 
    //   // setcrfcartItem([...manageDuplicateOidArray])
      

    //     }
    //         let cartlabelid=res.data.cart_count_details.filter((cd)=>{
    //      return cd.label_status=="Shopping"
    //    })
    //    appDispatch({type:'CART_LABEL',payload:res.data.cart_count_details})
    //  if(cartlabelid.length){
        
    //     appDispatch({type:'LABEL_ID',payload:cartlabelid[0].label_id})
    //     appDispatch({type:'LABEL_NAME',payload:cartlabelid[0].label_name})
    //  }else{
    //     appDispatch({type:'LABEL_ID',payload:''}) 
    //     appDispatch({type:'LABEL_NAME',payload:''})
    //  }  
    //       })
    //      // }
      
    //   //   console.log("resposne for Ss ",response.data.result.cart_items)
    //   //   if(response.data.result.cart_items.length==undefined){       
    //   //  setcrfcartItem([response.data.result.cart_items])
    //   //  appDispatch({type:'CART_CRF',payload:response.data.result.cart_items})
    //   //   }else{  
    //   //     let onlyCrfCartItem=response.data.result.cart_items.filter((cis)=>{
    //   //        return cis.cart_type=="CRF"
    //   //     })
    //   //     appDispatch({type:'CART_CRF',payload:onlyCrfCartItem})
    //   //     let onlyEcsCartItem=response.data.result.cart_items.filter((cis)=>{
    //   //       return cis.cart_type=="ECS"
    //   //     })
    //   //     console.log("onlyCrfCartItem",onlyCrfCartItem)
    //   //     props.crfItemslength(onlyCrfCartItem.length)
    //   //     props.ecscart(onlyEcsCartItem)
    //   //     setEcsCartItems(...onlyEcsCartItem)
    //   //     let count=0 
    //   //    manageDuplicateOidArray=findDuplicateOid(onlyCrfCartItem).map((m)=>{
    //   //     return {
    //   //       ...m,
    //   //       "indexvalue":count++,
    //   //       "combination":m.OID+m.DraftFormName,
    //   //       "isOpen":false
    //   //     }
    //   //   })
    //   //   console.log("manageDuplicateOidArray",manageDuplicateOidArray)
    //   // //   setconstcartitems([...manageDuplicateOidArray]) 
    //   // // setcrfcartItem([...manageDuplicateOidArray])
    //   // appDispatch({type:'CART_CRF',payload:onlyCrfCartItem})
    //   //   }
    //     }
    //   // getStudyDetails(props.cartdata).then((res)=>{
    //   //   // if(res.data.status=="SUCCESS"){
    //   //   //     console.log("res.data",res.data)
    //   //   //            appDispatch({type:'LOAD_CRF',payload:res.data.result})
    //   //   //     appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details})
    //   //   //     setPCV(res.data.result.study_details.protocol_version)
           
    //   //   //         let crfmap=res.data.result.assessment_details.filter((crf)=>{
    //   //   //       if(crf.assessment_type="CRF"){return crf}
    //   //   // }).sort((a,b)=>{
    //   //   //   return b.ordinal-a.ordinal
    //   //   // })
    //   //   // }
       
    //   //   if(res.data.status=="SUCCESS"){
            
    //   //       appDispatch({type:'LOAD_CRF',payload:res.data.result})
    //   //       appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details})
    //   //   setPCV(res.data.result.study_details.protocol_version)
    //   //   let crfmap=res.data.result.assessment_details.filter((crf)=>{
    //   //         if(crf.assessment_type=="CRF"){return crf}
    //   //   }).sort((a,b)=>{
    //   //     return b.ordinal-a.ordinal
    //   //   })
    //   //    // debugger
    //   //   let  crf=crfmap.map((m)=>{
    //   //     return {
    //   //       key: m.id,
    //   //       text: m.name,
    //   //       value: m.name,
    //   //     }
    //   //   })
    //   //   setCF([...crfmap])
    //   //    orderByOdinal(crfmap,manageDuplicateOidArray)
    //   //   //console.log(crfmap,"crfmap")
    //   //  // setCrfFilters([...crfarray])
    //   // }

    //   // })
    //  })
    let url = document.location.href;
    let studyCode = url.split("/")[5];
    if(appState && appState.cart_crf
    && appState.cart_crf_count  && 
    appState.studyCode === studyCode && appState.currentCRF === 0) {

         setShowLoader(false);
    appDispatch({type:'currentCRF',payload:1});
    }
  },[appState.cart_crf,appState.currentCRF])


    const mappstatus=(cartitems,cartlabels)=>{
   console.log("abc",cartitems.data.result,cartlabels)
   let cartitemsarray=cartitems.data.result.cart_items
   let mapvalues=cartitemsarray.map((ci)=>{
     let statusvalue=cartlabels.filter(cl=>cl.label_id===ci.cart_label_id)
     
     if(statusvalue && statusvalue.length){
       ci["status"]= statusvalue[0].label_status
     }
     return ci
   })
   console.log("mapvalues",mapvalues)
   if(props.role==Roles.RoleOptions[0].value || props.role==Roles.RoleOptions[1].value){
    return mapvalues
   }else{
     let reviewals=mapvalues.filter(mv=>mv.status!="Shopping")
   return reviewals
   }
  
  }
  const handleclosepopup=()=>{
     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
  }
  const orderByOdinal=(data,manageDuplicateOidArray)=>{
    let defaulvaluest=manageDuplicateOidArray.filter((d)=>{
      if(d.assessment_id.length===0){
        return {
        ...d,
       // "duplicate":false
      }
      }
    }).map((dv)=>{
      if(dv.assessment_id.length>0){
        let namearray=data.filter(d=>d.id===dv.assessment_id)
        if(namearray.length>0){
            return {...dv,name:namearray[0].name}
        }else{
           return {...dv}
        }   
      }else{
        return {...dv}
      }

    })
    let manualandcustome=manageDuplicateOidArray.filter((d)=>{
      if(d.assessment_id.length>0){
        return d
      }
    })
    let orderbyvalues=[]
    let orderby=manualandcustome.map((order)=>{
      for(let i=0;i<=data.length-1;i++){      
        if(data[i].id==order.assessment_id){
          orderbyvalues.push( {
            ...order,
            ordinal:data[i].ordinal,
            name:data[i].name
          })
          return {
            ...order,
            ordinal:data[i].ordinal,
            name:data[i].name
          }
         
        }
      }
    }).sort((a,b)=>{
          return b.ordinal-a.ordinal
        })
        orderbyvalues.sort((a,b)=>{
          return a.ordinal-b.ordinal 
        })
    let crfcartitemmapping=[...defaulvaluest,...orderbyvalues]

    return crfcartitemmapping
  }
 function findDuplicateOid(CrfCartItems){
   let finalresultarray=CrfCartItems
   let oids=uniqBy(CrfCartItems,"OID").map((cci)=>{
      return cci.OID
   }).filter(OID=>OID.length>0)
  // console.log("oids",oids.filter(OID=>OID.length>0))
    let final=oids.filter((oid)=>{
        let duplicateelement=CrfCartItems.filter((cci)=>{
             return cci.OID.trim().toLowerCase()==oid.trim().toLowerCase()
        })
        if(duplicateelement.length>=2){
          finalresultarray=finalresultarray.map((fsa)=>{
            if(fsa.OID.toLowerCase()==duplicateelement[0].OID.toLowerCase()){
               return {...fsa,"duplicate":true}
            }else{
              return fsa
            }
          })
        }else{
            finalresultarray=finalresultarray.map((fsa)=>{
            if(fsa.OID.toLowerCase()==duplicateelement[0].OID.toLowerCase()){
               return {...fsa,"duplicate":false}
            }else{
              return fsa
            }
          })
        }
    })
    console.log("finalresultarray",finalresultarray)
    return finalresultarray
  }
   useImperativeHandle(ref, () => ({
handleFilter


  }));
  const handleCRFFilter = (e,result) => {
    setShowLoader(true);
     handleclosepopup()
    setCurrentPage(1)
    setCurrentCRFCartPageNum(1)
    console.log("result",result.value,"",result.placeholder)
    let valuesobject={...filtervalue}
    if(result.placeholder=="All"){
      valuesobject={...filtervalue,"dropdownvalue":result.value}
      setfiltervalue({...filtervalue,"dropdownvalue":result.value})
    }
         const crfCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["CRF"]
        }
        }
        if(valuesobject.dropdownvalue !== "") {
          crfCartPayloadData.filters.assessment_id = valuesobject.dropdownvalue;
        }
        if(filtervalue.searchvalue !== "") {
          crfCartPayloadData.search = filtervalue.searchvalue;
        }
         if(filtervalue.labelvalue !== "") {
          crfCartPayloadData.filters.cart_label_id = filtervalue.labelvalue;
        }
        retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
          if(cartCRFResponse.data.status.toLowerCase() === "success") {
          let crfCartItems = cartCRFResponse.data.results.cart_items;
          appDispatch({type:'CART_CRF',payload:crfCartItems});
          appDispatch({type:'CART_CRF_PAGES_COUNT',payload:cartCRFResponse.data.total_results})
          setcrfcartItem(crfCartItems);
            setShowLoader(false);
          } else {
            appDispatch({type:'CART_CRF',payload:[]});
             appDispatch({type:'CART_CRF_PAGES_COUNT',payload:0})
          setcrfcartItem([]);
            setShowLoader(false);
          }
        })
  }
  const handleCRFSearch = (e, result) => {
    setShowLoader(true);
    handleclosepopup();
    setCurrentPage(1);
    setCurrentCRFCartPageNum(1);
    console.log("result", result.value, "", result.placeholder);
    let valuesobject = { ...filtervalue };
    if (result.placeholder == "Search") {
      setSearchValue(result.value);
      if (result.value.length >= 2) {
        valuesobject = { ...filtervalue, searchvalue: result.value };
        setfiltervalue({ ...filtervalue, searchvalue: result.value });
      } else {
        valuesobject = { ...filtervalue, searchvalue: "" };
        setfiltervalue({ ...filtervalue, searchvalue: "" });
      }
    }
    const crfCartPayloadData = {
      study_code: appState.studyCode,
      doc_types: ["cart_items"],
      pageNo: 1,
      filters: {
        cart_type: "CRF"
      }
    };
    if (valuesobject.searchvalue !== "") {
      crfCartPayloadData.search = valuesobject.searchvalue;
    }
    if (filtervalue.dropdownvalue !== "") {
      crfCartPayloadData.filters.assessment_id = filtervalue.dropdownvalue;
    }
    if (filtervalue.labelvalue !== "") {
      crfCartPayloadData.filters.cart_label_id = filtervalue.labelvalue;
    }
    retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
      if (cartCRFResponse.data.status.toLowerCase() === "success") {
        let crfCartItems = cartCRFResponse.data.results.cart_items;
        appDispatch({ type: "CART_CRF", payload: crfCartItems });
        appDispatch({
          type: "CART_CRF_PAGES_COUNT",
          payload: cartCRFResponse.data.total_results
        });
        setcrfcartItem(crfCartItems);
        setShowLoader(false);
      } else {
        appDispatch({ type: "CART_CRF", payload: [] });
        appDispatch({ type: "CART_CRF_PAGES_COUNT", payload: 0 });
        setcrfcartItem([]);
        setShowLoader(false);
      }
    });
  };
  
  // Adding Debouncer to limit the API for each key stroke -- Start
  const debounce = function(fn, d){
    let timer;
    return function () {
      let context = this,
      args = arguments;
      clearTimeout(timer);
      timer = setTimeout(() => {
        handleCRFSearch.apply(context, arguments)
      }, d);
    }
  }

  const debounceFunction = debounce(handleCRFSearch, 1500)
  //  Adding Debouncer to limit the API for each key stroke -- End

  const handleCRFLabel = (result) => {
     handleclosepopup()
    setCurrentPage(1)
    setCurrentCRFCartPageNum(1)
    let valuesobject={...filtervalue}
         const crfCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": "CRF"
        }
        }
        if(result.value !== "") {
          crfCartPayloadData.filters.cart_label_id = result.value;
        }
        if(valuesobject.searchvalue !== "") {
          crfCartPayloadData.search = valuesobject.searchvalue;
        }
        if(filtervalue.dropdownvalue !== "") {
          crfCartPayloadData.filters.assessment_id = filtervalue.dropdownvalue;
        }
        retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
          if(cartCRFResponse.data.status.toLowerCase() === "success") {
          let crfCartItems = cartCRFResponse.data.results.cart_items;
          appDispatch({type:'CART_CRF',payload:crfCartItems});
          appDispatch({type:'CART_CRF_PAGES_COUNT',payload:cartCRFResponse.data.total_results})
          setcrfcartItem(crfCartItems);
          setShowLoader(false);
          } else {
            appDispatch({type:'CART_CRF',payload:[]});
             appDispatch({type:'CART_CRF_PAGES_COUNT',payload:0})
          setcrfcartItem([]);
          setShowLoader(false);
          }
        })
  }
  const handleFilter=(e,result)=>{
   
    handleclosepopup()
    setCurrentPage(1)
    console.log("result",result.value,"",result.placeholder)
    let valuesobject={...filtervalue}
    if(result.placeholder=="All"){
      valuesobject={...filtervalue,"dropdownvalue":result.value}
      setfiltervalue({...filtervalue,"dropdownvalue":result.value})
    }
    if(result.placeholder=="Search"){
      setSearchValue(result.value)
          if(result.value.length>=2){
           valuesobject={...filtervalue,"searchvalue":result.value}
      setfiltervalue({...filtervalue,"searchvalue":result.value})
            }else{
           valuesobject={...filtervalue,"searchvalue":''}
      setfiltervalue({...filtervalue,"searchvalue":''})
            }
       
    }
    if(result.placeholder=="label"){
      setShowLoader(true);
      valuesobject={...filtervalue,"labelvalue":result.value}
      setfiltervalue({...filtervalue,"labelvalue":result.value})
     handleCRFLabel(result);
    }
    console.log("values",valuesobject)
    console.log("contcartitems",contcartitems)
    /**
     * filter combinations
     */
    // if(!valuesobject.dropdownvalue && !valuesobject.searchvalue && valuesobject.labelvalue){
    //   let filterarray=contcartitems.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
    // }
    // if(valuesobject.dropdownvalue && !valuesobject.searchvalue){
    //   console.log("contcartitems",contcartitems)
    //   if(valuesobject.labelvalue){
    //    let filterarraylabels=contcartitems.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
    //      let filterarray=filterarraylabels.filter((item)=>{
    //        if(item.assessment_id===valuesobject.dropdownvalue){
    //          return item
    //        }
    //      })
    //      setcrfcartItem([...filterarray])
    //      console.log("filterarray",filterarray)
    //   }else{
    //      let filterarray=contcartitems.filter((item)=>{
    //        if(item.assessment_id===valuesobject.dropdownvalue){
    //          return item
    //        }
    //      })
    //      setcrfcartItem([...filterarray])
    //      console.log("filterarray",filterarray)
    //   }
      
    // }
    // if(!valuesobject.dropdownvalue && valuesobject.searchvalue){
    //   if(valuesobject.labelvalue){
    //     let filterarraylabels=contcartitems.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
    //     let serachfiltervalue=filterarraylabels.filter((item)=>{
    //        return item.combination.toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
    //     })
    //          setcrfcartItem([...serachfiltervalue])
    //   }else{
    //     let serachfiltervalue=contcartitems.filter((item)=>{
    //        return item.combination.toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
    //     })
    //          //console.log("Filtered data",filtered)
    //          setcrfcartItem([...serachfiltervalue])
    //   }
       
    // }
    // if(valuesobject.dropdownvalue && valuesobject.searchvalue){
    //       if(valuesobject.labelvalue){
    //       let filterarraylabels=contcartitems.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
    //       let filterarray=filterarraylabels.filter((item)=>{
    //        if(item.assessment_id===valuesobject.dropdownvalue){
    //           return item.combination.toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
    //        }
    //      })
    //      setcrfcartItem([...filterarray])
    //     }else{
    //      let filterarray=contcartitems.filter((item)=>{
    //        if(item.assessment_id===valuesobject.dropdownvalue){
    //           return item.combination.toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
    //        }
    //      })
    //      setcrfcartItem([...filterarray])
    //     }

    // }
    // if(!valuesobject.dropdownvalue && !valuesobject.searchvalue){
    //     if(valuesobject.labelvalue){
    //      let filterarray=contcartitems.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
    //      setcrfcartItem([...filterarray])
    //   }else{
    //       setcrfcartItem([...contcartitems])
    //       setCurrentPage(1);
    //   }
        
    // }
  }

  const handleRemove = (value, index) => {
   deleteCRFSelectedScreens(appState.studyCode,value.id).then((res)=>{
  if(res.data.status === "SUCCESS"){
   if(value.assessment_id.length>0){

     const { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==value.assessment_id)
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === value.assessment_id)
      cartData["crf_cart_count"] =cartData.crf_cart_count-1
      cartData["cmt_count"] = cartData["cmt_count"]-(appState&&appState.cart_crf&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===value.id)[0]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===value.id)[0]["cumulative_comment_count"]!='undefined'&& typeof appState.cart_crf.filter(crfitem=>crfitem.id===value.id)[0]["global_comment_count"]!='undefined'&& appState.cart_crf.filter(crfitem=>crfitem.id===value.id)[0]["cumulative_comment_count"]+appState.cart_crf.filter(crfitem=>crfitem.id===value.id)[0]["global_comment_count"])
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
      console.log("data",crf)
    appDispatch({type:'CRF_EDIT',payload:crf})
  }
     
     let cartitems=crfcartItem.filter((s)=>{
       return  value.indexvalue !== s.indexvalue
     })
     let constcart=contcartitems.filter((s)=>{
       return  value.indexvalue !== s.indexvalue
     })
    //    let x=crfcartItem.filter((item,id) => {
    //    return value.assessment_id !== item.assessment_id});
    if(currentPage!==1){
   index=index+(currentPage-1)*10
    }
  
        let CCArray = crfcartItem.filter((item,id) => id !== index);
        let constmanageDuplicateOidArray=findDuplicateOid(constcart)
         props.mapcrfitems(constmanageDuplicateOidArray)
        setconstcartitems([...constmanageDuplicateOidArray])
        props.crfItemslength(constmanageDuplicateOidArray.length)
        let manageDuplicateOidArray=findDuplicateOid(cartitems)  
        setcrfcartItem([...manageDuplicateOidArray])
        if(manageDuplicateOidArray && manageDuplicateOidArray.length >=10 && index=== manageDuplicateOidArray.length &&manageDuplicateOidArray.length % 10 ===0){
         setCurrentPage(currentPage-1)
        }
      //setcrfcartItem([...CCArray])
      appDispatch({type:'CART_CRF',payload:CCArray})
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.formOIDRemoveCart.replace('FormOID',value['OID']), type : "success", class: 'successType', time: new Date()}})

  } else{
     console.log("failure")
    appDispatch({type:"SHOWCRFDELETEMODAL",payload:{status:true,message:res.data.message}})
  }
  
  
   })
  }
  const colortoggle=(form_preview,indexvalue)=>{
     console.log("form_preview",form_preview,indexvalue)
     let ci=crfcartItem.map((cci)=>{
       if(cci.indexvalue==indexvalue){
         cci.isOpen=false
       }
       return cci
     })
     setcrfcartItem([...ci])
  }
  const openPopUp = () => {
    setNewWidth(true);
  };

  const closeForm = () => {
    setClosePopup(!closePopup);
    setNewWidth(false);
  };
  const crfData = (cartId) => {
    console.log("cartId",cartId)
     let ss=currentPosts.map((cp)=>{
      if(cp.id===cartId){
      cp["isOpen"] = false;
      }
      return cp
    })
    currentPosts=ss
    setNewWidth(false);
    console.log("new ", newWidth);
    props.setcartHeader()
    let flagNew = 0;
    setFlag(flagNew);
  };
  const crfData1 = (cartId) => {
    setIsOpen(cartId)
    setNewWidth(true);
    props.setcartHeader1()
    let flagNew = 1;
    setFlag(flagNew);
  };
  const setIsOpen =(cartId) => {
    // console.log("cartId",cartId)
    // let ss=currentPosts.map((cp)=>{
    //   if(cp.id===cartId){
    //   cp["isOpen"] = true;
    //   }
    //   else{
    //   cp["isOpen"] = false;
    //   }
    //   return cp
    // })
    // currentPosts=ss
  if(!childRef.current.isSelected) {
   
  } else {
    let ss = currentPosts;
    //console.log("ss",ss,childRef.current)
    ss[childRef.current.index]["isOpen"] = true;
   // setcrfcartItem([...ss])
   currentPosts=ss
  
  }
}
  
const handlefld=(fld,cartId)=>{
//console.log(fld)
   //const { cart_crf } = appState;
  // debugger
    let crfcartItems=crfcartItem
    let cartIndex = crfcartItems && crfcartItems.length >0 && crfcartItems.findIndex( crf => crf.id === cartId)
    let cartData = crfcartItems && crfcartItems.length >0 && crfcartItems.find( crf => crf.id === cartId)
    cartData["form_dynamics"] =[...fld.form_dynamics]
    if(cartIndex !== -1) {
        crfcartItems[cartIndex] = cartData
    }
    //console.log("crfcartItems",crfcartItems)
    setcrfcartItem([...crfcartItems])
}

const handlecustomefieldpreview=(preview,cartId)=>{
    let crfcartItems=crfcartItem
    let cartIndex = crfcartItems && crfcartItems.length >0 && crfcartItems.findIndex( crf => crf.id === cartId)
    let cartData = crfcartItems && crfcartItems.length >0 && crfcartItems.find( crf => crf.id === cartId)
    cartData["form_preview_data"] =preview
    if(cartIndex !== -1) {
        crfcartItems[cartIndex] = cartData
    }
    setcrfcartItem([...crfcartItems])
}

  
  const crfvistsmapping=(assessmentid)=>{
      let visitNames = appState.assessmentSchedule.filter(assessment => assessment.assessment_id === assessmentid && assessment.is_checked === true)
      .map(visit=>
        { 
          let existingVisit = appState.visits.find(v => v.id === visit.visit_id);
          if(existingVisit) return {name:existingVisit.folderName,id:existingVisit.id}
        })
        //console.log("visitNames",visitNames)
        return visitNames
  }
const clickmap=(value,assessmentid)=>{
  let displayvalue=displayfiltername.filter((dfn)=>assessmentid===dfn.value)
  console.log("shiva",displayfiltername,assessmentid,displayvalue)
  if(displayvalue.length){
    setdropdownvalue(displayvalue[0])
  }else{
     setdropdownvalue({key: "", text: "", value: "", type: "specific"})
    
  }
  
  setselectedmapitem(value)
  setisOpenmodal(true)
}
  const assignassessment=(slectedassessment,ids,namevalue)=>{
// console.log("slectedassessment",slectedassessment,ids,namevalue)
// console.log("crfcartItem assignassessment",crfcartItem)
let updatevalue
  let mappdetails=crfcartItem.map((cci)=>{
       if(cci.id==selectedmapitem){
         let uv=cci
         updatevalue={...uv,assessment_id:namevalue[0].value}
         cci.assessment_id=namevalue[0].value
         cci.name=namevalue[0].text
         
       }
      return cci
     })
   let constmappdetails=contcartitems.map((cci)=>{
       if(cci.id==selectedmapitem){
         let uv=cci
         updatevalue={...uv,assessment_id:namevalue[0].value}
         cci.assessment_id=namevalue[0].value
         cci.name=namevalue[0].text
         
       }
      return cci
     })
      let assessmetdetails=appState.crf.sort((a,b)=>{
            return a.ordinal-b.ordinal
          })
  //   mappdetails=orderByOdinal(assessmetdetails,mappdetails)
  //   constmappdetails=orderByOdinal(assessmetdetails,constmappdetails)
     let selectedcrf={
           ...updatevalue,
           "doc_types": "cart_items",
     }
    updateCRFRecommendations(selectedcrf).then((res)=>{
     
      if(res.data.status==="SUCCESS"){
         
         constmappdetails.map(cp => {
           if(cp.id === res.data.etag[0]['id']) {
             cp['_etag'] = res.data.etag[0]['_etag'];
           }
         })
      console.log("in crfscreen.js etag",res.data.etag,constmappdetails);
       setcrfcartItem([...mappdetails])
        setconstcartitems([...constmappdetails])
      const { crf } = appState;

      let cart_count_index=appState.crf.findIndex(crf=>crf.id==namevalue[0].value)
    
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === namevalue[0].value)
      cartData["crf_cart_count"] =cartData.crf_cart_count+1
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
     
      appDispatch({type:'CRF_EDIT',payload:crf})

      const { ecscountdata } = appState;
      let ecs_count_index=ecscountdata.findIndex(ec=>ec.cart_item_id==selectedcrf["id"])
      let ecsdata = ecscountdata && ecscountdata.length >0 && ecscountdata.find( ec => ec.cart_item_id === selectedcrf["id"])
      ecsdata["assessment_id"]=namevalue[0].value
       if(ecs_count_index !== -1){
         ecscountdata[ecs_count_index]=ecsdata
       }
       appDispatch({ type: "ECS_Count_data", payload: ecscountdata })

      setshowsuccess(true)
      //setisOpenmodal(false)
      // setShowMsg(true)
      // setTimeout(function(){ 
      //   setShowMsg(false)
      //   setisOpenmodal(false)
      //  // alert("Hello");
      //  }, 3000);
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.mapAssessment.replace('AssessmentName',namevalue[0].text).replace('FormOID',selectedcrf['OID']), type : "success", class: 'successType', time: new Date()}})
      } else if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      }else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.mapingFailed, type : "error",  time: new Date()}})
      }

    })
   
  
  }

  const closemodal=()=>{
setisOpenmodal(false)
setshowsuccess(false)
  }

  
  return (
    <div>
      {ShowLoader ? <StyledBlocker tag="div" blocking={true} /> : null}
      <MapAssessmentModal
        dropdownvalue={dropdownvalue}
        showsuccess={showsuccess}
        isOpenmodal={isOpenmodal}
        ids={selectedmapitem}
        assignassessment={assignassessment}
        displayfiltername={displayfiltername}
        closemodal={closemodal}
      />
      <Card fluid style={{ boxShadow: "none" }}>
        <Card.Content>
          <Grid style={{ paddingBottom: "15px" }}>
            <Grid.Row>
              <Grid.Column width={flag === 0 ? 5 : 5}>
                <h3 style={{ fontFamily: "Segoe UI Regular" }}>CRF Screens</h3>
              </Grid.Column>

              {flag === 0 && (
                <Grid.Column
                  style={{ textAlign: "end" }}
                  width={flag === 0 ? 3 : 5}
                >
                  <showdiv>
                    Showing {currentPosts.length} of{" "}
                    {appState.cart_crf_pages_count} results
                  </showdiv>
                </Grid.Column>
              )}

              {flag === 0 ? (
                <Grid.Column
                  width={8}
                  style={{ display: "flex", justifyContent: "flex-end" }}
                >
                  <Grid.Column width={4} style={{ paddingRight: "2%" }}>
                    <StyledSearch>
                      <StyledDropdown
                        clearable
                        placeholder="All"
                        fluid
                        selection
                        value={filtervalue.dropdownvalue}
                        options={displayfiltername}
                        onChange={handleCRFFilter}
                      />
                    </StyledSearch>
                  </Grid.Column>
                  <Grid.Column width={4}>
                    <StyledSearch>
                      <Search
                        data-filter="search"
                        showNoResults={false}
                        placeholder="Search"
                        // value={SearchValue}
                        // onSearchChange={handleCRFSearch}
                        onSearchChange = {debounceFunction}
                        />
                    </StyledSearch>
                  </Grid.Column>
                </Grid.Column>
              ) : null}
            </Grid.Row>
          </Grid>
          {currentPosts.length > 0 ? (
            currentPosts.map((details, index) => (
              <StyledSegment
                styled={{ marginBottom: "initial" }}
                duplicate={details.duplicate}
                cart_source={details.cart_source}
                isOpen={details.isOpen}
              >
                <div>
                  <Grid padded>
                    {details.assessment_id.length > 0 ? (
                      <SRDescription> {details.name}</SRDescription>
                    ) : props.role == Roles.RoleOptions[0].value ? (
                      <MapAssessment
                        onClick={() =>
                          clickmap(details.id, details.assessment_id)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {" "}
                        Map Assessment
                      </MapAssessment>
                    ) : (
                      ""
                    )}
                    {details.assessment_id.length > 0 &&
                      details.cart_source === "default" &&
                      props.role == Roles.RoleOptions[0].value &&
                      appState.cart_label_id.length != 0 && (
                        <Icon
                          style={{
                            cursor: "pointer",
                            color: "#0460a9",
                            paddingTop: "5px"
                          }}
                          name="pencil alternate"
                          size="small"
                          onClick={() =>
                            clickmap(details.id, details.assessment_id)
                          }
                        />
                      )}

                    <Grid.Row>
                      <Grid.Column
                        width={flag === 0 ? 3 : 5}
                        style={{
                          justifyContent: "space-around",
                          wordBreak: "break-word"
                        }}
                      >
                        <SRHeadingOne>{details.OID}</SRHeadingOne>
                        {/* <SRDescription>{details.Text}</SRDescription> */}
                        <SRHeadingDesc>
                          Protocol Version : {details.protocolversion} |{" "}
                          {details.cart_label_name}
                        </SRHeadingDesc>
                      </Grid.Column>
                      <Grid.Column
                        width={flag === 0 ? 3 : 3}
                        style={{ wordBreak: "break-word" }}
                      >
                        {typeof details.DraftFormName !== "undefined" &&
                        typeof details.sourceDraftFormName !== "undefined" &&
                        details.DraftFormName !==
                          details.sourceDraftFormName ? (
                          <Popup
                            trigger={
                              <div style={{ display: "flex" }}>
                                {details.DraftFormName}{" "}
                                <SRHeadingOne>*</SRHeadingOne>
                              </div>
                            }
                            content={
                              <SRHeadingTwo>
                                {details.sourceDraftFormName}
                              </SRHeadingTwo>
                            }
                          />
                        ) : (
                          <SRHeadingTwo>{details.DraftFormName}</SRHeadingTwo>
                        )}
                      </Grid.Column>
                      {/* <Grid.Column width={2}>
                      <SRHeadingDesc>{details.text}</SRHeadingDesc>
                    </Grid.Column> */}

                      <Grid.Column
                        width={flag === 0 ? 3 : 4}
                        style={{ wordBreak: "break-word" }}
                      >
                        <SRHeadingTwo>{details.DraftName}</SRHeadingTwo>
                      </Grid.Column>

                      {newWidth === false ? (
                        <Grid.Column width={flag === 0 ? 4 : 2}>
                          <SRHeadingTwo>
                            {details.study_indication}
                          </SRHeadingTwo>
                        </Grid.Column>
                      ) : null}

                      {!closePopup && (
                        <>
                          <Grid.Column
                            width={flag === 0 ? 3 : 4}
                            floated="right"
                          >
                            <div style={{ float: "right", display: "flex" }}>
                              <PopUp
                                ref={childRef}
                                role={props.role}
                                cart_label_id={details.cart_label_id}
                                crfId={details.assessment_id}
                                index={index}
                                protocolversionno={details.protocolversion}
                                colortoggle={colortoggle}
                                indexvalue={details.indexvalue}
                                cartsource={details.cart_source}
                                handleFld={handlefld}
                                popupsource={"cartpage"}
                                etag={details._etag}
                                form_identifier={details.form_identifier}
                                crfData={crfData}
                                crfData1={crfData1}
                                isSelected={true}
                                protocolStudyCode={appState.studyCode}
                                formOID={details.OID}
                                draftFormName={details.DraftFormName}
                                studyCode={details.parent_study_code}
                                cartId={details.id}
                                form_preview_data={details.form_preview_data}
                                visits={crfvistsmapping(details.assessment_id)}
                                form_dynamics={details.form_dynamics}
                                comments={
                                  details.comments &&
                                  details.comments.length > 0
                                    ? details.comments
                                    : []
                                }
                                {...details}
                                newWidth={newWidth}
                                selectStudiesArray={crfcartItem}
                                cart_source={details.cart_source}
                                cfedit={cfedit}
                                formHelpText={details.HelpText}
                                formsourceDraftFormName={
                                  details.sourceDraftFormName
                                }
                                crfdraftformnameedit={crfdraftformnameedit}
                                handlecustomefieldpreview={
                                  handlecustomefieldpreview
                                }
                                cartdetails={details}
                              ></PopUp>
                              {props.role == Roles.RoleOptions[0].value &&
                              appState.cart_label_id.length != 0 ? (
                                <Icondelete
                                  content="Confirm Delete?"
                                  name="minus"
                                  width={newWidth}
                                  handleDeleteCB={() =>
                                    handleRemove(details, index)
                                  }
                                />
                              ) : null}
                            </div>
                          </Grid.Column>
                        </>
                      )}
                      {closePopup && (
                        <Grid.Column width={flag === 0 ? 3 : 4}>
                          <PopUp
                            ref={childRef}
                            role={props.role}
                            index={index}
                            protocolversionno={details.protocolversion}
                            colortoggle={colortoggle}
                            indexvalue={details.indexvalue}
                            cartsource={details.cart_source}
                            form_identifier={details.form_identifier}
                            form_dynamics={details.form_dynamics}
                            etag={details._etag}
                            crfId={details.assessment_id}
                            crfData={crfData}
                            crfData1={crfData1}
                            isSelected={true}
                            protocolStudyCode={appState.studyCode}
                            formOID={details.OID}
                            draftFormName={details.DraftFormName}
                            studyCode={details.parent_study_code}
                            cartId={details.id}
                            visits={crfvistsmapping(details.assessment_id)}
                            form_preview_data={details.form_preview_data}
                            form_dynamics={details.form_dynamics}
                            comments={
                              details.comments && details.comments.length > 0
                                ? details.comments
                                : []
                            }
                            {...details}
                            newWidth={newWidth}
                            selectStudiesArray={crfcartItem}
                            cart_source={details.cart_source}
                            cfedit={cfedit}
                            cartdetails={details}
                          ></PopUp>

                          {appState.cart_label_id.length != 0 ? (
                            <Icondelete
                              content="Confirm Delete?"
                              name="minus"
                              handleDeleteCB={() =>
                                handleRemove(details, index)
                              }
                            />
                          ) : null}
                        </Grid.Column>
                      )}
                    </Grid.Row>
                    {details.assessment_id.length == 0 ? (
                      <DuplicateMsg>{messages.noassessmentmap}</DuplicateMsg>
                    ) : null}
                    {details.duplicate == true ? (
                      <DuplicateMsg>
                        Multiple CRF Screens with the same Form OID are present
                        in the cart. Please retain only one instance
                      </DuplicateMsg>
                    ) : null}
                    {details.form_dynamics &&
                      details.form_dynamics.length === 0 && (
                        <Grid.Row style={{ padding: "5px 0px" }}>
                          <Grid.Column
                            width={16}
                            textAlign="left"
                            style={{ paddingBottom: "0px" }}
                          >
                            <DuplicateMsg>{messages.mapfolder}</DuplicateMsg>
                          </Grid.Column>
                        </Grid.Row>
                      )}
                  </Grid>
                </div>
              </StyledSegment>
            ))
          ) : (
            <Grid.Row style={{ textAlign: "center", paddingTop: "3%" }}>
              <b>{messages.crfMessage}</b>
            </Grid.Row>
          )}

          <Grid.Row
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "3%"
            }}
          >
            <Grid.Column
              style={{ marginTop: "1em", marginRight: "1em" }}
              width={flag === 0 ? 5 : 5}
            >
              <showdiv
                style={{ display: "flex", justifyContent: "space-evenly" }}
              >
                Showing {currentPosts.length} of {appState.cart_crf_pages_count}{" "}
                results
              </showdiv>
            </Grid.Column>
            <Grid.Column width={flag === 0 ? 2 : 5}>
              {currentPosts && appState.cart_crf_pages_count ? (
                <StyledPagination
                  onPageChange={crfCartPaginate}
                  totalPages={Math.ceil(appState.cart_crf_pages_count / 10)}
                  firstItem={null}
                  lastItem={null}
                  prevItem={{ content: <Icon name="angle left" />, icon: true }}
                  nextItem={{
                    content: <Icon name="angle right" />,
                    icon: true
                  }}
                  activePage={currentCRFCartPageNum}
                />
              ) : (
                ""
              )}
            </Grid.Column>
          </Grid.Row>
        </Card.Content>
      </Card>
      <DeleteFailureModal
        status={appState.showCrfdeletemodel.status}
        message={appState.showCrfdeletemodel.message}
      />
    </div>
  );
})

export { CrfScreen };
