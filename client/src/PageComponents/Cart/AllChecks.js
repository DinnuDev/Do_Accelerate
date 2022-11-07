import React, { useState, useEffect , useContext} from 'react';
import styled from "styled-components";
import {
  Card,
  Icon,
  Grid,
  Dropdown,
  Segment,
  GridColumn,
  GridRow,
  Popup,
  Button
} from "semantic-ui-react";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  SRHeadingOneWarning,
  SRWarningHeadingDesc,
  SRWarningHeadingTwo,
  SRWarnings, SRErrors
} from "../../Components/Headings/headings";
import SelectedStudyCRFPopup from '../EditChecks/SelectedStudyCRFPopup';
import StudyRecommPaginate from '../StudyRecommendationPage/StudyRecommPaginate';
import Icondelete from '../../Components/DeleteConfirm/DeleteConfirm';
import { deleteECSSelectedScreens } from "../../Services/ECSServices";
import { AppContext } from '../../Store/AppContext'
import Roles from '../../Utils/Roles.json';
import messages from '../../Utils/messages.json';

const CCBtn = styled(Button)`
   &&&& {
        width:160px;
        margin-top: 5px;
        margin-left: -25px;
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

const UserDesc = styled.div`
text-align: left;
font-size: 1rem;
font-weight: bold;
font-family: Segoe UI Semibold;
letter-spacing: 0px;
//color: #657280;
color : #00;
opacity: 1;
word-break: break-all;
`;
const StyledAddIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;

  &:hover {
    background: #0460a9;
    color: white;
  }
`;
const SRSegment = styled(Segment)`
&&&&{
    border-radius: 0px;
    box-shadow: none;
   // padding:0px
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
    top: 40%;
   }

&:hover{
    background: #BCE0FD !important;
    border-left: 5px solid #0460A9 !important;
    border-top: 1px solid #5291DD ;
    border-bottom: 1px solid #5291DD;
    border-right: 1px solid #5291DD;
}
`;
function AllChecks(props) {
  //console.log('props',props.currentPosts)
  const { appState, appDispatch } = useContext(AppContext);
  const [closePopup, setClosePopup] = useState(false);
  const [flag, setFlag] = useState(0);
  const [newWidth, setNewWidth] = useState(false);
  const [callingChecksInfo,setCallingChecksInfo] = useState({})
  const [callingChecksCFs, setCallingChecksCFs] = useState([])
  const [CCBtnClicked,setCCBtnClicked] = useState(false)
  const editData = (data) => {
    props.setdiv(data)
    // setNewWidth(false);
    let flagNew = 0;
    setFlag(flagNew);
  }

  const editData1 = (data) => {
  
    props.setdiv1(data)
    // setNewWidth(true);
    let flagNew = 1;
    setFlag(flagNew);
  }

  const paginate = pageNumber => {
    //setCurrentPage(pageNumber);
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
   const fetchCallingChecksInfo = (check) => {
    let customFunctions = Object.keys(check);
    let checkDataforCF = {};
    console.log("custom functions", customFunctions);
    setCallingChecksCFs(customFunctions);
    let checkNames =  appState.ecs_data.map(cp => cp.CheckName);
    console.log("check names in cart",checkNames);
    customFunctions.map((CF,index) => {
      let checkData =  check[CF];
      checkData.map(checkItem => {
           if(checkItem.is_shoppable !== false && checkNames.includes(checkItem.CheckName)) {
             checkItem.inCart = true;
           } else if(checkItem.is_shoppable !== false && !checkNames.includes(checkItem.CheckName)) {
              checkItem.inCart = false;
           } else {
             checkItem.inCart = "";
           }
           
      });
       checkDataforCF[CF] = checkData;
    });
    
    console.log("custom functions map",checkDataforCF);
    setCallingChecksInfo(checkDataforCF);
    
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
       console.log("total checks",totalChecks);
   }
   let uniqueChecks = [...new Set(totalChecks)];
   return uniqueChecks.length;
 }
 const resetCallingChecks = () => {
    appState.ecs_data.map((post,i) => {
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
  
  appState.ecs_data.map((post,i) => {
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
          console.log("classes array",classes);
          let selectedIndex = classes.indexOf("selected");
          console.log("selected index",selectedIndex)
          classes.splice(selectedIndex,1);
          console.log("splice after classes",classes);
          ccbtnId.className = classes.join(" ");
        } else {
          ccbtnId.className = ccbtnId.className+" selected";
        }

       if(callingChecksDiv.style.display === 'inline'){
         callingChecksDiv.style.display = 'none';
       } else {
         callingChecksDiv.style.display = 'inline';
       }
      }
  })
   fetchCallingChecksInfo(check.calling_checks);
 }


  useEffect(() => {
    //setEcsCart(props.data)
    // console.log("allchecks", props.data)
    // console.log("props.countArray", props.countArray);
    // let newArray = []
    // ecscart.map(item => {
    //   let name = item.item_type === "check" ? item.CheckName : item.DerivationName;
    //   let findItem = newArray.find(elem => {
    //     return elem.CheckName === name && elem.FormOID === item.FormOID
    //   })
    //   if (findItem == undefined) {
    //      newArray.push(item)
    //   }else{
    //     item.isduplicate = true
    //   }
     
    // });
    // setEcsCart(ecscart);

  },[appState.ecs_data])

  const handleRemove = (value, index) => {
    resetCallingChecks();
    let ispagination=false
    if(appState.ecs_data.length===1){
     ispagination=true
    }
    props.deleteCartItem(value, index,ispagination)
    
    // let arrayOne = props.data.filter((item) => item.id !== value.id);
    // setEcsCart([...arrayOne]);
    // let studyCode = appState.studyCode != undefined ? appState.studyCode : appdata.studyCode
    // deleteECSSelectedScreens(studyCode, value.id).then(res => {
    //   props.deleteCartItem(arrayOne);
    //   appDispatch({ type: "ECSAllCartCountRemove", payload: 1 })
    // })
  };
  // const checkSourceFolderOID = (item) => {
  //   let _toreturn = false;
  //   if (typeof item.preview_data.after_selection !== 'undefined' && item.preview_data.after_selection != [] && typeof item.preview_data.after_selection.source_folder_oid !== 'undefined' &&
  //     item.preview_data.after_selection.source_folder_oid.length > 0) {
  //     _toreturn = true
  //   }
  //   if (typeof item.preview_data.after_selection !== 'undefined' && typeof item.preview_data.after_selection.source_folder_oid !== 'undefined' && item.preview_data.after_selection.source_folder_oid.length > 0) {
  //     item.preview_data.after_selection.source_folder_oid.map(item => {
  //       if (typeof item.isUseradded !== 'undefined') {
  //         _toreturn = false
  //       }
  //     })
  //   }

  //   return _toreturn;
  // }
    const checkSourceFolderOID = (item) => {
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
    console.log("check steps", count , csCount);
    console.log("check actions", count1, caCount);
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

  const checkBorder = (details) => {
    let border = '';
    if (typeof details.cart_source != 'undefined' && details.cart_source === 'custom') {
      return border = '';
  } else{
    if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
    && (details.item_type === "check" || details.item_type === "derivation"))
    return border = 'solid #FDA42F 0.5px';
  if ((details.compatibility.ActionType === "compatible" || details.compatibility.FieldOID === "compatible" || details.compatibility.FormOID === "compatible")
    && details.item_type === "derivation")
    return border = 'solid #CFE4F8 0.5px';
  if ((details.compatibility.ActionType === "compatible" || details.compatibility.FieldOID === "compatible" || details.compatibility.FormOID === "compatible")
    && details.item_type === "check")
    return border = '';
  }
    
     
    // return border;
  }

  const checkBackground = (details) => {
    let background = '';
    if (typeof details.cart_source != 'undefined' && details.cart_source === 'custom') {
      return background = '#c6c6c6';
    }else{
      if ((details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")
      && (details.item_type === "check" || details.item_type === "derivation"))
      return background = '#FCF9F2';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "derivation")
      return background = '#E5EFF8';
    if ((details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")
      && details.item_type === "check")
      return background = '';
    }
    
    
  }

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

  return (
    <div
      style={
        newWidth === true
          ? { width: "50%" }
          : { width: "100%" }
      }
    >
      <Card fluid style={{ boxShadow: 'none' }}>
        <Card.Content style={{ width: "100%"}}>
          {appState.ecs_data.length > 0 ? appState.ecs_data.map((details, index) => (
            <SRSegment style={{
              border: checkBorder(details), background: checkBackground(details),
              borderLeft: checkBorderLeft(details)
            }} className={(typeof details.ishiglight != 'undefined' && details.ishiglight) ?  "selected" : ""}>
              <div>
                <Grid padded>
               
                  <GridRow style={{ margin: "0 0 -25px 15px" }}><SRWarningHeadingDesc>{details.Formname_oid}</SRWarningHeadingDesc></GridRow>
                
                  <Grid.Row>
                 
                  

                    <GridColumn width={flag === 0 ? 4 : 7} style={{ display: "flex" ,'float': 'left', 'wordBreak': 'break-all'}}>
                      {/* for incompatible checks */}
                      {
                        (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible") && (details.item_type === "check" || details.item_type === "derivation") ?
                          (
                           <div>
                              <SRHeadingOne>{details.item_type === "check" ? details.CheckName : details.DerivationName}</SRHeadingOne>
                                <SRWarningHeadingDesc>Protocol Version: {typeof details.study_version != 'undefined' ? details.study_version :"" }
                                 
                                  {details.logline === true ? ' | Logline Check' : ''}
                                  {typeof details.cart_label_name != 'undefined' ? ` |  ${details.cart_label_name}`  : null}
                                  </SRWarningHeadingDesc>
                                  </div>
                              
                             
                            
                          )
                          : ""
                      }

                      {/* for correct derivations */}
                      {(details.item_type === "derivation" &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                        (
                           <div>
                            <SRHeadingOne>{details.item_type === "check" ? details.CheckName : details.DerivationName}</SRHeadingOne>
                              <SRWarningHeadingDesc>Protocol Version: {typeof details.study_version != 'undefined' ? details.study_version :"" }
                              
                                {details.logline === true ? ' | Logline Check' : ''}
                                {typeof details.cart_label_name != 'undefined' ? ` |  ${details.cart_label_name}`  : null}</SRWarningHeadingDesc></div>
                            
                        )
                        : ""
                      }

                      {/* for correct check */}
                      {(details.item_type === "check" &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                        (
                          <div>
                              <SRHeadingOne>{details.item_type === "check" ? details.CheckName : details.DerivationName}</SRHeadingOne>
                              <SRWarningHeadingDesc>Protocol Version: {typeof details.study_version != 'undefined' ? details.study_version :"" }
                                  
                                {details.logline === true ? ' | Logline Check' : ''}
                                {typeof details.cart_label_name != 'undefined' ? ` |  ${details.cart_label_name}`  : null}</SRWarningHeadingDesc></div>
                            
                     
                        )
                        : ""
                      }
                    </GridColumn>

                     <GridColumn width={flag === 0 ? 2 : 3} style={{ display: "flex" }}>
                      {/* for incompatible checks */}
                      {
                        (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible") && (details.item_type === "check" || details.item_type === "derivation") ?
                          (
                        
                             
                              <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%', marginBottom: '15px' }}>
                                <SRHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                }</SRHeadingDesc>
                                {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0) ? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                             </div>
                         
                          )
                          : ""
                      }

                      {/* for correct derivations */}
                      {(details.item_type === "derivation" &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                        (
                          
                           
                            <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%', marginBottom: '15px' }}>
                               
                                <SRHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                }</SRHeadingDesc>
                              {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0) ? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                             </div>
                         
                        )
                        : ""
                      }

                      {/* for correct check */}
                      {(details.item_type === "check" &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible")) ?
                        (
                          
                           
                             <div style={{ 'width': '25%', 'float': 'left', 'marginLeft': '2%', marginBottom: '15px' }}>
                               
                                <SRHeadingDesc>{details.cart_source === "custom" ? "Custom Check" : <span>{details.source_type === "ALS" ? details.parent_study_code : "Global Library"}</span>
                                }</SRHeadingDesc>
                               {details.cart_source === "custom" ? "" : ((details.calling_checks && (Object.keys(details.calling_checks).length > 0) && getCallingChecksCount(details)>0) ? <CCBtn id={'CCBtn'+index} onClick={() => {showCallingChecks(details,index)}}>{getCallingChecksCount(details)} Associated Checks</CCBtn> : "")}
                             </div>
                           
                        
                        )
                        : ""
                      }
                    </GridColumn>


                    {
                      flag === 0 &&
                      <GridColumn width={flag === 0 ? 2 : 2} style={{ wordBreak: "break-all" }}>
                      {((details.item_type === "check" || details.item_type === "derivation") &&
                        (details.compatibility.ActionType !== "compatible" || details.compatibility.FieldOID !== "compatible" || details.compatibility.FormOID !== "compatible")) ?
                        <SRHeadingTwo>{typeof details.FieldOID != 'undefined' ? details.FieldOID.map((items, index) => {
                          return (<span key={index} data-tooltip={details.PreText}>{items}</span>)
                        }) : details.FieldOID}</SRHeadingTwo>
                        : ""}

                      {(details.item_type === "derivation") &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                        <SRHeadingTwo>{typeof details.FieldOID != 'undefined' ? details.FieldOID.map((items, index) => {
                          return (<span key={index} data-tooltip={details.PreText}>{items}</span>)
                        }) : details.FieldOID}</SRHeadingTwo>

                        : ""}

                      {(details.item_type === "check") &&
                        (details.compatibility.ActionType === "compatible" && details.compatibility.FieldOID === "compatible" && details.compatibility.FormOID === "compatible") ?
                        <SRHeadingTwo>{details.FieldOID.map((items, index) => {
                          return (<span key={index} data-tooltip={details.PreText}>{items}</span>)
                        })}</SRHeadingTwo>
                        : ""}
                    </GridColumn>
                    }
                    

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
                        width={flag === 0 ? 2 : 4}
                        floated="right"
                        style={{
                          display: "flex",
                          justifyContent: "space-evenly",
                        }}
                      >
                        <SelectedStudyCRFPopup flag = {flag} role = {props.role} editData={editData} editData1={editData1} color={"#0460a9"} indexx={details.cart_source === 'custom'?1:2} data={details} countArray={props.countArray} ecscartcount={props.ecscartcount} from="cart" />
                        <SelectedStudyCRFPopup flag = {flag} role = {props.role} editData={editData} editData1={editData1} color={"#0460a9"} indexx={0} data={details} countArray={props.countArray} ecscartcount={props.ecscartcount} from="cart" />
                        {(props.role === Roles.RoleOptions[0].value) && appState.cart_label_id.length!=0 ?<Icondelete
                          flag = {flag}
                          width = "undefined"
                          content="Confirm Delete?"
                          name="minus"
                          handleDeleteCB={() => handleRemove(details, index)}
                        />: ''}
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
                          <SelectedStudyCRFPopup flag = {flag} role = {props.role} editData={editData} editData1={editData1} color={"#0460a9"} indexx={2} data={details} countArray={props.countArray} ecscartcount={props.ecscartcount} from="cart" />
                          <SelectedStudyCRFPopup flag = {flag} role = {props.role} editData={editData} editData1={editData1} color={"#0460a9"} data={details} countArray={props.countArray} ecscartcount={props.ecscartcount} from="cart" />
                          {(props.role === Roles.RoleOptions[0].value) && appState.cart_label_id.length!=0 ?<StyledAddIcon
                            name="minus"
                            size="small"
                            circular
                            onClick={() => handleRemove(details, index)}
                          />: ''}
                        </span>

                      </GridColumn>
                        

                    </>
                    )}
                  </Grid.Row>
                  <Grid.Row style={{paddingBottom:'0px'}}>
                    <GridColumn width={16}>
                        <div style={{ display: "inline-block" }}>
                       

                          {details.cart_source !== "custom" && details.compatibility.ActionType !== "compatible" ?
                            <SRWarnings  >{messages.incompatibleCheckAction}</SRWarnings>
                            : ""}
                          { details.cart_source !== "custom" && details.compatibility.FormOID !== "compatible" ?
                            <SRWarnings  >{messages.formoidMismatch}</SRWarnings>
                            : ""}
                          { details.cart_source !== "custom" &&details.compatibility.FieldOID !== "compatible" ?
                            <SRWarnings  >{messages.fieldoidMismatch}</SRWarnings>
                            : ""}
                          {checkSourceFolderOID(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                            <SRErrors  >{messages.dropdowncheckfolderoid}</SRErrors>
                            : ""}
                          
                          {checkFormLength(details) && details.compatibility.FieldOID == "compatible" && details.compatibility.ActionType == "compatible" && details.compatibility.FormOID == "compatible" ?
                            <SRErrors>{messages.dropdowncheckformoid}</SRErrors>
                            : ""}
                            { typeof details.isduplicate != 'undefined' && details.isduplicate ? <SRErrors>{messages.duplicatecheckname}</SRErrors>: null}
                          
                        </div>
                      </GridColumn>
                  </Grid.Row>
                </Grid>
              </div>
            </SRSegment>
          )) : <Grid.Row style={{ textAlign: "center", padding: "inherit" }} ><b>{messages.crfMessage}</b></Grid.Row>}
          {
            /**
             *    <Grid.Row>
            <Grid.Column>
              <StudyRecommPaginate postsPerPage={postsPerPage} totalPosts={ecscart.length} paginate={paginate} />
            </Grid.Column>
          </Grid.Row>
             */
          }
       

        </Card.Content></Card>

    </div>
  );
}

export { AllChecks };
