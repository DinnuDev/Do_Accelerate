import React, { useContext, useEffect, useState, useRef } from "react";
import { Icon, Menu, Dropdown, MenuItem, Grid, DropdownMenu, Popup } from "semantic-ui-react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Cart from "../../Assets/img/Cart.svg";
import CartDisable from "../../Assets/img/CartDisable.svg";
import Dashboard from "../../Assets/img/Dashboard.svg";
import StudyRecommendation from "../../Assets/img/Study Recommendation..svg";
import CRF from "../../Assets/img/CRF.svg";
import EditChecks from "../../Assets/img/Edit checks.svg";
import ManualRCheck from "../../Assets/img/Manual r check.svg";
import RuleFiles from "../../Assets/img/Rule files.svg";
import DTS from "../../Assets/img/DTS.svg";
import DisableDTS from "../../Assets/img/DisableDTS.svg";
import CRFDisable from "../../Assets/img/CRFDisable.svg";
import ECSDisable from "../../Assets/img/ECSDisable.svg";
import DashboardDisable from "../../Assets/img/DashboardDisable.svg";
import StudyRecomDisable from "../../Assets/img/StudyRecomDisable.svg";
import ManualRevDisable from "../../Assets/img/ManulaRevDisable.svg";
import RulesFileDisable from "../../Assets/img/RulesFileDisable.svg";
import { Content } from "../../Components/Typography/Typography";
import { AppContext } from "../../Store/AppContext";
import { retiveCartDetails, getcommentAndCartCount, getPreviewResults } from '../../Services/ECSServices'
import Roles from '../../Utils/Roles.json';
import ic_chat_bubble_outline_24 from "../../Assets/img/ic_chat_bubble_outline_24.svg"
import ic_shopping_cart_24 from "../../Assets/img/ic_shopping_cart_24.svg";
import messages from '../../Utils/messages.json';
import { groupBy } from 'lodash';
const MenuText = styled.span`
   {
    &&&& {
      font-size: 0.8rem;
      display: block;
      font-family : Segoe UI Semibold;
    }
  }
`;

const DropdownTextECS = styled.div`
  &&&& {
    font-size: 0.95rem;
    display: block;
    text-align: left;
    width: 240px;
    white-space: break-spaces;
    color: black;
    font-family : Segoe UI Semibold;
  }
`;

const IconDiv = styled.div`
color:#EC9A1E;
`;
const StyledGreyDiv = styled.div`
  width: 100%;
  wordBreak: normal;
  whiteSpace: break-spaces;
  fontSize: 14px;
  color:#d5cdcd;
`;
const StyledDiv = styled.div`
  width: 100%;
  wordBreak: normal;
  whiteSpace: break-spaces;
  fontSize: 14px;
`;
const SelectedDiv = styled.div`
  width:100%;
  wordBreak: normal;
  whiteSpace: break-spaces;
  fontSize: 14px;
  color : #0460A9
`;
const StyledDropdown = styled(Dropdown)`
  &&&& {
    color: black;
    font-size: 0.8rem;
    z-index: 8;
    position: relative;
    border-bottom: 1px solid black; 
    padding-bottom:1.5em
  }
    //  &&&&& :hover {
    //         background-color : #3C9BE6;
    //         //border-left : 3px solid #0460A9;
    //     }
`;


const StyledMenu = styled(Menu)`
  position: fixed;
  left: 5px;
  z-index: 8;
  padding-top:60px;
  height: -webkit-fill-available;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding-top: 93px;
  top: 0;
  bottom:0;
  &.blueMenu {
  }
  &.ui.labeled.icon.menu .item{
    border-radius:0!important
  }
  &.ui.secondary.inverted.menu .active.item{
    // line-height: 0;
    //background: lightgrey;
  }
   &&&&& :hover {
           // background-color : ${props=>props.ishover?"red":''}
            //border-left : 3px solid #0460A9;
        }
`;

