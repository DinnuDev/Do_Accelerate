import React, { useState ,useEffect,useContext} from "react";
import LeftSidebar from "../PageComponents/StudyDetails/LeftSidebar";
import { Container, Button, Icon } from "semantic-ui-react";
import styled from "styled-components";
import HeaderTab from "../PageComponents/Cart/HeaderTab"
import {CrfScreen} from "../PageComponents/Cart/CrfScreen"
import Roles from '../Utils/Roles.json'
import { getUserrole ,fetchCartLabel} from '../Services/StudyDashBoardServices.js';
import { authContext } from '../adalConfig';
import AccessDenied from '../Components/AccessDenied/AccessDenied';
import { AppContext } from '../Store/AppContext'
import {getCartDetails} from '../Services/CartServices.js'
import { getIsstudydetailsVisitsValid } from '../Utils/validationservice';
import {getcommentAndCartCount,getQueryFieldsData,retiveCartDetails } from '../Services/ECSServices';
import messages from '../Utils/messages.json';
const ContentWrapper = styled(Container)`
   {
    &&&& {
      margin: 85px 0 0 0;
      padding-top: 10px;
      width: 100%;
      padding:0 0 0 115px !important;
    }
  }
`

const SRWrapper = styled.div`
  padding: 50px;
`;

const H1 = styled.h1`
  width: 61.5px;
  height: 17.5px;
  font-family: Segoe UI Regular;
  font-size: 20px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.46;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
  margin: 0px -2% 1% 0px;
  padding: 0% 0% 0% 2%;
`;

export const UpdateButton = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
  }
`;
export const UpdateButton1 = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
  }
`;

