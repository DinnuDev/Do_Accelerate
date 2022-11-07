import React, { useState, useEffect, useContext,useRef } from "react";
import styled from "styled-components";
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
  Button,
} from "semantic-ui-react";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo, 
} from "../../Components/Headings/headings";
import { SubHeadings,ComponentTitle } from "../../Components/Typography/Typography";
import mockdata from  "../../Store/Downloads.json";
import { getStudyDetails } from '../../Services/StudyDashBoardServices.js';
import Roles from '../../Utils/Roles.json';
import {getDtsDetails,getquicklink,getglobalquicklink} from '../../Services/DTSServices';
import { AppContext } from '../../Store/AppContext';
import messages from '../../Utils/messages.json';
import { getIsstudydetailsVisitsValid } from '../../Utils/validationservice';
import {fetchCartLabel} from "../../Services/StudyDashBoardServices";
import { groupBy , uniqBy} from 'lodash';
import StudyRecommPaginate from '../StudyRecommendationPage/StudyRecommPaginate'
import dtsalias from './Dtsaliasconfig.json'
import { getSASToken } from '../../Services/UploadProtocolServices'
import envVariable from '../../appSettings.json'
import Environment from '../../config'
import AddModal from './AddModal'
import Icondelete from "../../Components/DeleteConfirm/DeleteConfirm";
import {deletequicklink} from '../../Services/DTSServices';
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
const SlimButton = styled(Button)`
&&{
background: #0460a9;
color: white;
border-radius : 0px;
height : 33px;
margin-bottom: 10px;
}
&&.ui.button:active{
 background: #0460a9;
color: white; 
}
&&.ui.button:hover{
  background: #0460a9;
color: white; 
}
`