const CRFDropDown = styled(DropdownMenu)`{
  &&&&&&&& {  
    overflow-y: auto;
    height: 60vh;
    overflow-x: hidden;
  }
  

}`;
// const CornerIcon= styled(Icon)`
// width:1%;
// height:1%;
// `;
const Notification = styled.div`{
  //background-color: #555;
  color: #0460a9;
  text-decoration: none;
  //padding: 15px 26px;
  position: relative;
  display: inline-block;
  border-radius: 2px;
  cursor:pointer;
  margin: 1px 4px;
}`
const StyleBadge = styled.div` {
// border-radius: 50%;
padding: 7px 3px;
// background: #fff;
// border: 1px solid #0460a9;
color: #0460a9;
font-size: 70%;
line-height: 0px;
position: absolute;
top: -12px;
right: -9px;
}`

const Badge = styled.div`{
  position: absolute;
  top: -13px;
  right: 0;
  //padding: 5px 10px;
  border-radius: 50%;
  //background-color: red;
  color: #0460a9;
  font-size: 12px;
}
}`;
const DtsDiv = styled.div`
  width: 100%;
  wordBreak: normal;
  whiteSpace: break-spaces;
  font-size: 16px;
  color : #0460a9
`;
const LeftSideBar = (props) => {
  const { appState, appDispatch } = useContext(AppContext);
  const [crfMenu, setCRF] = useState([]);
  const [noncrfMenu , setNCRF] = useState([]);
  const [studyCode, setStudyCode] = useState('');
  const [dashBoardPath, setDBPath] = useState('');
  const [studyRecommendatioPath, setSRPath] = useState('');
  const [cartPath, setCartPath] = useState('');
  const [ecsMenuData, setecsMenuData] = useState('');
  //const appdata = JSON.parse(localStorage.getItem('ecsdata'));
  const [currentPage, setcurrentPage] = useState('');
  const [ecsMenu,setECS] = useState([]);
  const [dtsDomain,setdtsdomain] = useState([])
  //console.log("appdata--", appdata)
  const formToString = (studyCode, id) => {
    return `/crf/${studyCode}/${id}`;
  }
 const dtsformToString = (studyCode, id) => {
    return `/dts/${studyCode}/${id}`;
  }
  const sortbyalphabeticorder=(a,b)=>{
    a=a.toLowerCase();
    b=b.toLowerCase();
    return (a<b)?-1:(a>b)?1:0;
  }
  const contextRef = useRef();
  // const setECSContextToApp = (studyCode, parentstudy, oid, formname, assessmentid, cartSource, cartid, comments, cart, id) => {
  //   let parentCode = (cartSource == "custom" ? "Custom" : parentstudy)
  //   appDispatch({ type: 'ECSPageCountAddPage', payload: { 'page_cmt_count': comments, 'page_cart_count': cart } })
  //   appDispatch({ type: 'ecs_data', payload: { 'studyCode': studyCode, 'parentstudy': parentCode, 'formoid': oid, 'formName': formname, "assessmentid": assessmentid , "cartid":cartid, 'id':id} });
  //   //localStorage.setItem('ecsdata', JSON.stringify({ 'studyCode': studyCode, 'parentstudy': parentCode, 'formoid': oid, 'formName': formname, "assessmentid": assessmentid ,"cartid":cartid , 'id':id}))
  //   setcurrentPage(appState.isactivepage)
  // }
  const setECSContextToApp = (studyCode, parentstudy, cartSource, oid, formname, assessmentid, cartid, comments, cart) => {
    let parentCode = (cartSource == "custom" ? "Custom" : parentstudy)
     appDispatch({ type: 'ECSPageCountAddPage', payload: { 'page_cmt_count': comments, 'page_cart_count': cart } })
     appDispatch({ type: 'ecs_data', payload: { 
       'studyCode': studyCode, 
       'parentstudy': parentCode,
       'Form_study_code': parentCode,
       'formoid': oid, 
       'FormOID': oid,
       'formName': formname, 
       'DraftFormName':formname,
       "assessmentid": assessmentid , 
       "cartid":cartid, 'id':cartid
      } });
     //localStorage.setItem('ecsdata', JSON.stringify({ 'studyCode': studyCode, 'parentstudy': parentCode, 'formoid': oid, 'formName': formname, "assessmentid": assessmentid ,"cartid":cartid , 'id':id}))
     setcurrentPage(appState.isactivepage)
   }
  const convertECSurl = (studyCode, parentstudy, cartSource, cartid) => {
    let parentCode = (cartSource == "custom" ? "Custom" : parentstudy)
    return `/ecs/${studyCode}/${parentCode}/${cartid}`;
  }
  useEffect(() => {
     let displaynone=document.getElementsByClassName('disabled icon')
    if(displaynone && displaynone.length){
      for(let i=0;i<=displaynone.length-1;i++){
        displaynone[i].style.display="none"
      }
    }
    if ((appState && appState.crf && appState.crf !== crfMenu)) {
      let data = appState.crf.filter(
        (assessment) => assessment.assessment_type === "CRF"
      );
      // let filteredData = data.filter(crf =>
      //   (crf["name"].replace(/ +/g, "").toLowerCase() !== "Primary ID".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Informed Consent".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Demography".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Subject Status".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Disposition".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Visit date".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "eSAE forms".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Inclusion/Exclusion Criteria".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Assessments".replace(/ +/g, "").toLowerCase() &&
      //     crf["name"].replace(/ +/g, "").toLowerCase() !== "Unscheduled visit date".replace(/ +/g, "").toLowerCase()
      //   )
      // )
      setCRF([...data.sort((a, b) => a["ordinal"] - b["ordinal"])]);
      setStudyCode(appState.studyCode)
      setDBPath("/dashboard/" + appState.studyCode)
      setSRPath("/study-recommendation/" + appState.studyCode)
      setCartPath("/cart/" + appState.studyCode)

    }
   if ((appState && appState.noncrf && appState.noncrf !== noncrfMenu)) {
      let data = appState.noncrf.filter(
        (assessment) => assessment.assessment_type === "NCRF"
      );
      setNCRF([...data.sort((a, b) => a["ordinal"] - b["ordinal"])]);
      let domainslist=[];
      let domainarray=[];
      appState.noncrf.filter(
        (assessment) => assessment.assessment_type === "NCRF"
      ).map((assessment)=>{
        if(typeof assessment.domains !=='undefined' && assessment.domains.length>0 ){
      assessment.domains.map((d)=>{
        domainarray.push(d)
      })
        }
      })
      let domainsgroupbyobject=groupBy(domainarray,(o=>o.split(",")[0]))
      for(let key in domainsgroupbyobject){
      if(domainsgroupbyobject[key].length===1){
           if(domainsgroupbyobject[key][0].split(',').length>1){
           domainslist.push({
                    domain:key,
                    labels:[domainsgroupbyobject[key][0].split(',')[1]],
                    id:key,
                    labeltext:domainsgroupbyobject[key][0].split(',')[1]
               })
           }else{
              domainslist.push({
                    domain:key,
                    labels:[],
                    id:key,
                    labeltext:''
               })
           }  
      }else{
         let labelsarray=[]
         let labeltextstring=''
         domainsgroupbyobject[key].sort((a, b) => sortbyalphabeticorder(a,b)).map((d,index)=>{
           let include=labelsarray.includes(d,index)
           if(include===false && d.split(",").length>1){
             labelsarray.push(d.split(",")[1])
             if(domainsgroupbyobject[key].length-1===index){
              labeltextstring=labeltextstring+d.split(",")[1]
             }else{
             labeltextstring=labeltextstring+d.split(",")[1]+','
             }
           }  
            })
        domainslist.push({
             domain:key,
             labels:labelsarray,
             id:key,
             labeltext:labeltextstring
             })      
      }
      }
      console.log("alpha",domainslist.sort((a, b) => sortbyalphabeticorder(a.domain,b.domain)))
      setdtsdomain([...domainslist.sort((a, b) => sortbyalphabeticorder(a.domain,b.domain))])      
    }
    if((appState && appState.crf && appState.ecscountdata && appState.ecscountdata !== ecsMenu)){
        let crfdata = appState.crf.filter(
        (assessment) => assessment.assessment_type === "CRF"
         ).sort((a, b) => a["ordinal"] - b["ordinal"]);
        let ecsdata=[]
        let crfCartDefault = appState.ecscountdata.filter((ecscount)=>ecscount.assessment_id.length===0)
        ecsdata=crfCartDefault
        let crfCartNonDefault =  appState.ecscountdata.filter((ecscount)=>ecscount.assessment_id.length > 0)
        crfdata.map((crfitem)=>{
          crfCartNonDefault.map((crfcart)=>{
            if(crfitem.id===crfcart.assessment_id){
              ecsdata.push(crfcart)
            }
          })
        })
        setECS([...ecsdata]);
    }

    return () => { };
  }, [appState.crf, appState.crf_count, appState.studyCode ,appState.ecscountdata,appState.noncrf]);

  const formUrl = (path) => {
    return path + studyCode !== '' ? studyCode : "";
  }
 
  const fetchCRFCart = () => {
    let fetchedCount = [];
    let studycode = (typeof appState.studyCode != 'undefined' || appState.studyCode != '') ?  appState.studyCode: '';
    if(typeof appState.isactivepage != 'undefined' &&  appState.isactivepage != currentPage){
      let _data = {
        "data": {
          "study_code": studycode,
          "doc_types": ["cart_items"],
          "cart_type": ["ecs"]
        }
      }
      getcommentAndCartCount(_data).then(res => {
        if (res && res.data) {
          fetchedCount = res.data.results;
          appDispatch({ type: "ECS_Count_data", payload: fetchedCount })
        }
        setcurrentPage(appState.isactivepage)
      })
      // .then(() => {
      //     const retrivedata = {
      //       "study_code": studycode,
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

      //         setecsMenuData(fetchedresults);
      //         appDispatch({type:'ECSDefaultCRFCart', payload: fetchedresults})
      //       }
      //     })
      //     setcurrentPage(appState.isactivepage)
      //   })
        
    }
    // else{
    //   let countdata = appState.ecscountdata;
    //   let crfcart = appState.ecsdefaultcrfcart;
    //   for (let i = 0; i < crfcart.length; i++) {
    //     let curr = crfcart[i];
    //     countdata.find( elem =>{
    //       if(elem.DraftFormName == curr.DraftFormName && elem.FormOID == curr.OID && elem.Form_study_code == curr.parent_study_code){
    //         curr['cmntCount'] = elem.ecs_cmt_count;
    //         curr['cartCount'] = elem.ecs_cart_count;
    //       }
    //     }) 

    //   }
    //   setcurrentPage(appState.isactivepage)
    //   setecsMenuData(crfcart);
    //   appDispatch({type:'ECSDefaultCRFCart', payload: crfcart});
    //  // appDispatch({ type: "ECS_Count_data", payload: countdata })
    // }
    
    setStudyCode(studycode);
    setDBPath("/dashboard/" + studycode)
    setSRPath("/study-recommendation/" + studycode)
    setCartPath("/cart/" + studycode)

  }
  return (
    <StyledMenu
      secondary
      vertical
      animation="overlay"
      icon="labeled"
      inverted
      visible
      className="blueMenu"
      overflow="none"
      
    >
   
      <StyledMenu.Item  style={appState.isactivepage==="Dashboard"?{background:"#3C9BE6",borderLeft: "4px solid #FDFEFE"}:{background:""}}>
      {
        props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value)?
        <Link to={dashBoardPath}>
          <img src={Dashboard} style={{width: "60%"}} />
          <MenuText>Dashboard</MenuText>
        </Link>:
        <>
        <img src={DashboardDisable} style={{width: "60%",cursor:'default'}} />
          <MenuText style={{color:'#9D9D9C', cursor:'default'}}>Dashboard</MenuText>
        </>
      }
        
      </StyledMenu.Item>
      <StyledMenu.Item  style={appState.isactivepage==="SR"?{background:"#3C9BE6" ,marginTop: '-2%',borderLeft: "4px solid #FDFEFE"}:{marginTop: '-2%'}}>
      {
        props && props.role && appState.isStudyDetailsVisitValid && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) ? <Link to={studyRecommendatioPath}>
          <img src={StudyRecommendation} style={{width: "65%"}} />
          <Popup
            trigger={  <MenuText>Study Recom...</MenuText> }
            content='Study Recommendation'
            position='right center'
          />
          {/* <StyledDropdown item text={<div>Study Recom..</div>} icon="disabled" /> */}
        </Link>:
        props.role===Roles.RoleOptions[0].value?
        <>
          <Popup
            trigger={ <img src={StudyRecomDisable} style={{width: "65%",cursor :'default' }} /> }
            content={messages.studydetailsvisitvalidationerror}
            on='click'
            position='right center'
          />        
          <Popup
            trigger={  <MenuText style={{color:'#9D9D9C', cursor:'default'}}>Study Recom...</MenuText> }
            content='Study Recommendation'
            position='right center'
          />
        </>:
        <>
        <img src={StudyRecomDisable} style={{width: "65%",cursor :'default' }} />
           <Popup
            trigger={  <MenuText style={{color:'#9D9D9C', cursor:'default'}}>Study Recom...</MenuText> }
            content='Study Recommendation'
            position='right center'
          />
        </>
       
      }
       
      </StyledMenu.Item>
      
  
      <StyledDropdown style={appState.isactivepage==="CRF"?{background:"#3C9BE6",borderLeft: "4px solid #FDFEFE", cursor:'default'}:{background:""}} item text={props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) && appState.cart_label_id.length && crfMenu && crfMenu.length > 0 && appState.isStudyDetailsVisitValid ? <div style={{paddingTop: '6px'}}><img src={CRF} alt="CRF" style={{width: "50%",  marginBottom: "5px"}} /><br />CRF Screens</div> :
       props.role===Roles.RoleOptions[0].value?
      <div style={{color : '#9D9D9C', cursor:'default'}}>
        <Popup
            trigger={<img src={CRFDisable} alt="CRF" style={{width: "50%",  marginBottom: "5px"}} /> }
            content={messages.studydetailsvisitvalidationerror}
            on='click'
            position='right center'
            style={{left:'10px',top:'10px'}}
          />
       <br />CRF Screens</div>:
       <div style={{color : '#9D9D9C', cursor:'default'}}>
       <img src={CRFDisable} alt="CRF" style={{width: "50%",  marginBottom: "5px"}} />
       <br />CRF Screens</div>

       } icon="disabled">
        <CRFDropDown style={{ top: "-90px" }}>
          {props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) && appState.cart_label_id.length && appState.isStudyDetailsVisitValid && crfMenu && crfMenu.length > 0 ? crfMenu.map(item => {
            return (
              <StyledMenu.Item  key={item.id} style={{ borderBottom: "1px solid #EAEAEA" }}>
                <StyledDropdown.Item>
                  <Link to={formToString(appState.studyCode, item.id)} data-cy="demographics">
                    <DropdownTextECS>
                      <Grid>
                        <Grid.Row>
                          <Grid.Column width={12} textAlign="left" style={{ 'padding': '0px 0px 0px 10px' }}>
                            {
                              item.isSelected ? <SelectedDiv> {item.name} </SelectedDiv> :
                                <StyledDiv>{item.name}</StyledDiv>
                            }

                          </Grid.Column>
                          <Grid.Column width={4} textAlign="right" style={{ 'padding': '0px' }}>
                            
                            <Notification>
                              {/* <Icon
                                flipped="horizontally"
                                name="comment outline"
                                color="blue"
                                size="small"
                              /> */}
                              <img src = {ic_chat_bubble_outline_24} width = "70%"/>
                              <StyleBadge>{item.cmt_count === "" ? 0 : item.cmt_count}</StyleBadge>
                            </Notification>
                            <Notification>
                              <img src = {ic_shopping_cart_24} width = "70%" />
                              {/* <Icon name="cart" color="blue"></Icon> */}
                              <StyleBadge>{item.crf_cart_count === "" ? 0 : item.crf_cart_count}</StyleBadge>
                            </Notification>
                          </Grid.Column>
                        </Grid.Row>
                      </Grid>
                    </DropdownTextECS>
                  </Link>
                </StyledDropdown.Item>
              </StyledMenu.Item>)
          })
            : null
          }
        </CRFDropDown>
      </StyledDropdown>
     
     
      <StyledDropdown  style={appState.isactivepage==="ECS"?{background:"#3C9BE6",borderLeft: "4px solid #FDFEFE", cursor:'default'}:{}}item 
      text={props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) && appState.cart_label_id.length && appState.isStudyDetailsVisitValid ?<div style={{paddingTop:'5px'}} ><img src={EditChecks} alt="ECS" onClick={fetchCRFCart} style={{width: "82%", marginBottom: "5px"}} /><br />ECS</div>:
       props.role===Roles.RoleOptions[0].value?
       <div style={{color : '#9D9D9C', paddingTop:'5px', cursor:'default'}}>   
        <Popup
            trigger={<img src={ECSDisable} alt="CRF" style={{width: "82%",  marginBottom: "5px"}} /> }
            content={messages.studydetailsvisitvalidationerror}
            on='click'
            position='right center'
            style={{left:'10px',top:'10px'}}
          />
        <br />ECS</div>:
        <div style={{color : '#9D9D9C', paddingTop:'5px', cursor:'default'}}> 
        <img src={ECSDisable} alt="CRF" style={{width: "82%",  marginBottom: "5px"}} />
        <br />ECS</div>
    } icon="disabled">
        <CRFDropDown style={{ top: "-90px" }}>
          { appState.isStudyDetailsVisitValid && appState.ecscountdata != 'undefined' && ecsMenu.map((item, index) => {
            return (
              <StyledMenu.Item key={index} style={{ borderBottom: "1px solid #EAEAEA" }}>
                <StyledDropdown.Item>
                  <Link onClick={(event) => { 
                    if(item.assessment_id === '') {
                      event.preventDefault();
                    }
                    setECSContextToApp(appState.studyCode,item.Form_study_code,  item.cart_source, item.FormOID, item.DraftFormName, item.assessment_id, item.cart_item_id, item.ecs_cmt_count, item.ecs_cart_count) }
                  }
                    to={convertECSurl(appState.studyCode, item.Form_study_code, item.cart_source, item.cart_item_id)} data-cy="demographics">
                    <DropdownTextECS>
                      <Grid>
                        <Grid.Row>
                          <Grid.Column width={12} textAlign="left" style={{ 'padding': '0px 0px 0px 10px' }} >
                {item.assessment_id === ''?<StyledGreyDiv>{item.DraftFormName} - {item.FormOID} </StyledGreyDiv>:  <StyledDiv>{item.DraftFormName} - {item.FormOID} </StyledDiv>}
                          </Grid.Column>
                          <Grid.Column width={4} textAlign="right" style={{ 'padding': '0px' }}>
                          {item.assessment_id === ''? <Popup  style = {{borderRadius: '1rem', left: '245px'}} content={messages.menuMsg}  position='left center' trigger={<IconDiv><Icon name= 'warning sign'  size='small' /></IconDiv>} />:
                          <React.Fragment>
                          <Notification>
                              <img src = {ic_chat_bubble_outline_24} width = "70%"/>
                              <Badge>{item.ecs_cmt_count || 0}</Badge>
                            </Notification>
                            <Notification>
                              <img src = {ic_shopping_cart_24} width = "70%" />
                              <Badge>{item.ecs_cart_count || 0}</Badge>
                            </Notification>
                          </React.Fragment>
                         
                          }
                      </Grid.Column>
                        </Grid.Row>
                      </Grid>
                    </DropdownTextECS>
                  </Link>
                </StyledDropdown.Item>
              </StyledMenu.Item>)
          })
          }
        </CRFDropDown>
        {/* <img src={EditChecks} />
          <MenuText>Edit Checks</MenuText>
          <StyledMenu.Item>
          <Link to="/ecs">
            
          </Link> */}
      </StyledDropdown>

       <StyledDropdown style={appState.isactivepage==="DTS"?{background:"#3C9BE6",borderLeft: "4px solid #FDFEFE", cursor:'default'}:{background:""}} item text={props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) && appState.cart_label_id.length && noncrfMenu && noncrfMenu.length > 0 && dtsDomain && dtsDomain.length>0 && appState.isStudyDetailsVisitValid ? <div style={{paddingTop: '6px'}}><img src={DTS} alt="DTS" style={{marginBottom: "5px"}} /><br />DTS</div> :
       props.role===Roles.RoleOptions[0].value?
      <div style={{color : '#9D9D9C', cursor:'default'}}>
        <Popup
            trigger={<img src={DisableDTS} alt="NCRF" style={{marginBottom: "5px"}} /> }
            content={messages.studydetailsvisitvalidationerror}
            on='click'
            position='right center'
            style={{left:'10px',top:'10px'}}
          />
       <br />DTS</div>:
       <div style={{color : '#9D9D9C', cursor:'default'}}>
       <img src={DisableDTS} alt="CRF" style={{marginBottom: "5px"}} />
       <br />DTS</div>

       } icon="disabled">
        <CRFDropDown style={{ top: "-130px" }}>
          {props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value) && appState.cart_label_id.length && appState.isStudyDetailsVisitValid && noncrfMenu && noncrfMenu.length > 0 ? dtsDomain.map(item => {
            return (
              <StyledMenu.Item  key={item.id} style={{ borderBottom: "1px solid #EAEAEA" }}>
                <StyledDropdown.Item>
                  <Link to={dtsformToString(appState.studyCode, item.id)} data-cy="demographics">
                    <DropdownTextECS>
                      <Grid>
                        <Grid.Row style={{paddingBottom:'inherit'}}>
                          <Grid.Column width={12} textAlign="left" style={{ 'padding': '0px 0px 0px 10px' }}>
                            {
                              item.isSelected ? <SelectedDiv style={{fontSize: '15px'}}> {item.domain} </SelectedDiv> :
                                <StyledDiv style={{fontSize: '15px'}}>{item.domain}</StyledDiv>
                            }

                          </Grid.Column>
                        </Grid.Row>
                        <Grid.Row style={{marginTop: 'inherit'}}>
                        <Grid.Column textAlign="left" style={{ 'padding': '0px 0px 0px 5px' }}>
                          {
                           item.labeltext.length<35?
                          <StyledDiv>{item.labeltext}</StyledDiv>:
                          <Popup  style = {{borderRadius: '1rem', left: '245px'}} content={item.labeltext}  position='left center' trigger={
                            <div>{item.labeltext.slice(0,35)}...</div>} />
                        }
                          
                          </Grid.Column>
                           </Grid.Row>
                      </Grid>
                    </DropdownTextECS>
                  </Link>
                </StyledDropdown.Item>
              </StyledMenu.Item>)
          })
            : null
          }
        </CRFDropDown>
      </StyledDropdown>
   

      {/* <StyledMenu.Item>
        <Link to="/study-recommendation">
          <img src={DTS} style={{width: "60%"}} />
          <MenuText style={{ fontSize: "0.8rem" }}>DTS</MenuText>
        </Link>
      </StyledMenu.Item> */}
      <StyledMenu.Item  style={appState.isactivepage==="CART"?{background:"#3C9BE6",marginTop: "-5%",borderLeft: "4px solid #FDFEFE"}:{marginTop: "-5%"}}>
      {
        appState.isStudyDetailsVisitValid ?
        <div >
        <Link to={cartPath}>
          <img src={Cart} style={{width: "60%"}} />
          <MenuText style={{ fontSize: "0.8rem",color:'white' }}>Cart</MenuText>
        </Link>
        </div>
        :<>
           <Popup
            trigger={ <img src={CartDisable} style={{width: "60%",cursor:'default'}} /> }
            content={messages.studydetailsvisitvalidationerror}
            on='click'
            position='right center'
          />
        
          <MenuText style={{color:'#9D9D9C', cursor:'default'}}>Cart</MenuText>
        </>
      }
      
      </StyledMenu.Item>

      {/*
  
           <StyledMenu.Item style={{marginTop: "-10%"}}>
      {false && props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value)?
       <div>
       <Link to="/study-recommendation" >
          <img src={ManualRCheck} style={{width: "60%"}} />
          <Popup
            trigger={   <MenuText style={{color : 'white'}}>Manual Rev...</MenuText> }
            content='Manual Review Checks'
            position='right center'
          />
        </Link></div>  :
        <div >
        <img src={ManualRevDisable} style={{width: "60%"}} />
          <MenuText style={{color:'#9D9D9C'}}>Manual Rev...</MenuText>
          </div>
      } 

        
      </StyledMenu.Item>
      <StyledMenu.Item>
      { false  && props && props.role && (props.role===Roles.RoleOptions[0].value || props.role===Roles.RoleOptions[1].value)?
        <div >
        <Link to="/study-recommendation">
          <img src={RuleFiles} style={{width: "60%"}} />
          <MenuText style={{ fontSize: "0.8rem",color:'white' }}>Rule Files</MenuText>
        </Link>
        </div> :
        <div >
        <img src={RulesFileDisable} style={{width: "60%"}} />
          <MenuText style={{color:'#9D9D9C'}}>Manual Rev...</MenuText>
          </div>
      }
        
      </StyledMenu.Item>
        */}

    
{/*          <StyledDropdown item text={<div><img src={DTS} alt="DTS" style={{marginBottom: "5px"}} /><br />DTS</div>
       } icon="disabled">
        <CRFDropDown style={{ top: "-90px" }}>
              <StyledMenu.Item  style={{ borderBottom: "1px solid #EAEAEA" }}>
                <StyledDropdown.Item>
                  <Link to="/domain">
                    <DropdownTextECS>
                      <Grid>
                        <Grid.Row style={{paddingBottom:'0px'}}>
                          <Grid.Column width={12} textAlign="left" style={{ 'padding': '0px 0px 0px 10px' }}>
                                <DtsDiv>Domain Name</DtsDiv>
                          </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                        <Grid.Column><StyledDiv>Label 1, Label 2</StyledDiv></Grid.Column>
                        </Grid.Row>
                      </Grid>
                    </DropdownTextECS>
                  </Link>
                </StyledDropdown.Item>
              </StyledMenu.Item>
          })
          
        </CRFDropDown>
      </StyledDropdown>*/}
     

       
      
      
        
      
     
    </StyledMenu>
  );
};
export default LeftSideBar;