function Cart(props) {
const urlStudyCode = props.match.params.studyCode;
const [role,setRole]=useState('')
const {appState,appDispatch} = useContext(AppContext)
const [ShowAccessLayout,setShowAccessLayout] =useState(false)
useEffect(()=>{
  if(appState.unique_name){
  appDispatch({type:'ACTIVEPAGE',payload:'CART'})
 const userInfo=authContext.getCachedUser();
  
 getUserrole(urlStudyCode,userInfo.userName.split('@')[0]).then((res)=>{   
    if(res.data.status==="SUCCESS"&&res.data.message==="The data is retrieved successfully"){
      let userroledeatils=res.data.result.user_roles[0].user_role
      fetchCartLabel(urlStudyCode).then((cartlabel)=>{
        appDispatch({type:'CART_LABEL',payload:cartlabel.data.cart_count_details})
        let labeldetails=cartlabel.data.cart_count_details
        let cartlabelid=labeldetails && labeldetails.filter((cd)=>{
         return cd.label_status=="Shopping"
       })  
       if(cartlabelid.length){  
        appDispatch({type:'LABEL_ID',payload:cartlabelid[0].label_id})
        appDispatch({type:'LABEL_NAME',payload:cartlabelid[0].label_name})
       }else{
        appDispatch({type:'LABEL_ID',payload:''}) 
        appDispatch({type:'LABEL_NAME',payload:''})
       } 
      getCartDetails(urlStudyCode).then((response)=>{
        if(response.data.status==="SUCCESS"){
          appDispatch({type:'LOAD_CRF',payload:response.data.result})
          appDispatch({type:'CRF_COUNT',payload:response.data.result.cart_count_details})
          if(userroledeatils===Roles.RoleOptions[0].value && typeof response.data.result !== 'undefined' && typeof response.data.result.visit_details !== 'undefined' && typeof response.data.result.study_details !== 'undefined' &&  response.data.result.study_details.length>0 && !getIsstudydetailsVisitsValid(response.data.result.visit_details,response.data.result.study_details[0]) ){
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
          window.open('#/dashboard/'+urlStudyCode,'_self');
          }
          let queryFieldData = {
              "study_code": urlStudyCode
          }
          getQueryFieldsData(queryFieldData).then((QFResponse) => {
            if(QFResponse.data.status.toLowerCase() === "success") {
              let ecs_cart_length = QFResponse.data.result[0].checkname.length+QFResponse.data.result[0].derivationname.length;
             appDispatch({type: "CART_CRF_COUNT", payload: QFResponse.data.result[0].formoid.length}) 
             appDispatch({type: "CART_ECS_COUNT",payload: ecs_cart_length }) 
             appDispatch({type: "CART_CRF_PAGES_COUNT", payload: QFResponse.data.result[0].formoid.length}) 
             appDispatch({type: "CART_ECS_PAGES_COUNT",payload: ecs_cart_length }) 
             let formOIDList = QFResponse.data.result[0].formoid;
             let formNamesCRFList = [];
             formOIDList.map(fd => {
                 formNamesCRFList.push({"DraftFormName":fd.DraftFormName,"OID":Object.keys(fd)[1]});
             })
             console.log("form oids list",formNamesCRFList);
             appDispatch({type:"CRF_FORMNAMES",payload:formNamesCRFList});
            }
          })
      const crfCartPayloadData = {
        "study_code": urlStudyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["CRF"]
      }
      }
      retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
        if(cartCRFResponse.data.status.toLowerCase() === "success") {
        let crfCartItems = cartCRFResponse.data.results.cart_items;
        appDispatch({type:'CART_CRF',payload:crfCartItems})
        appDispatch({type :'CART_CRF_PAGES',payload:cartCRFResponse.data.results.total_pages});
        appDispatch({type:'currentCRF',payload:0});
        } else {
          appDispatch({type:'CART_CRF',payload:[]})
        appDispatch({type :'CART_CRF_PAGES',payload:0});
        appDispatch({type:'currentCRF',payload:0});
          
        }
      })
      const ecsCartPayloadData = {
        "study_code": urlStudyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
      }
      }
      retiveCartDetails(ecsCartPayloadData).then(cartECSResponse => {
        if(cartECSResponse.data.status.toLowerCase() === "success") {
        let ecsCartItems = cartECSResponse.data.results.cart_items;
        ecsCartItems.map(ec => {
          ec["ishiglight"]=false
         return ec
        })
        appDispatch({type:'ecs_data',payload:cartECSResponse.data.results.cart_items})
        appDispatch({type:'CART_ECS_PAGES',payload:cartECSResponse.data.results.total_pages})
        } else {
        appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0})
        }
      })
          // let mapcartstatus=cartStatusMap(response,labeldetails,userroledeatils)
          // if(mapcartstatus && mapcartstatus.length){
          // let onlyCrfCartItem=mapcartstatus.filter((cis)=>{
          //    return cis.cart_type=="CRF"
          // })
          // let onlyEcsCartItem = mapcartstatus.filter((cis)=>{
          //   return cis.cart_type=="ECS"
          // }).map((ecshighlight)=>{
          //   ecshighlight["ishiglight"]=false
          //   return ecshighlight
          // })
          // appDispatch({type:'ecs_data',payload:onlyEcsCartItem}) 
          // let assessmetdetails=response.data.result.assessment_details.sort((a,b)=>{
          //   return a.ordinal-b.ordinal
          // })
          // let crfcartitemordering=orderByOdinal(assessmetdetails,onlyCrfCartItem)
          // appDispatch({type:'CART_CRF',payload:crfcartitemordering})
          // }
           
          setRole(res.data.result.user_roles[0].user_role)
          const _data = {
            "data": {
            "study_code": urlStudyCode,
            "doc_types": ["cart_items"],
           "cart_type": ["ecs"]
          }
          }
         getcommentAndCartCount(_data).then(cartcountresponse=>{
            if(cartcountresponse.data.status==="SUCCESS"){
              appDispatch({ type: "ECS_Count_data", payload: cartcountresponse.data.results })
            }
          })
        }
      })
      })                       
    }else{
          setShowAccessLayout(true)
         appDispatch({type:'STUDY_CODE',payload:urlStudyCode})
    }
 })
  }

},[appState.unique_name])
 const cartStatusMap=(cartitems,cartlabels,userroledeatils)=>{
   let cartitemsarray=cartitems.data.result.cart_items
   let mapvalues=cartitemsarray.map((ci)=>{
     let statusvalue=cartlabels.filter(cl=>cl.label_id===ci.cart_label_id)     
     if(statusvalue && statusvalue.length){
       ci["status"]= statusvalue[0].label_status
     }
     return ci
   })
   console.log("mapvalues",mapvalues)
   if(userroledeatils===Roles.RoleOptions[0].value || userroledeatils===Roles.RoleOptions[1].value){
    return mapvalues
   }else{
     let reviewals=mapvalues.filter(mv=>mv.status!="Shopping")
   return reviewals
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
    //console.log("crfcartitemmapping",crfcartitemmapping,defaulvaluest)
    return crfcartitemmapping
    // if(props.selectedFilter.value){
    // let constvalues=[...defaulvaluest,...orderbyvalues]
    // console.log("constvalues",constvalues)
    //  // valuesobject={...filtervalue,"labelvalue":props.selectedFilter.value}
    //   setfiltervalue({...filtervalue,"labelvalue":props.selectedFilter.value})
    // let filterarraylabels=constvalues.filter(fd=>fd.cart_label_id===props.selectedFilter.value)
    // setcrfcartItem([...filterarraylabels])
    
    // }
    

  }


  return (
    <ContentWrapper>
      <LeftSidebar role={role} />
      
      <SRWrapper>
          {
            ShowAccessLayout?
       
            <AccessDenied />:null
           }
          {/* <Recommendations /> */}
          {
            role.length?<HeaderTab role={role} data={urlStudyCode} />:null
          }
          
          {/* <CrfScreen/> */}
      </SRWrapper>
    </ContentWrapper>
  );
}

export default Cart;
