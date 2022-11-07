import React, { useState, useEffect, useLayoutEffect, useContext ,useRef } from "react";
import { Icon, Grid, Tab, Popup } from "semantic-ui-react";
import { TopBorderedgrid } from "../../Components/Grids/Grids";
import styled from "styled-components";
import Comments from './Comments';
import MetaData from './MetaData';
import ALSMetaData from './ALSMetadata';
import ALSMetaDataDerivation from './ALSMetadataDerivation';
import { ECSTitle, ECSSmallTitle } from "../../Components/Headings/headings";
import { AppContext } from "../../Store/AppContext";
import { retiveCartDetails, getPreviewResults, addECSRecommendations, getcommentAndCartCount, updateCartItems } from "../../Services/ECSServices";
import { checkPropTypes } from "prop-types";
import comment_outline from "../../Assets/img/comment_outline.svg";
import eye_outline from '../../Assets/img/eye_outline.svg';
import messages from '../../Utils/messages.json';
const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
  cursor: pointer;
`;

const StyledBackground = styled.div`
  background: #bce0fd;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
  position:static;
  z-index:1;
`;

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

const StyledEyeIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;
  cursor: pointer;
  &:hover {
    //background: #0460a9;
    color: white;
  }
`;
const PreviewTitle = styled.div`
  text-align: left;
  font-size: 11px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;

export default function SelectedStudyCRFPopup({ flag, editData, editData1, color, data, from, cartId, protocolStudyCode, fieldOID, indexx, countArray , cartdata, role,ecscartcount}) {
  const { appState, appDispatch } = useContext(AppContext);
  const [studyModalData, setrecomendedModalData] = useState(data);
  const [isopen, setisopen] = useState(false);
  const [textAreaVal, handleTextArea] = useState("");
  const [task, handleTask] = useState(false);
  const [comments, handleComments] = useState([]);
  const [commentcount, setcommentcount] = useState(0);
  const [labelStatus, setLabelStatus] = useState([]);
  const popUpRef= useRef('');
  
  useEffect(() => {
    if(from==="ecs"){
      // let countData = typeof appState.ecscountdata !== 'undefined' ? appState.ecscountdata : []
      // let formOIDObj = countData.filter(item => {
      //   if (item.FormOID == appState.ecs_data.OID && item.Form_study_code == appState.ecs_data.parent_study_code &&
      //     item.assessment_id === appState.ecs_data.assessment_id) {
      //     return item
      //   }
      // })
      // //console.log(formOIDObj, 'kam');
      // let currForm = formOIDObj[0];
      // if(formOIDObj.length >0){
      //   currForm.checks.find(item => {
      //     //let name = data.item_type == "check" ? data.CheckName : data.DerivationName
      //     //if (name === item.CheckName || name === item.DerivationName && name != "") {
      //     if (data.id === item.check_id ) {
      //       data['commentCount'] = item.comment_count
      //       setcommentcount(item.comment_count);
      //       appDispatch({
      //         type: 'ECSCheckCommentAdd', payload: { 'check_cmt_count': item.comment_count }
      //       });
      //     }
      //   })
      // }
      // data['commentCount'] = data.cumulative_comment_count;
      // if(appState.ECSCart) {
      //   appState.ECSCart.find(item => {
      //     if (data.cart_item_id === item.cart_item_id ) {
      //       data['commentCount'] = item.cumulative_comment_count;
      //       setcommentcount(item.cumulative_comment_count);
      //         appDispatch({
      //           type: 'ECSCheckCommentAdd', payload: { 'check_cmt_count': item.cumulative_comment_count}
      //         });
              
      //       }
        
      //   })
      // } else {
      //   setcommentcount(data.cumulative_comment_count);
      //         appDispatch({
      //           type: 'ECSCheckCommentAdd', payload: { 'check_cmt_count': data.cumulative_comment_count }
      //         });
      // }
      setcommentcount(data.cumulative_comment_count);
      appDispatch({
        type: 'ECSCheckCommentAdd', payload: { 'check_cmt_count': data.cumulative_comment_count}
      });
      
    }
    
    // console.log("ecscartcount",ecscartcount,data["cart_item_id"])
    if(from == "cart"){
      console.log("in cart selected study crf popup cmnt count", data,data["cumulative_comment_count"])
     // data['commentCount']=data["cmt_count"]
      setcommentcount(data["cumulative_comment_count"]) 
    }
    
    
  },[appState.ecscountdata,data.id]);
  const updateComments = (count) => {
    let _count = typeof count != 'undefined' ? count : 1
    data['cumulative_comment_count'] = commentcount + _count;
    setcommentcount(commentcount + _count);
    if(from == "ecs"){
      appDispatch({
        type: 'ECSCheckCommentAdd', payload: { 'check_cmt_count': _count }
      });
      const _data = {
        "data": {
          "study_code": (typeof appState.ecs_data != 'undefined') ? appState.ecs_data.study_code : '',
          "doc_types": ["cart_items"],
          "cart_type": ["ecs"]
        }
      }
      // getcommentAndCartCount(_data).then(res => {
      //   if (res && res.data) {
      //   appDispatch({ type: "ECS_Count_data", payload: res.data.results })
      //   }
      // })
      // const retrivedata = {
      //   "study_code":appState.studyCode,
      //   "doc_types": ["cart_items"],
      //   "filters": { "cart_type": ["ECS"], "FormOID":  data.FormOID , 'cart_item_id': cartId}
      // }
      // retiveCartDetails(retrivedata).then(res => {
      //   if (res.data.status == "FAILURE") {
      //              appDispatch({ type: 'ECSCart', payload: 0 })
      //     return;
      //   }
      //   if (res.data && typeof res.data.result != 'undefined' && res.data.result.cart_items.length > 0) {
      //     appDispatch({ type: 'ECSCart', payload: res.data.result.cart_items })
      //   } 
      // })
      getcommentAndCartCount(_data).then(res => {
        if (res && res.data) {
          appDispatch({ type: "ECS_Count_data", payload: res.data.results })
        }
      })
    }
    if(from == "cart"){
     let ecs_dataarray= appState.ecs_data
      let cartIndex = ecs_dataarray && ecs_dataarray.findIndex( ecs => ecs.id === data.id)
    let cartData = ecs_dataarray && ecs_dataarray.find( ecs => ecs.id === data.id)
    if(typeof  cartData["cumulative_comment_count"] != 'undefined'){
      //console.log("cumulative_comment_count", cartData["cumulative_comment_count"])
      //cartData["cumulative_comment_count"]= cartData["cumulative_comment_count"]+1
    }
    if(cartIndex !== -1) {
        ecs_dataarray[cartIndex] = cartData
      
    }

    appDispatch({type:'ecs_data',payload:ecs_dataarray})

    }
    

    
  }
  const closeForm = () => {
    setisopen(false);
    let dom = document.getElementsByClassName('close');
    setTimeout(()=>{
      if(dom.length==0){
        editData(data);
      }
    },100)
    
  };
  const handleECSEdit = (value) => {
    Object.assign(data.preview_data, value)
    setrecomendedModalData(data);
  }
  const saveEditECSData = (value,id) => {
    
    // console.log(id, 'kdk');
    delete data['ishiglight'];
    const _data = { "data": data }
    if (data.cart_source === "custom") {
      data.CheckName = data.preview_data.ecs_metadata.Edit_checks['validation_name']
      data.User_requirement = data.preview_data.ecs_metadata.Edit_checks['user_requirement'];
      data.User_requirement = data.preview_data.ecs_metadata.Edit_checks['user_requirement'];
    }

    updateCartItems(_data).then((res) => {
      editData(data);
      setisopen(false);
      if(res.data.status !== 'SUCCESS') {
         if (res.data.status.toLowerCase() === "failure" && res.data.message === messages.etagFailMsg) {
      appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.etagFailMsg, type : "error",  time: new Date()}})
      } else {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.failedOperationUpdate.replace('component', 'ECS/ALS data'), type : "error", time: new Date()}})
      }  
    }
      else if(id === 'PDMeta') {
       appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.editPDData, type : "success", class: 'successType', time: new Date()}})
      } else if(id === 'FolderOID') {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.folderOIDupdated, type : "success", class: 'successType', time: new Date()}})
      } else if(id === 'FormOID') {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.formOIDupdated, type : "success", class: 'successType', time: new Date()}})
      } else if (id === 'EcsMeta') {
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.editEcsmetaData, type : "success", class: 'successType', time: new Date()}})
      } 
      _data['_etag'] = res.data.etag[0]['_etag'];
      data['_etag'] = res.data.etag[0]['_etag'];
      console.log("in selected study crf popup.js etag",_data['_etag'],res.data.etag);
      })
  }

  const handleALSEdit = (value) => {
    setrecomendedModalData(data)
  }
  const openPopUp1 = () => {
   // console.log("indexx ", indexx, cartdata, data)
    editData1(data);
    let cartLabel = appState.cart_label.filter(cl=>cl.label_id=== data.cart_label_id);
    if(cartLabel.length > 0 ) {
      setLabelStatus(cartLabel[0].label_status);

    }
  }
  const handleOpen = () => {
    let dom = document.getElementsByClassName('close');
    if(dom.length > 0){
      dom[0].click();
    }
    setisopen(true)
       setTimeout(() => {
        popUpRef.current.scrollIntoView({ behavior: "smooth" });
      }, 1000);
  }

  const handleCommentsProp = (data) => {
    handleComments([...data])
  }

  const checkZindex = () => {
    let zindex = '';
    if (indexx === 0)
      return zindex = "6";
    else
      return zindex = "2";

  }

  const checkMargin = () => {
    let marginLeft;
    if (indexx === 0)
      return marginLeft = "7%";
    else
      return marginLeft = "10%";

  }
  let panes = [];
if(data.cart_source === "custom") {
   panes = [
    {
      menuItem: 'ECS MetaData',
      render: () => <StyledTab.Pane  attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }} > <MetaData handleECSEdit={handleECSEdit} ecsmetadata={data.preview_data} saveEditECSData={saveEditECSData} role = {role} data={data}
      updateComments={updateComments}/> </StyledTab.Pane>,
    },
    {
      menuItem: 'Comments',
      render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none" }}> <Comments comments={'studyModalData'} data={data} protocolStudyCode={'protocolStudyCode'} handleCommentsProp={handleCommentsProp} updateComments={updateComments} role = {role} labelStatus = {labelStatus}/> </StyledTab.Pane>,
    }

  ]
} else {
   panes = [
    {
      menuItem: 'ECS MetaData',
      render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }} > <MetaData handleECSEdit={handleECSEdit} ecsmetadata={data.preview_data} saveEditECSData={saveEditECSData} role = {role} data={data}
      updateComments={updateComments}/> </StyledTab.Pane>,
    },
    {
      menuItem: 'ALS MetaData',
      render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none", "border": "0px", "padding": "0px" }}> {
        data.item_type === "check" ? <ALSMetaData alsmetadata={data.preview_data} handleALSEdit={handleALSEdit} studycode={data.study_code} saveEditECSData={saveEditECSData} compatiblilityData={data.compatibility} data={data} role  = {role}/> :
          <ALSMetaDataDerivation alsmetadata={data.preview_data} handleALSEdit={handleALSEdit} studycode={data.study_code} saveEditECSData={saveEditECSData} data={data} compatiblilityData={data.compatibility} role = {role}/>
      }  </StyledTab.Pane>,
    },
    {
      menuItem: 'Comments',
      render: () => <StyledTab.Pane attached={false} style={{ 'borderRadius': '0px', "boxShadow": "none" }}> <Comments comments={'studyModalData'} data={data} protocolStudyCode={'protocolStudyCode'} handleCommentsProp={handleCommentsProp} updateComments={updateComments} role = {role} labelStatus = {labelStatus}/> </StyledTab.Pane>,
    }

  ]
}


  return (
    <>
      <StyledPopUp
        trigger={indexx === 0 ?
          <div onClick={ openPopUp1} style = {{marginRight : "7px"}}><img src={eye_outline} width= {flag === 0 ? "30px":"20px"} style={{ cursor: "pointer" }} /></div>
            : <div style = {{marginRight : "7px", "position":"relative"}}><img  style={{cursor: "pointer"}} onClick={ openPopUp1} width= {flag === 0 ? "29px":"19px"} src = {comment_outline} /> <sup style={{ 'fontSize': '10px', 'top': '-5px', 'right': '0px', 'position': 'absolute', "color": "#0e6ee0" }}>{from == "cart"?appState.ecs_data&&appState.ecs_data.length>0&&appState.ecs_data.filter(ec=>ec.id===data.id)[0]["cumulative_comment_count"]:typeof data.cumulative_comment_count != 'undefined' ? data.cumulative_comment_count : 0}</sup></div>   
          }
        content={
          <div style={{width:'41vw',scrollMargin:'100px'}} ref={popUpRef}>
          <TopBorderedgrid style={{'margin':'0px', 'boxShadow':'none'}}>
            <StyledBackground style={{ borderBottom: "0.5px  #0460a9 solid" }}>
              <Grid.Row style={{ display: "flex", justifyContent: "space-between" }}>
                <div style = {{width: '400px'}}>
                <ECSTitle>{data.cart_source === 'custom' && data.CheckName === ''?'Custom Edit Check': (data.item_type === "check" ? data.CheckName : data.DerivationName)}</ECSTitle>
                </div>
                <CloseButton name="close" className="closepopup" size="small" circular onClick={() => closeForm()} />
              </Grid.Row>
              <Grid.Row style={{ padding: "0 0 17px 0" }}>
                <PreviewTitle>{data.item_type === "check" ? "Edit Check" : "Derivation"}</PreviewTitle>
              </Grid.Row>
            </StyledBackground>
          </TopBorderedgrid>

          <div style={{ width: "100%", 'padding':'0px', 'height':'70vh', 'overflowY':'auto', overflowX:'hidden'}}>
          <Grid style={{ 'margin':'0px'}}>
            <Grid.Row style={{  display: "flex", justifyContent: "space-between" }}>
              <Grid.Column width="16" >
                <StyledTab
                  menu={{
                    secondary: true,
                    pointing: true,
                    color: "blue",
                    style: { width: "100%", borderBottom: "none" }
                  }}
                  panes={panes}
                  style={{ 'width': '100%' }}
                  defaultActiveIndex={indexx}
                >
                </StyledTab>
              </Grid.Column>
            </Grid.Row>
          </Grid>
        </div>
        </div>
        }
        openOnTriggerClick
        position="right center"
        size="large"
        on="click"
        open={isopen}
        onOpen={handleOpen}
        style={{ marginLeft: "8%", zIndex: "2", top: "80px", padding:'0px' }}
      />
    </>

  )
}