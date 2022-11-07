import React, { useState, useEffect, useLayoutEffect, useRef, useContext ,forwardRef, useImperativeHandle} from "react";
import styled from "styled-components";
import {
  Card,
  Icon,
  Grid,
  Tab,
  Dropdown,
  Search,
  Segment,
  GridColumn,
  Pagination,
  Popup
} from "semantic-ui-react";
import Post from "../../Store/Checks.json";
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
  SRWarnings
} from "../../Components/Headings/headings";
import SelectedStudyCRFPopup from '../EditChecks/SelectedStudyCRFPopup';
import StudyRecommPaginate from '../StudyRecommendationPage/StudyRecommPaginate';
import { getFilteredResults, getcommentAndCartCount,retiveCartDetails } from '../../Services/ECSServices';
//import ChecksStructure from "./ChecksStructure";
import { AllChecks } from "./AllChecks";
// import DerivationsStructure from './DerivationsStructure';
// import CustomStructure from './CustomStructure';
import { AppContext } from "../../Store/AppContext";
import { deleteECSSelectedScreens } from "../../Services/ECSServices";
import messages from '../../Utils/messages.json';
import { uniqBy } from 'lodash'

const StyledAddIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;

  &:hover {
    background: #0460a9;
    color: white;
  }
`;
const Tabspan=styled.div`
margin-right: 1em;
 //padding-right: 25px;
     padding-bottom: 10px;
    cursor: pointer;
 border-bottom:${props=>props.isselectedtab?"2px solid #2185d0":'white'};
 font-size: medium;
// text-decoration:underline;
  //text-decoration-color: red;
  // text-decoration-color: ${props=>props.isselectedtab?"#2185d0":'white'}
  
  
  // &&&&{
   
  // }

`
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

const StyledDropdown = styled(Dropdown)`
  &&&& {
    color: black;
    border-radius: 5px;
  }
  &.ui.fluid.selection.dropdown {
    word-break: break-word;
    border: 1px solid #acacac;
    min-height: 0;
    min-width: 160px;
    margin-right: 5px;
    height: 28px;
    line-height: 1px;
    width: auto;
  }
  &.ui.fluid.dropdown > .dropdown.icon {
    top: 4px;
    color : #acacac
  }
  &.ui.selection.active.dropdown .menu {
    border: 1px solid #acacac;
  }
`;


const StyledSearch = styled.div`
  .ui.search .prompt {
    border: 1px solid #acacac;
    height: 28px;
  }
  i.icon {
    color: #acacac;
    opacity: 0;
  }
  .ui.search .prompt {
    width: 160px;
  }
`;



const SRSegment = styled(Segment)`
&&&&{
    border-radius: 0px;
    box-shadow: none;
}

&:hover{
    background: #BCE0FD;
    border-left: 5px solid #0460A9;
    border-top: 1px solid #5291DD;
    border-bottom: 1px solid #5291DD;
    border-right: 1px solid #5291DD;
}
`;
const Showdiv = styled.div`

  // margin-bottom:-4em;
  // padding-left:40em