const StyleButton = styled(Button)`
&&{
background: #0460a9;
color: white;
border-radius : 0px;
height : 40px;
}
&&.ui.button:active{
 background: #0460a9;
color: white; 
}
&&.ui.button:hover{
  background: #0460a9;
color: white; 
}
`;
const Stylediv = styled(Button)`
&&&{
cursor: pointer;
background-color: white;
border: 1px solid #0460A9;
border : ${props=>props.type==="method"?'1px solid #0460A9':'1px solid black'};
border-radius : 20px;
color: black;
width: max-content;
height: 29px;
text-align: center;
font-size : 13px;
font-family : Segoe UI Semibold;
margin-bottom: 5px;
padding-top: 7px;
}
&&&:hover {
  background-color: #0460a9;
  color:white;
}
`;
const LabelSpan = styled.span`
  font-family : "Segoe UI Semibold";
    background-color: #0460a9;
    color: #fff;
    border-radius: none; 
    display: inline-block;
    padding: 5px;
    margin : 5px 5px 0 0 ;
`;
// const StyledSearch = styled.div`
//     &{
//         margin-right: 0px;
//     }
//     .ui.search .prompt {
//         border: 1px solid #0460a9;
//         height: 25px;
//     }
//     i.icon{
//         color: #0460a9;
//         opacity: 0;
//     }
//     .ui.search .prompt {
//         width: 130px;
//     }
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
// const StyledDropdown = styled(Dropdown)`
//      &&&&{
//             border: 1px solid #0460a9;
//             color: #0460a9;
//             border-radius: 5px;
//          }
//      &.ui.fluid.selection.dropdown{
//             border: 1px solid #0460a9;
//              min-height: 0;
//              height: 28px;
//              line-height: 1px;
//          }
//      &.ui.fluid.dropdown>.dropdown.icon{
//              top: 4px;
//     }
//     &.ui.selection.active.dropdown .menu{
//         border: 1px solid #0460a9;
//     }
    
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
const StyledSegment = styled(Segment)`
{
  &&&& {
  box-shadow:none;
  &:hover {
    background: #BCE0FD ;
    border-left: 3px solid #0460A9;
   }
  &:after{
    content:'';
    width:0px;
    height:0px;
    border-top:15px solid transparent;
    border-left: 15px solid transparent;
    border-right:15px solid transparent;
    border-bottom:15px solid transparent;
    position:absolute;
    left:100%;
    top:35%;
   // margin-top:-10px;

  }
  }
}`;
const StyledIcon = styled(Icon)`
background: none;
cursor: pointer;
color : #0460a9;
box-shadow: 0 0 0 0.1em #0460a9 inset;
border : 1px solid #0460a9;
&:hover {
  background: #0460a9;
  color:white;
}
`;
const StyledInfo = styled(Icon)`
        &&&& {
          border: 1px solid #bce0fd;
          color: #0460a9;
          margin-right: 10px;
        }
        cursor: pointer;
      `;
    const StyledAddIcon = styled(Icon)`
  border: 1px solid black;
  color: black;
  cursor : pointer;
  &:hover {
    background: black;
    color: white;
  }
`;
function Recommendations(props){

  const [useeffectflag,setuseeffectflag]=useState(false);
  const [ncrfdata,handleNCRF]=useState();
  const [constdtsitems,setconstdtsitems]=useState([])
  const [dtsItem,setdtsItem] = useState([])
  const {appState,appDispatch} = useContext(AppContext);
  const [dtsDomain,setdtsdomain] = useState([])
  const [dtsDomainLabel,setdtsDomainLabel] = useState({})
  const [selecteddtsdomain,setselecteddtsdomain] = useState({})
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(10);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  let  currentPosts = dtsItem.slice(indexOfFirstPost, indexOfLastPost);
  const env = envVariable[Environment.Env]
  const studycodevariable = props.studyCode
  const [linkdata,setlinkdata]=useState([])
  const [globallink,setgloballink]=useState([])
  const [studylink,setstudylink]=useState([])
  const [openFieldModal, toggleFieldModal] = useState(false);
  const [filtertoggle,setfiltertoggle]=useState(false)
  const [filtervalue,setfiltervalue]=useState({"Vendor":"","Type of data":"","Studycodecombination":""})
  const [vendoroptions,setvendoroptions]=useState([])
  const [typeofdataoptions,settypeofdataoptions]=useState([]);
  const [searchValue,setSearchValue]=useState('');
  let displayvendoroptions=vendoroptions && vendoroptions.length >0 && vendoroptions.map((item,i)=>({key:item,text:item,value:item,type:'vendor'}))
  displayvendoroptions=displayvendoroptions && displayvendoroptions.length>0 && [{key:'',text:'',value:'',type:'vendor'},...displayvendoroptions]
  let displaytypeofdataoptions=typeofdataoptions && typeofdataoptions.length >0 && typeofdataoptions.map((item,i)=>({key:item,text:item,value:item,type:'typeofdata'}))
  displaytypeofdataoptions=displaytypeofdataoptions && displaytypeofdataoptions.length>0 && [{key:'',text:'',value:'',type:'vendor'},...displaytypeofdataoptions]


  useEffect(()=>{
     setuseeffectflag(true)
     dataoffset()
  },[])
  useEffect(()=>{
    if(useeffectflag){
      setSearchValue('');
       let labelsarrayvalues=[]
        for(let key in dtsDomainLabel){
          if(key===props.id){
            labelsarrayvalues=dtsDomainLabel[key]
          }
        }
      let selectedDomain=dtsDomain.find(el=>el.id===props.id)
      selectedDomain["listofdomains"]=uniqBy(labelsarrayvalues.sort((a, b) => sortbyalphabeticorder(a,b)))
      if(typeof selectedDomain !== 'undefined' ){
        setselecteddtsdomain(selectedDomain)
      }
      dtsRecommendation({labels:uniqBy(labelsarrayvalues)})
    }
  },[props.id])
 const sortbyalphabeticorder=(a,b)=>{
    a=a.toLowerCase();
    b=b.toLowerCase();
    return (a<b)?-1:(a>b)?1:0;
  }
  const dataoffset=()=>{
  getStudyDetails(props.studyCode).then((res)=>{ 
    if(props.role===Roles.RoleOptions[0].value && typeof res.data.result !== 'undefined' && typeof res.data.result.visit_details !== 'undefined' && typeof res.data.result.study_details !== 'undefined' &&  res.data.result.study_details.length>0 && !getIsstudydetailsVisitsValid(res.data.result.visit_details,res.data.result.study_details[0]) ){
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message:messages.studydetailsvisitvalidationerror,type: 'error', time: new Date()}})
          window.open('#/dashboard/'+props.studyCode,'_self');
    }else{
       appDispatch({type:'LOADING',payload:false})
       appDispatch({type:'LOAD_CRF',payload:res.data.result})
       appDispatch({type:'CRF_COUNT',payload:res.data.result.cart_count_details})
        let domainslist=[];
      let domainarray=[];
        let noncrfdata = res.data.result.assessment_details.filter((assessment) => assessment.assessment_type === "NCRF").map((assessment)=>{
        if(typeof assessment.domains !=='undefined' && assessment.domains.length>0 ){
           assessment.domains.map((d)=>{
           domainarray.push(d)
          })
        }
        })
        let domainsgroupbyobject=groupBy(domainarray,(o=>o.split(",")[0]))
        setdtsDomainLabel(domainsgroupbyobject)
        let labelsarrayvalues=[]
        for(let key in domainsgroupbyobject){
          if(key===props.id){
            labelsarrayvalues=domainsgroupbyobject[key]
          }
        }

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
         domainsgroupbyobject[key].map((d,index)=>{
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
      
      setdtsdomain([...domainslist])
      let selectedDomain=domainslist.find(el=>el.id===props.id)
       if(typeof selectedDomain !== 'undefined' ){
        selectedDomain["listofdomains"]=uniqBy(labelsarrayvalues.sort((a, b) => sortbyalphabeticorder(a,b)))
        setselecteddtsdomain(selectedDomain)
      }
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
             dtsRecommendation({labels:uniqBy(labelsarrayvalues)})
        })      
    }
  })
  }
 const paginate = pageNumber => 
    {
        setCurrentPage(pageNumber);
    }
  const dtsRecommendation=(data)=>{
  getDtsDetails(appState.studyCode,typeof data.labels !=="undefined"?data.labels:[]).then((res)=>{
          if(typeof res ==='undefined' || typeof res.data ==='undefined' || res.data.status=="FAILURE"){
          setconstdtsitems([])
          setdtsItem([])
          setvendoroptions([])
          settypeofdataoptions([])
          setfiltertoggle(false)
          }else if(res.data.results.length===0){
          setconstdtsitems([])
          setdtsItem([])
          setvendoroptions([])
          settypeofdataoptions([])
          setfiltertoggle(false)
          }else if(res.data.results.length>0){
          setconstdtsitems(res.data.results)
          setdtsItem(res.data.results)
          let vendoroptionsarray=[]
          let typeofdataarray=[]
          res.data.results.map((item)=>{
            vendoroptionsarray.push(extrateAliasValue('Vendor',item.cover_page))
            typeofdataarray.push(extrateAliasValue('Type of data',item.cover_page))
          })
          setvendoroptions(uniqBy(vendoroptionsarray))
          settypeofdataoptions(uniqBy(typeofdataarray))
          setfiltertoggle(true)
          }
          quicklinksmethod()
        }).catch(err=>{
         setconstdtsitems([])
         setdtsItem([])
         setvendoroptions([])
         settypeofdataoptions([])
         setfiltertoggle(false)
        })
  }

  const quicklinksmethod=()=>{
    let codelink = []
    let global = []
    getquicklink(props.studyCode).then((res)=>{
      console.log("codelink",res.data.result.quick_links)
       if(res.data.status=="SUCCESS"){
          codelink = res.data.result.quick_links
         console.log("first")
       }else{
         codelink = []
       }
    getglobalquicklink().then((res) => {
      console.log("global",res.data.result.quick_links)
      if(res.data.status === "SUCCESS"){
         global = res.data.result.quick_links
         let linked = [...global,...codelink]
         setlinkdata(linked)
        console.log("gl",linked)
      }else{
        global = []
      }
    }).catch(err=>{
      global=[]
    })})
      .catch(err => {
      codelink =[]
      setlinkdata([])
    }) 
    
    //setlinkdata(...globalarray,...codelink)
    
  }
  
    console.log("ll",linkdata)
  const handlebutton = () => {
    toggleFieldModal(true)
   } 
  const handleadd = (value) => {
  let adddata = linkdata
  setlinkdata([value,...adddata])
  }
  const closeFieldModal = () => {
    toggleFieldModal(false);
  };

  const extrateAliasValue=(alias,dts)=>{
    if(dtsalias.hasOwnProperty(alias)){
    let aliasarray=dtsalias[alias]
    for(var i=0 ; i<aliasarray.length ; i++){
       if(dts.hasOwnProperty(aliasarray[i])){
         let aliaskey=aliasarray[i]
         return dts[aliaskey]
       }
    }
    }else{
      return ''
    }
  }
 const downloaddtsfile=(filepath)=>{
         getSASToken().then(res => {
             let urlpath =env.BLOB_URI+env.BLOB_CONTAINER_ALS_DOWNLOAD+filepath+'?'+res.data.QA
             var a = document.createElement('a');
             a.href = urlpath;
             a.innerText = 'download';
             var container = document.getElementById('dtsdownload');
             container.appendChild(a);
             a.click()
             a.remove()
         })
 }
  const handleFilter=(e,result)=>{
    let valuesobject={...filtervalue}
    if(result.placeholder=="All Vendors"){
      valuesobject={...filtervalue,"Vendor":result.value}
      setfiltervalue({...filtervalue,"Vendor":result.value})
    }
    if(result.placeholder=="All type of data"){
      valuesobject={...filtervalue,"Type of data":result.value}
      setfiltervalue({...filtervalue,"Type of data":result.value})
    }
    if(result.placeholder=="Search"){
      valuesobject={...filtervalue,"Studycodecombination":result.value}
      setfiltervalue({...filtervalue,"Studycodecombination":result.value})
      setSearchValue(result.value);
    }
    let filterarray = constdtsitems.filter(function (item) {
            for (var key in valuesobject) {
                if (valuesobject[key] !== "") {
                    if (extrateAliasValue(key,item.cover_page) === undefined ||extrateAliasValue(key,item.cover_page) !== valuesobject[key]) {
                       console.log("typestring",(extrateAliasValue("Study",item.cover_page)+methodandqacatstring("methods",item)+methodandqacatstring("QSCAT",item)).toLowerCase())
                        if ((key === "Studycodecombination") && (extrateAliasValue("Study",item.cover_page)+methodandqacatstring("methods",item)+methodandqacatstring("QSCAT",item)).toLowerCase().indexOf(valuesobject[key].toLowerCase()) > -1) {
                            return true;
                        } else {
                            return false;
                        }
                    }
                }
            }
            return true;
     });
     setdtsItem([...filterarray]) 
      setCurrentPage(1) 
    //  if(filterarray.length==0){
    //     setfiltertoggle(false)
    //  }else{
      
    //    setfiltertoggle(true)
    //  }
  }

  const methodandqacatstring=(type,typearray)=>{
    let typestring=''
    typearray[type].map((item)=>{typestring=typestring+item})
   // console.log("typestring",typestring)
    return typestring.trim()
  }
  const handleDelete = (actionid) => {
    console.log("actionid",actionid)
    let remainedlink = linkdata.filter(link => link.id !== actionid)
    let deletelinkdata = linkdata.filter(link => link.id === actionid)
    console.log("deletelink", deletelinkdata[0])
    let deletedata = deletelinkdata[0]
    console.log("remainedlink",remainedlink)
    deletequicklink(deletedata).then(res => {
      if(res && res.data.status === "SUCCESS"){
        setlinkdata(remainedlink)
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: "Quicklinks deleted", type : "success",  time: new Date()}})
      } else{
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: "Not deleted", type : "error",  time: new Date()}})  
      }
    })
    //setlinkdata(deletelinkdata)
  }
  const  dropdownTooltip = (dropdownoptions) => {
    let filterArray = [];
    for (var i = 0, len = dropdownoptions.length; i < len; i++) {
      var text = dropdownoptions[i].text;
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
        "key": dropdownoptions[i].key,
        "text": newValue,
        "type": "filter5",
        "value": dropdownoptions[i].key
      })
    }
    return filterArray;
  }

    return (
        <div style={{width:'100%'}}>
        <Container fluid>
    <Segment basic style={{padding:'0'}}>
    <h2 style={{padding:'0',fontFamily : "Segoe UI Semibold"}}>{selecteddtsdomain.domain}
      </h2>
    { selecteddtsdomain && selecteddtsdomain.listofdomains && selecteddtsdomain.listofdomains.map(label => { return <LabelSpan>{label}</LabelSpan>})}
    </Segment>
  </Container>
 {/* <Card fluid style={{ borderRadius: "0px", padding: "1%",boxShadow:'none',backgroundColor:'#DFF3FE' }}>
                <Card.Content>
                    <Grid.Row ><b style={{fontSize:'16px',color:'#0460a9',fontFamily:'Segoe UI Regular'}}>Instructions / Guidelines</b></Grid.Row><br />
                    <Grid.Row>
                    <Grid.Column width={12}>
                    <p style={{fontFamily:'Segoe UI SemiBOld',fontSize:'14px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sodales ex vitae ante sollicitudin aliquam. Sed vulputate ipsum in ante aliquet, sit amet pellentesque leo interdum. Cras molestie erat vel aliquam consequat. Mauris lacinia neque et velit porta, et sollicitudin ligula vestibulum. Praesent in ipsum quis quam maximus posuere ut sit amet ante. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sit amet vulputate tortor. Aliquam purus ligula, elementum id enim nec, tincidunt efficitur mauris. Nam quis metus eget elit commodo dignissim ac nec risus.</p></Grid.Column>
                    </Grid.Row>
                </Card.Content>
</Card>*/}
<Card fluid style={{borderRadius : '0px', padding:'1%', boxShadow:'none',backgroundColor:'#DFF3FE'}}>
<Card.Content>
<Grid>
<Grid.Row>
<Grid.Column width={10}>
<b style={{fontSize:'16px',fontFamily:'Segoe UI Regular'}}>Instructions / Guidelines</b><br />
<p style={{fontFamily:'Segoe UI Regular',fontSize:'14px'}}>{messages.dtsInstructions}</p>
</Grid.Column>
<Grid.Column width={4} style={{paddingLeft:'5%'}}>
<b style={{fontSize:'16px',fontFamily:'Segoe UI Regular'}}>Quick Links</b><br />
{linkdata.length === 0 ? <b style={{fontSize:'14px',fontFamily:'Segoe UI Regular',fontWeight: 'inherit',paddingTop:'8px'}}>No records Available</b> : 
<div style={{paddingTop:'8px',paddingRight:'100%'}}>
{linkdata.map((data,index) => (
  <div>
 {/* <a href={data.href} target="_blank" >
<Icon name="chain" size="small" style={{paddingLeft:"2%"}}/></a> &nbsp;
<a href={data.href} target="_blank" style={{fontSize:'14px',fontFamily:'Segoe UI Regular',textDecoration: 'underline',fontWeight: 'inherit',wordBreak:'break-word'}} maxLength={3}>{data.title}</a><br />*/}
  <Popup content = {data.title} trigger = {<a href={data.href} target="_blank" style={{paddingLeft:"2%",fontSize:'14px',fontFamily:'Segoe UI Regular',textDecoration: 'underline',fontWeight: 'inherit',width:'140px',display:'inline-block',overflow:'hidden',position:'relative',whiteSpace:'nowrap',color:'black',textOverflow:'ellipsis'}}><Icon name="chain" size="small" style={{textDecoration:'none',color: '#1e70bf'}}/>{data.title}</a>}/>
  </div>
))} 
</div>
}
</Grid.Column>
{props.role==Roles.RoleOptions[0].value ? 
<Grid.Column width={2}>
<StyledAddIcon
                name="plus"
                size="small"
                circular
                onClick={handlebutton}
              /><AddModal
            open={openFieldModal}
            onClose={closeFieldModal}
            closeOnDimmerClick 
            handleadd={handleadd}
            studycodevar = {studycodevariable}
            DuplicateLink = {linkdata}         
          ></AddModal><br />
          <div style={{paddingTop:'8px'}}>
          {linkdata.map((data,index) => (
            <div style={{paddingTop:'2px'}}>
            {data.study_code === "GLOBAL" ? null : 
            <Icon
 size="small"  style={{paddingLeft:"3%", cursor:'pointer', color:'rgb(4,96,169)'}}><Icondelete
            name="trash alternate"
            content="Confirm Delete?"
            handleDeleteCB = {() => handleDelete(data.id)}
          /></Icon> }<br /></div>
          ))}</div>
              
          
                         
</Grid.Column>: null}

 


</Grid.Row>
</Grid>
</Card.Content>
</Card>

            <Card fluid style={{ borderRadius: "0px", padding: "1%" }}>
            <Card.Content>
            <div id="dtsdownload"></div>
             <Grid>
                        <Grid.Row >
                            <Grid.Column width={5}>
                                <ComponentTitle> Study DTS Recommendations</ComponentTitle>
                            </Grid.Column>
                            <Grid.Column width={3} style={{ display: "flex", justifyContent: "space-evenly"}}>
                                    <span>Showing {currentPosts.length} of {dtsItem.length} results</span>   
                            </Grid.Column>
                            <Grid.Column width={8} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown  clearable placeholder='All type of data' fluid selection options={dropdownTooltip(displaytypeofdataoptions)} disabled={!filtertoggle} onChange={handleFilter}/></StyledSearch>
                                </Grid.Column>
                               <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown clearable placeholder='All Vendors' fluid selection options={dropdownTooltip(displayvendoroptions)} disabled={!filtertoggle} onChange={handleFilter}/></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={4}>
                                    <StyledSearch ><Search placeholder='Search' onSearchChange={handleFilter} showNoResults={false}  className={typeof filtertoggle !=='undefined'&&filtertoggle ? "" : "disabled"} style={{color:'#0460a9'}} value = {searchValue} /></StyledSearch>
                                </Grid.Column>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                    {currentPosts && currentPosts.length>0 && currentPosts.map((details,index)=> (
                      <StyledSegment>
                      <div>
                      <Grid padded>
                      <Grid.Row>
                      <Grid.Column width={3} style={{wordBreak: "break-word"}}><SRHeadingOne>{extrateAliasValue('Study',details.cover_page)}</SRHeadingOne></Grid.Column>
                      <Grid.Column width={1} style={{wordBreak: "break-word"}}><SubHeadings>{extrateAliasValue('Table Name',details.cover_page)}</SubHeadings></Grid.Column>
                      <Grid.Column width={2} style={{wordBreak: "break-word"}}><SubHeadings>{extrateAliasValue('Type of data',details.cover_page)}</SubHeadings></Grid.Column> 
                      <Grid.Column width={4} style={{wordBreak: "break-word"}}><SubHeadings>{extrateAliasValue('Vendor',details.cover_page)}</SubHeadings></Grid.Column>
                      <Grid.Column width={4} style={{wordBreak: "break-word"}}><SubHeadings>{extrateAliasValue('Document Version Date',details.cover_page)}({extrateAliasValue('Document Version',details.cover_page)})</SubHeadings></Grid.Column>
                      <Grid.Column width={1}>
                        <Popup
                        trigger={<Icon name='info' size='small' circular style={{color : "#0460a9"}} />}
                        content={extrateAliasValue('footer',details.cover_page)}
                        position='top center'
                        />
                      </Grid.Column>
                      <Grid.Column width={1}  floated="right" style={{textAlign:'right'}}>
                      <StyledIcon 
                      name="arrow down"
                      circular
                      size="small"
                      onClick={()=>downloaddtsfile(details.sourceLocation)}
                      ></StyledIcon>
                      </Grid.Column>
                      </Grid.Row> 
                      </Grid>
                      <Segment basic style={{padding:'0'}}>
                      {
                        details.methods.map((method,index)=> (
                          <Stylediv type="method">{method}</Stylediv>
                        ))
                      }
                      {
                        details.QSCAT.map((qscat,index)=> (
                          <Stylediv type="qscat">{qscat}</Stylediv>
                        ))
                      }
                      </Segment>
                      </div>
                      </StyledSegment>
                    ))}
                    {currentPosts.length===0?
                      <Grid padded>
                      <Grid.Row>
                      <Grid.Column width={16} textAlign="center">
                        <b>{messages.crfMessage}</b>
                      </Grid.Column>
                      </Grid.Row>
                      </Grid>
                      :null}
            </Card.Content>
            <Grid>
            <Grid.Row 
            style={{display:'flex',justifyContent:'flex-end'}}
            >
            <Grid.Column  width={5}
                 textAlign="center"
                 style={{textAlign:'center',marginTop:'1em',marginRight:'10em',fontFamily : "Segoe UI Regular" }}
                >
                <span>
                    Showing {currentPosts.length} of {dtsItem.length} results
                  </span>
            </Grid.Column>
            <Grid.Column width={2} style={{textAlign:'right',marginBottom:'2em',marginRight:'1em'}}>

            <StudyRecommPaginate  postsPerPage={postsPerPage} totalPosts={dtsItem.length}  paginate={paginate}   activePage = {currentPage} />
            </Grid.Column>
            </Grid.Row>
            </Grid>
            
            </Card>
        </div>
    )
}
export { Recommendations }