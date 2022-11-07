import React , {useState,useRef,useContext,useEffect} from "react";
import { Droppable } from "react-beautiful-dnd";
import styled from "styled-components";
import {Icon, Segment,Container,Grid,Input,Accordion,Checkbox,Dropdown} from "semantic-ui-react";
import OpportunitiesList from "./OpportunitiesList";
import AppSideBar from '../../Components/SideBar/AppSideBar';
import {Headers,RegularContent } from "../../Components/Typography/TypographyCore";
import {Headerr,ComponentTitle,SidebarHeaderr} from "../../Components/Typography/Typography"
import {PrimaryButton} from "../../Components/Button/ButtonCore"
import {StudyDashbaordContext} from "../../Store/StudyDashboardContext";
import useFullscreenStatus from "../../Utils/UseFullScreenStatus";
import Fullscreen from "react-full-screen";
import { groupBy } from 'lodash'
import Roles from '../../Utils/Roles.json'
import { AppContext } from "../../Store/AppContext";
import plus_outline from '../../Assets/img/plus_outline.svg';
import messages from '../../Utils/messages.json';
import ReactHtmlParser from 'react-html-parser';
const MaximizableContainer=styled.div`
    display: flex;
    flex-direction:
    ${props=> props.isFullscreen?'column-reverse':'row'};
    ${props=>props.isFullscreen?'justify-content: flex-end;':''};
    ${props=>props.isFullscreen?'align-items: flex-end;':''};
    ${props=>props.isFullscreen?'padding: 2rem;':''};
    ${props=>props.isFullscreen?'background-color: #efefef':'#efefef'};
`;

const GroupContainer = styled.div`
border-top:  ${props => props.head !=="idontknow" ?  "4px solid #0460a9" : "4px solid #f5a623"};
border-radius: 0;
box-shadow: 0 2.4px 7.2px 0 rgba(0,0,0,0.18);
background-color: #ffffff;
min-height : 400px;
`;
const AccessSegment = styled(Segment)`
&&&&{
    border: none;
    box-shadow: none;
    margin: 0;
    padding: 1.5em 1em;
}
`;

const Heading = styled.div`
font-family : "Segoe UI Bold";
font-size: 1.125rem;
font-weight: normal;
`
const Iconpro = styled(Icon)`
&&&&{
  box-shadow: 0 0 0 0.1em #0460a9 inset;
  float:right;
  color: #0460a9;
}  
`;
const RightIcon = styled(Icon)`
&&&&{
  padding: 0 15px;
 }`
const ListContainer = styled.div`

  border-bottom : 1px black;
  grid: 1 1 auto;
  text-align: left;
  height:400px;
  overflow-y:hidden;

:hover {
  overflow-y:auto;
}
`;
const TypoTittle = styled.div`

padding-bottom : 10px;
justify-content:space-around;
`
const AddssContainer = styled(Container)`
&&&{
    height: 1100px;
    background-color: #F4F5F8;
    padding-left : 20px;
    padding-top : 10px;
   
}
`
const ButtonContainer = styled.div`
&&&{
  padding-right : 3rem;
  margin-inline-start : auto;
}

`
const GridContainer = styled(Grid)`
&&& {
    padding-left : 20px;
   // padding-top : 10px;
    padding-bottom : 30px;
}
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`
const AccContainer = styled.div`
padding-bottom : 20px;
border-bottom: 2px solid #EAEAEA;
`
const StyledInput = styled(Input)`
border : ${props => props.error ?'rounded solid red 0.5px':''};
`
const MultiSelectDropDown= styled(Dropdown)`{
  &&&& {
    a {
      background-color: #0460a9;
      color:#fff;
    }
  }
}`;
/*
Function name: OpportunitiesGroup
Author: Manasa
Last Updated: 25/04/2020
Description: maping the header and opportunities
Parameters: id, head, opportunities
 
*/