`;


const Check=forwardRef((props,ref)=> {
  const [closePopup, setClosePopup] = useState(false);
  const [flag, setFlag] = useState(0);
  const [newWidth, setNewWidth] = useState(false);
  const [ecscart, setEcsCart] = useState([]);
  const [ecscartconst,setEcscartconst] =useState([])
  const [recommended_data, setRecommendedData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(10);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = ecscart.slice(indexOfFirstPost, indexOfLastPost);
  const [editChecksinCart, seteditChecksinCart] = useState([]);
  const [derivationsincart, setderivationsincart] = useState([]);
  const [customchecksincart, setcustomchecksincart] = useState([]);
  const [filteredArray, setFilteredArray] = useState([]);
  const [filterobj,setfilterobj]=useState({"tab":"All","filtervalue":"","searchvalue":"","labelvalue":""})
  const [serachvalue,setserachvalue]=useState('')
  const [showfilter,setshowfilter]=useState(false)
  const { appState, appDispatch } = useContext(AppContext);
  const appdata = JSON.parse(localStorage.getItem('ecsdata'))
  const [currentECSCartPageNum, setCurrentECSCartPageNum] = useState(1);
  //console.log("appState cart", appState)
  const [countArray, setcountArray] = useState([]);
  const [ecscartcount,setEcscartcount] =useState([])

  useEffect(() => {
     props.setcartHeader()
     if(appState && appState.ecs_data && appState.ecs_data.length>0){
       let ecsdatacontext=appState.ecs_data.map((ecsdataobject)=>{
         ecsdataobject["ishiglight"]=false
         return ecsdataobject
      })
       let crfcartitemsarray=appState.cart_crf
     if(props.selectedFilter.value){
       let filterarraylabels=ecsdatacontext.filter(fd=>fd.cart_label_id===props.selectedFilter.value)
       let ecsduplicatevlauearray=findduplicatecheckname(filterarraylabels).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcsCart(ecsduplicatevlauearray)
       let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcscartconst(checkduplicatedarray)
       setfilterobj({...filterobj,"labelvalue":props.selectedFilter.value})
       }else{
       let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcsCart(checkduplicatedarray)
       setEcscartconst(checkduplicatedarray)
     }
     }
    // const _data = {
    //   "data": {
    //     "study_code": appState.studyCode,
    //     "doc_types": ["cart_items"],
    //     "cart_type": ["ecs"]
    //   }
    // }

  //   getcommentAndCartCount(_data).then(res => {
  //     if (res && res.data) {
  //       if(res.data.results && typeof res.data.results!=='undefined' && res.data.results.length>0){
  //       setEcscartcount(res.data.results)
  //           if(appState && appState.ecs_data && appState.ecs_data.length>0){
  //              let ecscartcountarray=res.data.results
  //       let ecsdatacontext=appState.ecs_data.map((ed)=>{
  //         let ecscartcount=ecscartcountarray.filter(ecc=>ed["cart_item_id"]===ecc["cart_item_id"])
  //         if(typeof ecscartcount!=='undefined' && ecscartcount.length>0){
  //            if(ed["item_type"]==="check"){            
  //              let checks=ecscartcount[0].checks
  //              if(checks && typeof checks!=='undefined' && checks.length>0){ 
  //                let cmtcount=checks.filter(cs=>cs["check_id"]===ed["id"]) 
  //                ed["cmt_count"]=cmtcount[0]["comment_count"]       
  //             }else{
  //               ed["cmt_count"]=0
  //             }
  //            }else{
  //        //derivative
  //        let derivative=ecscartcount[0].derivations
  //        if(derivative &&typeof derivative!=='undefined' && derivative.length>0){
  //           let cmtcount=derivative.filter(dv=>dv["check_id"]===ed["id"]) 
  //            ed["cmt_count"]=cmtcount[0]["comment_count"] 
  //        }else{
  //               ed["cmt_count"]=0
  //             }
  //        }
  //         }else{
  //           ed["cmt_count"]=0
  //         }
  //          return ed
  //       })
  //       let crfcartitemsarray=appState.cart_crf
  //       //console.log("ecsdatacontext",ecsdatacontext)
  //       appDispatch({type:'ecs_data',payload:ecsdatacontext})
  //    if(props.selectedFilter.value){
  //    let filterarraylabels=ecsdatacontext.filter(fd=>fd.cart_label_id===props.selectedFilter.value)
  //      let ecsduplicatevlauearray=findduplicatecheckname(filterarraylabels).map((ec)=>{
  //         let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
  //         if(formname_oid_object && formname_oid_object.length){
  //           ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
  //         }
  //         return ec
  //      })
  //      setEcsCart(ecsduplicatevlauearray)
  //     // setEcsCart(filterarraylabels)
  //      let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
  //         let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
  //         if(formname_oid_object && formname_oid_object.length){
  //           ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
  //         }
  //         return ec
  //      })
  //      setEcscartconst(checkduplicatedarray)
  //     //setEcscartconst([...props.ecsCartItems])
  //          setfilterobj({...filterobj,"labelvalue":props.selectedFilter.value})
  //    }else{
  //      let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
  //         let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
  //         if(formname_oid_object && formname_oid_object.length){
  //           ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
  //         }
  //         return ec
  //      })
  //     // let mapformnameoidarray=mapformnameoid(checkduplicatedarray)
  //      setEcsCart(checkduplicatedarray)
  //      setEcscartconst(checkduplicatedarray)
  // //  setEcsCart([...props.ecsCartItems])
  // //     setEcscartconst([...props.ecsCartItems])
  //    }
           
  //     }else{
  //          setEcsCart([])
  //     setEcscartconst([])
  //     }


  //       }else{
  //        setEcscartcount([])
  //       }
  //     }
  //   }).then(res => {
  //     setRecommendedData([...props.ecsCartItems])
  //     let tempcheckdata = [];
  //     let tempDerivationData = [];
  //     let tempCustomCheckData = [];
  //     props.ecsCartItems.map(item => {
  //       if (item.item_type === "check" && item.cart_source !== "custom" ) {
  //         tempcheckdata.push(item)
  //         seteditChecksinCart(tempcheckdata);
  //       }
  //       if (item.item_type === "derivation" && item.cart_source !== "custom" ) {
  //         tempDerivationData.push(item)
  //         setderivationsincart(tempDerivationData);
  //       }
  //       if (item.cart_source === "custom") {
  //         tempCustomCheckData.push(item)
  //         setcustomchecksincart(tempCustomCheckData);
  //       }
  //     })
  //   })

  }, [appState.ecs_data])

  const findduplicatecheckname =(ecscartitemsarray)=>{
let finalresult=ecscartitemsarray.map((ec)=>{
  let duplicatearray=[]
  if(ec && ec.item_type === "check"){
     duplicatearray=ecscartitemsarray.filter((eca)=>{
       if(eca && eca.item_type === "check"){
        // console.log("shiva",eca["CheckName"].length>0,eca["CheckName"].toLowerCase().trim(),ec["CheckName"].length>0,ec["CheckName"].toLowerCase().trim(),eca["CheckName"].length>0 && eca["CheckName"].toLowerCase().trim()==ec["CheckName"].length>0 && ec["CheckName"].toLowerCase().trim())
        return eca["CheckName"].length>0 && ec["CheckName"].length>0 &&eca["CheckName"].toLowerCase().trim()===ec["CheckName"].toLowerCase().trim()
       }else{
         return eca["DerivationName"].toLowerCase().trim()===ec["CheckName"].toLowerCase().trim()
       }
     })
  }else{
         duplicatearray=ecscartitemsarray.filter((eca)=>{
       if(eca && eca.item_type === "check"){
           return eca["CheckName"].toLowerCase()===ec["DerivationName"].toLowerCase()
       }else{
          return eca["DerivationName"].toLowerCase()===ec["DerivationName"].toLowerCase()
       }
     })
  }
  // let duplicatearray=ecscartitemsarray.filter((eca)=>{
  //     return  eca.item_type === "derivation" ?eca["DerivationName"] && eca["DerivationName"].toLowerCase()==typeof ec["DerivationName"] && ec["DerivationName"].toLowerCase():eca["CheckName"] && eca["CheckName"].toLowerCase()== typeof ec["CheckName"] && ec["CheckName"].toLowercase()
  // })
   ec["isduplicate"]=duplicatearray && duplicatearray.length>1?true:false
  return ec
})
//console.log("finalresult",finalresult)
return finalresult


// let checknames=uniqBy(ecscartitemsarray.map((ec)=>{   
// if(ec && ec.item_type && ec.item_type === "derivation" && ec.cart_source !== "custom" ){
// ec["CheckName"]=ec["DerivationName"]
// }
// return ec
// }),"CheckName").map((cci)=>{
//       return cci.CheckName
//    })

//    let final=checknames.filter((checkname)=>{
//       let duplicateelement=ecscartitemsarray.filter((cci)=>{
//         let checknamevalue=''
//         if(cci && cci.item_type && cci.item_type === "derivation" && cci.cart_source !== "custom") checknamevalue=cci["DerivationName"]
//         else  checknamevalue=cci["CheckName"]
//         return checknamevalue.toLowerCase()==checkname.trim().toLowerCase()
//         })
//    console.log("duplicateelement",duplicateelement)
//    })
//    console.log("checknames",checknames)
  }

  const combiSearchArray = recommended_data.map((item) => {
    item["combination"] = item.CheckName + " " + item.PreText
    return item;
  })


  const StyledTab = styled(Tab)` 
    &&&& {
        width: 480px;
        //width: 200%;
        //color: #0460a9;
    }
    &.ui.tab.active, .ui.tab.open {
        border-radius: 0px;
    }

  `;
  
  var filter = { "combination": "", "filterCombination": "" };
  //console.log('ff',filter)
  var filterhandleArray = [];
  let filterDataArray = recommended_data.map((item) => {
    item["filterCombination"] = item.DraftFormName + " " + item.FormOID
    return item.filterCombination;
  })

  let filterData =appState && appState.crf_formnames.map((cci,index)=>{
           return {
             key:index,text:cci.DraftFormName+" "+cci.OID,value:cci.OID
           }
          })
const handleFilterOID = (e,result) => {
   setCurrentPage(1);
  let valuesobject={...filterobj};
   if (result['data-filter'] === "filter") {
        valuesobject={...filterobj,"filtervalue":result.value}
      setfilterobj({...filterobj,"filtervalue":result.value})
    }
  console.log("values obj from filter",filterobj,result.value);
   const ecsCartFilterPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
      }
      }
      if(result.value !== "") {
        ecsCartFilterPayloadData.filters.FormOID = result.value;
      }
       if(filterobj.labelvalue !== "") {
        ecsCartFilterPayloadData.filters.cart_label_id = filterobj.labelvalue;
      }
      if(filterobj.searchvalue !== "") {
        ecsCartFilterPayloadData.search = filterobj.searchvalue;
      }
       if(filterobj.tab === "check") {
        ecsCartFilterPayloadData.filters.item_type = "check";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "derivation") {
        ecsCartFilterPayloadData.filters.item_type = "derivation";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "custom") {
        ecsCartFilterPayloadData.filters.cart_source = "custom";
      } else {
        
      }
      retiveCartDetails(ecsCartFilterPayloadData).then(cartECSResponse => {
        if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.total_pages});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        setEcsCart(cartECSResponse.data.results.cart_items);
        }
        else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        setEcsCart([]);
        }
      })
}
const handleECSSearch = (e,result) => {
  setCurrentPage(1)
  let valuesobject={...filterobj}
  if(result['data-filter'] === "search"){
    setserachvalue(result.value)
    if(result.value.length>=2){
      valuesobject={...filterobj,"searchvalue":result.value}
      setfilterobj({...filterobj,"searchvalue":result.value})
    }else{
       valuesobject={...filterobj,"searchvalue":''}
      setfilterobj({...filterobj,"searchvalue":''})
    }
     
    }
  const ecsCartFilterPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
        },
        "search":result.value
      
      }
      if(filterobj.filtervalue !== "") {
        ecsCartFilterPayloadData.filters.FormOID = filterobj.filtervalue;
      }
       if(filterobj.labelvalue !== "") {
        ecsCartFilterPayloadData.filters.cart_label_id = filterobj.labelvalue;
      }
      if(filterobj.tab === "check") {
        ecsCartFilterPayloadData.filters.item_type = "check";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "derivation") {
        ecsCartFilterPayloadData.filters.item_type = "derivation";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "custom") {
        ecsCartFilterPayloadData.filters.cart_source = "custom";
      } else {
        
      }
      retiveCartDetails(ecsCartFilterPayloadData).then(cartECSResponse => {
       if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.total_pages});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        setEcsCart(cartECSResponse.data.results.cart_items);
      } else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        setEcsCart([]);
        }
      })

}
// Adding Debouncer to limit the API for each key stroke -- Start
const debounce = function(fn, d){
  let timer;
  return function () {
    let context = this,
    args = arguments;
    clearTimeout(timer);
    timer = setTimeout(() => {
      handleECSSearch.apply(context, arguments)
    }, d);
  }
}

const debounceFunction = debounce(handleECSSearch, 1500)
//  Adding Debouncer to limit the API for each key stroke -- End
const handleECSLabel = (result) => {
  setCurrentPage(1)
  let valuesobject={...filterobj}
  const ecsCartFilterPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
        }
      
      }
      if(result.value !== "") {
        ecsCartFilterPayloadData.filters.cart_label_id = result.value;
      }
     
      if(filterobj.searchvalue !== "") {
        ecsCartFilterPayloadData.search = filterobj.searchvalue;
      }
      if(filterobj.filtervalue !== "") {
        ecsCartFilterPayloadData.filters.FormOID = filterobj.filtervalue;
      }
      if(filterobj.tab === "check") {
        ecsCartFilterPayloadData.filters.item_type = "check";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "derivation") {
        ecsCartFilterPayloadData.filters.item_type = "derivation";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "custom") {
        ecsCartFilterPayloadData.filters.cart_source = "custom";
      } else {
        
      }
      retiveCartDetails(ecsCartFilterPayloadData).then(cartECSResponse => {
       if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.total_pages});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        setEcsCart(cartECSResponse.data.results.cart_items);
      } else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        setEcsCart([]);
        }
      })

}
const handleFilter=(e,result)=>{
  setCurrentPage(1)
  let valuesobject={...filterobj}
   // const [filterobj,setfilterobj]=useState({"tab":"","filtervalue":"","searchvalue":""})
  if(result['data-filter'] === "search"){
    setserachvalue(result.value)
    if(result.value.length>=2){
      valuesobject={...filterobj,"searchvalue":result.value}
      setfilterobj({...filterobj,"searchvalue":result.value})
    }else{
       valuesobject={...filterobj,"searchvalue":''}
      setfilterobj({...filterobj,"searchvalue":''})
    }
     
    }
     if (result['data-filter'] === "filter") {
        valuesobject={...filterobj,"filtervalue":result.value}
      setfilterobj({...filterobj,"filtervalue":result.value})
    }
     if (result['data-filter'] === "tab") {
          valuesobject={...filterobj,"tab":result.value}
      setfilterobj({...filterobj,"tab":result.value})
    }
    if(result.placeholder=="label"){
   valuesobject={...filterobj,"labelvalue":result.value}
      setfilterobj({...filterobj,"labelvalue":result.value})
      handleECSLabel(result);
    }
    //console.log("valuesobject",valuesobject)
//     let tabfiltervalues
//     if(valuesobject.tab!='All'){
//       if(valuesobject.tab==='custom'){
//    tabfiltervalues=ecscartconst.filter(ec=>ec.cart_source === "custom" )
//       }else{
//  tabfiltervalues=ecscartconst.filter(ec=>ec.item_type === valuesobject.tab && ec.cart_source !== "custom" )
//       }
     
//     }else{
//        tabfiltervalues=ecscartconst
//     }
//    // console.log("tabfiltervalues",tabfiltervalues)
//   //search and filter
//     if(valuesobject.searchvalue&&valuesobject.filtervalue){
//       if(valuesobject.labelvalue){
//       let filterarraylabels=tabfiltervalues.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
//          let filtervaluearray=filterarraylabels.filter((tfv)=>{return tfv["cart_item_id"]===valuesobject.filtervalue}).filter((v)=>{return  (v.CheckName + " "+v.DerivationName+" "+ v.PreText).toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1})
//      // console.log("filtervaluearray",filtervaluearray)
//         setEcsCart(filtervaluearray)
//       }else{
//      let filtervaluearray=tabfiltervalues.filter((tfv)=>{return tfv["cart_item_id"]===valuesobject.filtervalue}).filter((v)=>{return  (v.CheckName + " "+v.DerivationName+" "+ v.PreText).toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1})
//      // console.log("filtervaluearray",filtervaluearray)
//         setEcsCart(filtervaluearray)
//       }
        
//     }
//     //no search and no filter
//     if(!valuesobject.searchvalue&&!valuesobject.filtervalue){
//       if(valuesobject.labelvalue){
//       let filterarraylabels=tabfiltervalues.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
//       setEcsCart(filterarraylabels)
//       }else{
//       setEcsCart(tabfiltervalues)
//       }          
//     }
//     //only filter
//    if(!valuesobject.searchvalue&&valuesobject.filtervalue){
//      if(valuesobject.labelvalue){
//      let filterarraylabels=tabfiltervalues.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
//       let filtervaluearray= filterarraylabels.filter((tfv)=>{
//       if(tfv["cart_item_id"]===valuesobject.filtervalue){
//         return tfv
//       }
//     })
//     setEcsCart(filtervaluearray)
//      }else{
//       let filtervaluearray= tabfiltervalues.filter((tfv)=>{
//       if(tfv["cart_item_id"]==valuesobject.filtervalue){
//         return tfv
//       }
//     })
//     setEcsCart(filtervaluearray)
//      }
//     }
//     //search value
//     if(valuesobject.searchvalue&&!valuesobject.filtervalue){ 
//        if(valuesobject.labelvalue){
//       let filterarraylabels=tabfiltervalues.filter(fd=>fd.cart_label_id===valuesobject.labelvalue)
//          let filtervaluearray=filterarraylabels.filter((item)=>{
//            return (item.CheckName + " "+item.DerivationName+" "+ item.PreText).toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
//         })
//             setEcsCart(filtervaluearray)
//        }else{
 
//           let filtervaluearray=tabfiltervalues.filter((item)=>{
//            return (item.CheckName + " "+item.DerivationName+" "+ item.PreText).toLowerCase().indexOf(valuesobject.searchvalue.toLowerCase()) > -1
//         })
//             setEcsCart(filtervaluearray)
//        }   
//     }
//     //let tabfiltervalues=ecscartconst.filter(ec=>ec.item_type === "check" && ec.cart_source !== "custom" )
//     //   let thisList = ecscartconst.filter(function (item) {
//     //  // console.log("key",filter)
//     //   for (var key in valuesobject) {
//     //     console.log("key",key,valuesobject)
//     //     if (valuesobject[key] !== "") {
//     //       if (item[key] === undefined || item[key] !== valuesobject[key]) {
//     //         if ((key === "combination") && item[key].toLowerCase().indexOf(valuesobject[key].toLowerCase()) > -1) {
//     //           return true;
//     //         } else {
//     //           return false;
//     //         }
//     //       }
//     //     }
//     //   }
//     //   return true;
//     // });
//    // console.log("thisList",thisList)
}

 useImperativeHandle(ref, () => ({
handleFilter


  }));
 const setdiv1=(data)=>{
     let ecshighlightarray=ecscart.map( item =>{
        if(item.id === data.id){
          item["ishiglight"] = true
        }else{
          item["ishiglight"] = false
        }
        return item
      })
      
      setEcsCart(ecshighlightarray)
   setshowfilter(true)
   props.setcartHeader1()
 }
 const setdiv=(data)=>{
   let ecshighlightarray= ecscart.map( item =>{
        if(item.id === data.id){
          item["ishiglight"] = false
        }
         return item
      })
    setEcsCart(ecshighlightarray)
   setshowfilter(false)
   props.setcartHeader()
 }

//   const handleFilter = (e, result) => {
//    console.log("result",result)
//     if (result['data-filter'] === "search") {
//       filter.combination = result.value;
//     }

//     if (result['data-filter'] === "filter") {
//       filter.filterCombination = result.value;
//     }
//      if (result['data-filter'] === "tab") {
//       filter.filterCombination = result.value;
//     }

//     if (filter.combination === "" && filter.filterCombination === "") {
//       filterhandleArray = recommended_data;
//     }
//     else filterhandleArray = combiSearchArray;

//     if (filteredArray.length === 0) {
//       filterhandleArray = combiSearchArray;
//       setEcsCart(filterhandleArray)
//     }
//     else {
//       filterhandleArray = ecscart;
//     }
// //debugger
//     let thisList = filterhandleArray.filter(function (item) {
//       console.log("key",filter)
//       for (var key in filter) {
//         console.log("key",key,filter)
//         if (filter[key] !== "") {
//           if (item[key] === undefined || item[key] !== filter[key]) {
//             if ((key === "combination") && item[key].toLowerCase().indexOf(filter[key].toLowerCase()) > -1) {
//               return true;
//             } else {
//               return false;
//             }
//           }
//         }
//       }
//       return true;
//     });

//     setEcsCart(thisList);

//   }
  const deleteCartItem =(value, index,ispagination)=>{
   // console.log("shiva",value, index)
    deleteECSSelectedScreens(appState.studyCode, value.id).then(res => {
      if(res.data.status=== "SUCCESS"){
      console.log("current page",currentECSCartPageNum);
       const ecsCartFilterPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":currentECSCartPageNum,
        "filters": { 
        "cart_type": ["ECS"]
      }
      }
      if(filterobj.filtervalue !== "") {
        ecsCartFilterPayloadData.filters.FormOID = filterobj.filtervalue;
      }
       if(filterobj.labelvalue !== "") {
        ecsCartFilterPayloadData.filters.cart_label_id = filterobj.labelvalue;
      }
      if(filterobj.searchvalue !== "") {
        ecsCartFilterPayloadData.search = filterobj.searchvalue;
      }
       if(filterobj.tab === "check") {
        ecsCartFilterPayloadData.filters.item_type = "check";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "derivation") {
        ecsCartFilterPayloadData.filters.item_type = "derivation";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "custom") {
        ecsCartFilterPayloadData.filters.cart_source = "custom";
      } else {
        
      }
      retiveCartDetails(ecsCartFilterPayloadData).then(cartECSResponse => {
        if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.total_pages});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        appDispatch({type: "CART_ECS_COUNT",payload: appState.cart_ecs_count-1 });
        setEcsCart(cartECSResponse.data.results.cart_items);
        }
        else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        setEcsCart([]);
        }
      })

  //        const [ecscart, setEcsCart] = useState([]);
  // // const [ecscartconst,setEcscartconst] =useState([])
  // let ecscartafterdelete=ecscart.filter(f=>{return f.id!==value.id})
  // let ecscartconstafterdelete=ecscartconst.filter(f=>{return f.id!==value.id})
  // let ecsduplicatearray=findduplicatecheckname(ecscartafterdelete)
  //  let ecsduplicatearrayconst=findduplicatecheckname(ecscartconstafterdelete)
  //  props.ecscart(ecsduplicatearrayconst)
  // setEcsCart(ecsduplicatearray)
  // setEcscartconst(ecsduplicatearrayconst)
  // if(ecsduplicatearray && ecsduplicatearray.length>=10 && ispagination && ecsduplicatearray.length % 10 ===0){
  //  setCurrentPage(currentPage-1)
  // }
  // appDispatch({type:'ecs_data',payload:ecsduplicatearrayconst})
  // appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
  if(value['DerivationName']) {
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkDelete.replace('CheckName', value.DerivationName), type : "success", class: 'successType', time: new Date()}})

  } else {
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkDelete.replace('CheckName', value.CheckName), type : "success", class: 'successType', time: new Date()}})

  }
  const _data = {
    "data": {
      "study_code": appState.studyCode,
      "doc_types": ["cart_items"],
      "cart_type": ["ecs"]
    }
  }
  getcommentAndCartCount(_data).then(resCount => {
    if (resCount && resCount.data) {
      appDispatch({ type: "ECS_Count_data", payload: resCount.data.results })
    }
  })

      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.checkFailed, type : "error", class: 'errorType', time: new Date()}})

      }
      //appDispatch({ type: "ECSAllCartCountRemove", payload: 1 })
    })
    // setEcsCart(items);
    // setRecommendedData(items)
    // let tempcheckdata = [];
    // let tempDerivationData = [];
    // let tempCustomCheckData = [];
    // items.map(item => {
    //   if (item.item_type === "check") {
    //     tempcheckdata.push(item)
    //   }
    //   if (item.item_type === "derivation") {
    //     tempDerivationData.push(item)
    //   }
    //   if (item.cart_source === "custom") {
    //     tempCustomCheckData.push(item)
    //   }
    // })
    // tempCustomCheckData.length > 0 ? setcustomchecksincart(tempCustomCheckData) : setcustomchecksincart([]);
    // tempDerivationData.length >0 ? setderivationsincart(tempDerivationData) : setderivationsincart([]);
    // tempcheckdata.length > 0 ? seteditChecksinCart(tempcheckdata) : seteditChecksinCart([]);
  }

  // const panes = [
  //   {
  //     menuItem: 'All',
  //     render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }}> <AllChecks currentPosts={currentPosts} countArray={countArray} role = {props.role} deleteCartItem={deleteCartItem}/> </StyledTab.Pane>,
  //   },
  //   {
  //     menuItem: 'Edit Checks',
  //     render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }}> <ChecksStructure data={editChecksinCart}  role = {props.role} deleteCartItem={deleteCartItem} />  </StyledTab.Pane>,
  //   },
  //   {
  //     menuItem: 'Derivations',
  //     render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }}> <DerivationsStructure data={derivationsincart} role = {props.role} deleteCartItem={deleteCartItem}/> </StyledTab.Pane>,
  //   },
  //   {
  //     menuItem: 'Custom Checks',
  //     render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }}> <CustomStructure  alldata={ecscart} data={customchecksincart} role = {props.role} deleteCartItem={deleteCartItem}/> </StyledTab.Pane>,
  //   }

  // ]

  const handlefilterchange = (e, results) => {
    //console.log(e, results);
  }
  const handletab=(tabvalue)=>{
  // console.log(tabvalue)
  let filtervalue= {
    "data-filter": 'tab',
    "value": tabvalue
   }
   setCurrentPage(1)
  let valuesobject={...filterobj}
  valuesobject={...filterobj,"labelvalue":tabvalue}
  setfilterobj({...filterobj,"labelvalue":tabvalue});
  valuesobject={...filterobj,"tab":tabvalue}
  setfilterobj({...filterobj,"tab":tabvalue})
  const ecsCartFilterPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
        }
      }
      if(filterobj.filtervalue !== "") {
        ecsCartFilterPayloadData.filters.FormOID = filterobj.filtervalue;
      }
      if(filterobj.searchvalue !== "") {
        ecsCartFilterPayloadData.search = filterobj.searchvalue;
      }
      if(filterobj.labelvalue !== "") {
        ecsCartFilterPayloadData.filters.cart_label_id = filterobj.labelvalue;
      }
      if(tabvalue === "check") {
        ecsCartFilterPayloadData.filters.item_type = "check";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(tabvalue === "derivation") {
        ecsCartFilterPayloadData.filters.item_type = "derivation";
        ecsCartFilterPayloadData.filters.cart_source = "manual";
      } else  if(tabvalue === "custom") {
        ecsCartFilterPayloadData.filters.cart_source = "custom";
      } else {

      }
      retiveCartDetails(ecsCartFilterPayloadData).then(cartECSResponse => {
       if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.total_pages});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        setEcsCart(cartECSResponse.data.results.cart_items);
      } else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0});
        appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        setEcsCart([]);
        }
      })

 //  handleFilter('',filtervalue)
   
  }
   const closepopupdom=()=>{
     let closepopup=document.getElementsByClassName("closepopup")
      if(closepopup.length){
        closepopup[0].click()
      }
  }
   const paginate = pageNumber => {
    closepopupdom();
    setCurrentPage(pageNumber);
    var elmnt = document.getElementById("crfCart");
    elmnt.scrollIntoView();
  }
  const ecsCartPaginate = pageNumber => {
    closepopupdom();
    setCurrentPage(pageNumber);
    var elmnt = document.getElementById("crfCart");
    elmnt.scrollIntoView();
    let activePg;
      activePg = pageNumber;
     setCurrentECSCartPageNum(activePg);
         const ecsCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":pageNumber,
        "filters": { 
        "cart_type": ["ECS"]
        }
        }
        if(filterobj.searchvalue !== "") {
        ecsCartPayloadData.search = filterobj.searchvalue;
      }
       if(filterobj.labelvalue !== "") {
        ecsCartPayloadData.filters.cart_label_id = filterobj.labelvalue;
      }
       if(filterobj.filtervalue !== "") {
        ecsCartPayloadData.filters.FormOID = filterobj.filtervalue;
      }
      if(filterobj.tab === "check") {
        ecsCartPayloadData.filters.item_type = "check";
        ecsCartPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "derivation") {
        ecsCartPayloadData.filters.item_type = "derivation";
        ecsCartPayloadData.filters.cart_source = "manual";
      } else  if(filterobj.tab === "custom") {
        ecsCartPayloadData.filters.cart_source = "custom";
      } else {
        
      }
        retiveCartDetails(ecsCartPayloadData).then(cartECSResponse => {
         let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:ecsCartItems});
        if(appState && appState.ecs_data && appState.ecs_data.length>0){
       let ecsdatacontext=appState.ecs_data.map((ecsdataobject)=>{
         ecsdataobject["ishiglight"]=false
         return ecsdataobject
      })
       let crfcartitemsarray=appState.cart_crf
     if(props.selectedFilter.value){
       let filterarraylabels=ecsdatacontext.filter(fd=>fd.cart_label_id===props.selectedFilter.value)
       let ecsduplicatevlauearray=findduplicatecheckname(filterarraylabels).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcsCart(ecsduplicatevlauearray)
       let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcscartconst(checkduplicatedarray)
       setfilterobj({...filterobj,"labelvalue":props.selectedFilter.value})
       }else{
       let checkduplicatedarray=findduplicatecheckname(ecsdatacontext).map((ec)=>{
          let formname_oid_object=crfcartitemsarray.filter((cca)=>cca["id"]===ec["cart_item_id"])
          if(formname_oid_object && formname_oid_object.length){
            ec["Formname_oid"]=formname_oid_object[0]["DraftFormName"]+" "+formname_oid_object[0]["OID"]
          }
          return ec
       })
       setEcsCart(checkduplicatedarray)
       setEcscartconst(checkduplicatedarray)
     }
     }
        console.log("ecs cart after paginate",ecsCartItems);
        })
      
  }
  const getfilterdata=(filtervalue)=>{
    if(filtervalue.length){
     let filtervaluedisplay=filtervalue.map((fv)=>{
        var trimmedtext = '';
        if(fv.text.length >= 14){
           trimmedtext = fv.text.substring(0, Math.min(fv.text.length, 14))+ "...";
        }
        else{
           trimmedtext = fv.text.substring(0, Math.min(fv.text.length, 14));
        }
        var newValue  = <Popup
                          trigger={  <span>{trimmedtext}</span> }
                          content={ fv.text.length >= 14 ? fv.text : '' }
                          position='top center'
                          disabled={fv.text.length < 14 ? true : false }
                        />
      fv["text"]=newValue
       return fv
     })
    // console.log("filtervaluedisplay",filtervalue)
     return [{key:'',text:'',value:''},...filtervaluedisplay]
    }
   // console.log("filtervalue",filtervalue)
    return filtervalue
  }

  return (
    <div
      style={
        newWidth === true
          ? { width: "50%" }
          : { width: "100%" }
      }
    >
      <Card fluid style={{ boxShadow: 'none' }}>
        <Card.Content>
          <Grid >
            <Grid.Row >
              <Grid.Column width={flag === 0 ? 2 : 4} style={{ top: "10px" }}>
                <h3>ECS</h3>
              </Grid.Column>
              {
                !showfilter&&<>
                <Grid.Column width={6} style={{ top: "10px" }}>
              <div style={{display:'flex',paddingleft:'inherit'}}>
               <Tabspan isselectedtab={filterobj.tab==='All'?true:false} onClick={()=>handletab('All')}> All </Tabspan> 
                <Tabspan isselectedtab={filterobj.tab==='check'?true:false} onClick={()=>handletab('check')}>Edit Checks</Tabspan>  
                 <Tabspan isselectedtab={filterobj.tab==='derivation'?true:false} onClick={()=>handletab('derivation')}>Derivations</Tabspan>
                 <Tabspan  isselectedtab={filterobj.tab==='custom'?true:false} onClick={()=>handletab('custom')}>Custom Checks</Tabspan>
              </div>
              </Grid.Column>
             <Grid.Column width={flag === 0 ? 3 : 4} style={{ top: "10px" }}>
             <Showdiv >Showing  {appState.ecs_data.length} of {appState.cart_ecs_pages_count} results</Showdiv>
             </Grid.Column>
            
            <Grid.Column width={5} style={{ display: "flex", justifyContent: "flex-end" ,top: "10px"}}>      
               <Grid.Column width={3} style={{ paddingRight: '3%', marginRight: "4px" }}>
                  <StyledDropdown
                    placeholder="All"
                    clearable
                    fluid
                    selection
                    value={filterobj.filtervalue}
                    options={getfilterdata(filterData)}
                    onChange={handleFilterOID}
                    data-filter="filter"
                    style={{ width: "100%" }}
                  />
                </Grid.Column>
                <Grid.Column width={3}>
                <StyledSearch>
                  <Search
                    showNoResults={false}
                    data-filter="search"
                    placeholder="Search"
                    // value={serachvalue}
                    // onSearchChange={handleECSSearch}
                    onSearchChange={debounceFunction}
                  />
                </StyledSearch>
                </Grid.Column>
              </Grid.Column>
              </>
              }
              
            </Grid.Row>
            <Grid.Row>
             <Grid.Column style={{paddingLeft:'0px',paddingRight:'0px'}}>
             <AllChecks setdiv={setdiv} setdiv1={setdiv1} currentPosts={currentPosts} ecscartcount={ecscartcount} countArray={countArray} role = {props.role} deleteCartItem={deleteCartItem}/>
             </Grid.Column>
            </Grid.Row>

            <Grid.Row >
        
            <Grid.Column  width={16} style={{display:'flex', justifyContent:'flex-end'}}>
             <Showdiv style={{padding:'3vh'}}>Showing  {appState.ecs_data.length} of {appState.cart_ecs_pages_count} results</Showdiv>
               
              <StudyRecommPaginate postsPerPage={10} totalPosts={appState.cart_ecs_pages_count} paginate={ecsCartPaginate} />
            </Grid.Column>
          </Grid.Row>
          </Grid>
      {/*<StudyRecommPaginate postsPerPage={postsPerPage} totalPosts={ecscart.length} paginate={paginate} />*/}
        </Card.Content>
      </Card>
     
        <Grid.Row>
            <Grid.Column>
              
            </Grid.Column>
          </Grid.Row>
             

    </div>
  );
})

export { Check };