function OpportunitiesGroup({  index,  opportunities,category,handleDelete,handleEdit,handleAdd,toggleSideBar }) {
 const {appState,appDispatch} = useContext(AppContext);
  const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
 // const {study_code} = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.studyDetails && dashBoardState.formatedData.studyDetails;   
  const [acessdata,setacessdata] = useState(dashBoardState && dashBoardState.formatedData.accessData ? dashBoardState.formatedData.accessData : [])
  //const [acessdata,setacessdata] = useState(dashBoardState && dashBoardState.acessDat ?  dashBoardState.acessDat : [])
  const [visibleInformation, toggleSideBarvisibleInformation] = useState(false);
  const [accboolean,setacc] = useState({ activeIndexs : []})
  const [fs,handleFS] = useState(false);
  const [options,handleDropDownOptions] = useState([]);
  const [noncrfoptions,handleDropDownNonCrfOptions] = useState([])
  let isFullscreen, setIsFullscreen;
  let errorMessage; 
  useEffect (()=> {
    if(dashBoardState.formatedData.accessData) {
      if(dashBoardState.formatedData.accessData !== acessdata )
      {
        setacessdata(dashBoardState.formatedData.accessData)
        setnewData({
          asset:"",
          domain: "",
          errmsgasst: "",
          errmsgdom: "",
          mapProtocol : dashBoardState.formatedData.accessData.map(data => {
            return (
          {
            id : data.id,
            ischecked : false,
          }
        )
        }),
        labels:[],
        domains:[]
        })
    }
      if(dashBoardState.formatedData.noncrf_label_list !== noncrfoptions){
       let noncrfgroupData = groupBy(dashBoardState.formatedData &&dashBoardState.formatedData.noncrf_label_list &&dashBoardState.formatedData.noncrf_label_list.length>0&&dashBoardState.formatedData.noncrf_label_list,(o=>o.split(",")[0]))
        let options =[]   
          for(let key in noncrfgroupData){
            if(noncrfgroupData[key].length === 1) {
             options.push({
             key:noncrfgroupData[key][0],
             text:noncrfgroupData[key][0],
             value:noncrfgroupData[key][0],
             })
           } else {
            // options.push({
            //   key:key,
            //     text:key,
            //     value:key,
            //   })
             for(let i=0;i<noncrfgroupData[key].length;i++) {
               options.push({
             key:noncrfgroupData[key][i],
             text:noncrfgroupData[key][i],
             value:noncrfgroupData[key][i],
             })
             }
           }
          }
            handleDropDownNonCrfOptions([...options])
      }
    if(dashBoardState.formatedData.label_list !== options) {
      let groupedData = groupBy(dashBoardState.formatedData &&dashBoardState.formatedData.label_list &&dashBoardState.formatedData.label_list.length > 0
        &&dashBoardState.formatedData.label_list,(o=>o.split(",")[0]))
      // let dd = dashBoardState.formatedData &&dashBoardState.formatedData.label_list &&dashBoardState.formatedData.label_list.length > 0
      //   &&dashBoardState.formatedData.label_list.map(option => ({
      //     key:option,
      //     text:option,
      //     value:option
      //   }))
      let options =[]   
      for(let key in groupedData){
        if(groupedData[key].length === 1) {
         options.push({
         key:groupedData[key][0],
         text:groupedData[key][0],
         value:groupedData[key][0],
         })
       } else {
        options.push({
          key:key,
            text:key,
            value:key,
          })
         for(let i=0;i<groupedData[key].length;i++) {
           options.push({
         key:groupedData[key][i],
         text:groupedData[key][i],
         value:groupedData[key][i],
         })
         }
       }
      }
        handleDropDownOptions([...options])
    }
    document.addEventListener("fullscreenchange",handleEscExitFullscreen)
    return()=>{
       document.removeEventListener("fullscreenchange",handleEscExitFullscreen)
  }
  }},[dashBoardState.formatedData.accessData])
  const maximizableElement = useRef(null);
  try {
    [isFullscreen, setIsFullscreen] = useFullscreenStatus(maximizableElement);
} catch (e) {
    errorMessage = "Fullscreen not supported";
    isFullscreen = false;
    setIsFullscreen = undefined;
}

  const [newData, setnewData] = useState({
      asset:"",
      domain: "",
      errmsgasst: "",
      errmsgdom: "",
      mapProtocol : acessdata && acessdata.map(data => {
        return (
          {
            id : data.id,
            ischecked : false,
          }
        )
      })
      
  })
  
  const [boolean,setboolean] = useState({
      asstvalue: false,
      domainvalue: false,
      isenable : true,
      enable : false,
      isinputenable : false,
  })
  const handleSetFullScreen = () => {
    setIsFullscreen(); 
  }
  const handleExitFullscreen = () => 
    {
        document.exitFullscreen();
    }
  const handleCheckChange = (e,{checked},id) =>{
    let mapProtocols = newData.mapProtocol;
    let obj =mapProtocols.find(proto =>proto.id === id)
    let index = mapProtocols.indexOf(obj)
    if (index!= -1) {
      obj["ischecked"]=checked;
       mapProtocols[index]=obj;
    }
    console.log ("map", mapProtocols)
  setnewData({...newData,mapProtocol:[...mapProtocols]})
    console.log("chechcha" , {checked},id)
  }
  const handleFullscreenAssessments = () => {
  //   console.log('Called FS method')
  //   if (!document.fullscreenElement && !fs) {
  //     if(!maximizableElement.current) return;
  //     if(maximizableElement.current.requestFullscreen) {
  //         maximizableElement.current.requestFullscreen()
  //         .then(()=>{
  //             handleFS(true);
  //         })
  //         .catch(()=> handleFS(false))
  //     }
  // } 
  // if (document.exitFullscreen && fs){
  //     document.exitFullscreen();
  //     handleFS(false); 
      
  // }
  }
let assesmentsname = appState.noncrf.map(ss => {
  return ss.name.toLowerCase()
})
  const handleChange = (e,{name,value,checked}) => {
    if (name == "checked") {
      newData[name] = checked
    }
    newData[name]= value
    if (name === "asset"){
      if(value === "") {
       newData.errmsgasst = <ErrorMsg>{messages.assessmentnameempty}</ErrorMsg>
       boolean.isenable = true
       boolean.isinputenable = true
      } 
      else if(assesmentsname.includes(value.trim().toLowerCase())){
        newData.errmsgasst = <ErrorMsg>Assessment Name should be Unique</ErrorMsg>
       boolean.isenable = true
       boolean.isinputenable = true
      }
      else {
        newData.errmsgasst = ""
        boolean.isenable = false
        boolean.isinputenable = false
      }
    }
    if (name === "domain") {
      if(value === "") {
        newData.errmsgdom = <ErrorMsg>{messages.assessmentnameempty}</ErrorMsg>
        boolean.enable = true
      } else {
        newData.errmsgdom = ""
        boolean.enable = false
      }
    }


         setnewData({...newData.errmsgasst});
    setnewData({...newData.errmsgdom})
     setnewData({...newData})
    
   }

const reset = () => {
  boolean.isenable = true
  boolean.isinputenable = false
  setnewData({
    asset:"",
    domain: "",
    errmsgasst: "",
    errmsgdom: "",
    mapProtocol : acessdata && acessdata.map(data => {
      return (
        {
          id : data.id,
          ischecked : false,
        }
      )
    }),
    labels:[]
})
}
 const handleClick = (e, titleProps) => {
    const { index } = titleProps
    const { activeIndexs } = accboolean
    const newIndex = activeIndexs;
    const currentIndexPosition = activeIndexs.indexOf(index);
  if (currentIndexPosition > -1) {
    newIndex.splice(currentIndexPosition, 1);
  } else {
    newIndex.push(index);
  }
    setacc({ activeIndexs: newIndex })
  }
  const getHeading = (category) =>
  {
    let crfcount = '';
    let noncrfcount = '';
    let idkcount = '';
    switch(category){
      case "crf" :
       crfcount = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.crf.length
        return "CRF Assessments"+" (" +  (crfcount === undefined ? ' ' :crfcount ) + ")";
        
      case "non_crf" :
       noncrfcount = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.non_crf.length 
        return "Non-CRF Assessments" +" (" + (noncrfcount === undefined ? ' ' : noncrfcount ) + ")";
      case "idontknow" : 
       idkcount = dashBoardState && dashBoardState.formatedData && dashBoardState.formatedData.assesments && dashBoardState.formatedData.assesments.idontknow.length
        return "I don't know" +" ("+ (idkcount === undefined ? ' ' : idkcount ) + ")";
        
      default :
        break;
  }}
  const getSidebarHeading = (category) => {
    switch(category){
      case "crf":
      return "CRF Assessment"

      case "non_crf" : 
      return "Non-CRF Assessment"
    }
  }
  const renderHtml = (html) => {
    return html.replace(/<[^>]*>/g,'')
  }
  const handleEscExitFullscreen = (e) => {
    if (!document.fullscreenElement) {
        handleFS(false);
        toggleSideBarvisibleInformation(false);
    }
  }
  const handleDDChange = (e,{value}) => {
      setnewData({...newData,labels:[...value]})
  }
  const handleDDNonCrfChange = (e,{value})=>{
   setnewData({...newData,domains:[...value]})
}
  return (
    <div>
      <AppSideBar 
        title={<>{ !fs &&<Icon name="expand" style={{cursor:'pointer'}} onClick={()=>handleFS(true)}></Icon>}</>}
        direction="right"
        animation="overlay"
        width="very wide"
        onHide={() => {toggleSideBarvisibleInformation(false); reset()}}
        visible={visibleInformation}
        onClick={() => {toggleSideBarvisibleInformation(false); reset();}}>
        
        <Fullscreen enabled={fs} >
        <div  >
       {/* {fs && 
          <div style={{display:'flex',justifyContent:'flex-end',paddingRight:'21px',paddingTop:'21px'}}>
<Icon name="times" style={{cursor:'pointer'}} onClick={()=>handleFS(false)}/></div>}*/}
       
         <GridContainer style={fs ? {paddingTop:'30px'} : {paddingTop:'10px'}}>
                <Grid.Column width = { fs ? 8 : 10} padded style={{paddingLeft:'1%'}}>  
                    <TypoTittle>
                    <SidebarHeaderr>Add {getSidebarHeading(category)}
                        </SidebarHeaderr>
                    </TypoTittle>
                    </Grid.Column>
                    <Grid.Column width={fs ? 8 : 6} style={fs ? {paddingLeft:'32%',display:'flex',justifyContent:'flex-end'} : {paddingLeft:'32%'}}>
                                <ButtonContainer>
                                    <PrimaryButton small
                                    style={{width:'min-content',padding:'10px 30px',cursor:'pointer'}}
                                    floated = 'right'
                                    disabled = {boolean.isenable || boolean.enable }
                                    
                                      onClick = {()=>{
                                        handleAdd(newData.asset,newData.domain,newData.mapProtocol,category,newData.labels,newData.domains);
                                        toggleSideBarvisibleInformation(false);
                                        handleFS(false)
                                        reset();
                                      }}
                                      >Save</PrimaryButton>
                                </ButtonContainer>
                                {fs && 
          <div style={{padding:'10px'}}>
          <Icon name="times" style={{cursor:'pointer'}} onClick={()=>handleFS(false)}/></div>}
                                </Grid.Column>
                     </GridContainer>
                    <div style={{ backgroundColor: '#F4F5F8', height : '100%'}}>
                        
                        <Grid columns="equal" padded>
                            <Grid.Row stretched>
                                <Grid.Column  >
                                <TypoTittle><RegularContent>Assessment name *</RegularContent>
                                </TypoTittle>
                                <StyledInput 
                                name="asset"
                                value = {newData.asset}
                                onChange={handleChange}
                                error = {boolean.isinputenable}
                                maxLength="255"
                                 ></StyledInput>  {newData.errmsgasst}
                                </Grid.Column>
                            </Grid.Row>
                          {category === "crf" && <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Labels</RegularContent></TypoTittle>
                                {/* <StyledInput 
                                name="domain"
                                value = {newData.domain}
                                onChange={handleChange}
                                error = {boolean.enable}
                                ></StyledInput>{newData.errmsgdom} */}
                                <MultiSelectDropDown
                                  placeholder='Labels'
                                  fluid
                                  multiple
                                  search
                                  selection
                                  options={options}
                                  onChange={handleDDChange}
                                  value={newData.labels && newData.labels.length >0 ?newData.labels:[]}
                                />
                                </Grid.Column>
                          </Grid.Row> }
                             {category === "non_crf" && <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Domains</RegularContent></TypoTittle>
                                <MultiSelectDropDown
                                  placeholder='Domains'
                                  fluid
                                  multiple
                                  search
                                  selection
                                  options={noncrfoptions}
                                  onChange={handleDDNonCrfChange}
                                  value={newData.domains && newData.domains.length >0 ?newData.domains:[]}
                                />
                                </Grid.Column>
                          </Grid.Row> }
                            <Grid.Row stretched>
                                <Grid.Column>
                                <TypoTittle>
                                <Headerr>Map Protocol Sections</Headerr>
                                </TypoTittle> 
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <Grid.Column>
                                 {fs && acessdata
                                 .map((info,i) => (
                                  <AccContainer key={i} style={{cursor:'default'}}>
                                    
                                  <Accordion style={{cursor:'default'}} >
                                  
                                      <Accordion.Title
                                     // active={accboolean.activeIndexs.includes(info.id)}
                                      //index={info.id}
                                     // onClick={handleClick}
                                     style={{cursor:'default'}}
                                      >
                                  <Grid padded>
                                      <Grid.Column width={1} style={{cursor:'default'}}>
                                  <Checkbox name="checked" style={{cursor:'pointer'}}
                                 checked={newData.mapProtocol[i].ischecked} onChange={(e,data)=>handleCheckChange(e,data,info.id)}
                                   />
                                  </Grid.Column>
                                  <Grid.Column width={14} style={{cursor:'default'}}><Icon active={accboolean.activeIndexs.includes(info.id)}
                                      index={info.id} 
                                  onClick={handleClick}
                                  style={{cursor:'pointer',display:'inline',fontFamily:'Segoe UI Regular',fontWeight:'normal',fontSize:'1rem'}} >{info.id + "     " +renderHtml(info.title)}</Icon></Grid.Column>
                                  <Grid.Column width={1} style={{cursor:'default'}}><Icon name="angle down"
                                  active={accboolean.activeIndexs.includes(info.id)}
                                      index={info.id} 
                                  onClick={handleClick}
                                  style={{cursor:'pointer'}}
                                  ></Icon></Grid.Column>
                                  </Grid></Accordion.Title>
                                  <Accordion.Content 
                                  active={accboolean.activeIndexs.includes(info.id)}
                                  >
                                    <Grid padded="horizontally">
                                        <Grid.Row >
                                        <Grid.Column width={16}><RegularContent>{ReactHtmlParser(info.description)}</RegularContent></Grid.Column></Grid.Row>
                                    </Grid>
                                  </Accordion.Content>
                                  </Accordion></AccContainer>
                                  
                                 ))}
                                 {!fs && acessdata
                                 .map((info,i) => (
                                  <AccContainer key={i}> 
                                      
                                  <Grid padded>
                                      <Grid.Column width={2}>
                                  <Checkbox name="checked" 
                                 checked={newData.mapProtocol[i].ischecked} onChange={(e,data)=>handleCheckChange(e,data,info.id)}
                                   />
                                  </Grid.Column>
                                  <Grid.Column width={12}><RegularContent>{info.id + "     " +renderHtml(info.title)}</RegularContent></Grid.Column>
                                  <Grid.Column width={2}><Icon name="expand" style={{cursor:'pointer'}} onClick={()=>handleFS(true)}></Icon></Grid.Column>
                                  </Grid>
                                  
                                    
                                  
                                  </AccContainer>
                                  
                                 ))} 
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <ButtonContainer>
                                    <PrimaryButton small
                                    floated = 'right'
                                    disabled = {boolean.isenable || boolean.enable }
                                    style={{cursor:'pointer'}}
                                      onClick = {()=>{
                                        handleAdd(newData.asset,newData.domain,newData.mapProtocol,category,newData.labels,newData.domains);
                                        toggleSideBarvisibleInformation(false);
                                        handleFS(false)
                                        reset();
                                      }}
                                      >Save</PrimaryButton>
                                </ButtonContainer>
</Grid.Row>
                        </Grid></div>
                        {/* </GridContainertwo> */}
                    {/* </AddssContainer> */}
                   
         </div>
         </Fullscreen>
         {/* </MaximizableContainer> */}
      </AppSideBar>
       <GroupContainer head = {category}>
       <AccessSegment>
          <ComponentTitle> {getHeading(category)}
          { category !== "idontknow" && dashBoardState.role==Roles.RoleOptions[0].value &&
          <img src = {plus_outline}  style={{cursor:'pointer',width:'25px',float:'right',marginRight:'1%'}} onClick={() => {
          toggleSideBarvisibleInformation(true)}
          }  />}
          </ComponentTitle>
          
       </AccessSegment>
        
      <Droppable droppableId={category.toString()} key={category.toString()} >
        {(provided, snapshot) => {
          return (
            <ListContainer
              ref={provided.innerRef}
              {...provided.droppableProps}
              isDraggingOver={snapshot.isDraggingOver}
             
            >
              <OpportunitiesList  key={index} opportunities={opportunities} category={category} 
              handleDelete={handleDelete} handleEdit={handleEdit} toggleSideBar={toggleSideBar}   >
             
              </OpportunitiesList>
              
              {provided.placeholder}
            </ListContainer>
          );
        }}
      </Droppable>
    </GroupContainer>
    </div>
  )
}

export default React.memo(OpportunitiesGroup);
