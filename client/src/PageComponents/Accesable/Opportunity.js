import React ,{useState,useRef,useContext,useEffect}from "react";
import { Draggable } from "react-beautiful-dnd";
import styled from "styled-components";
import { Icon,Accordion,Checkbox,  Segment ,Input, Grid,Dropdown} from "semantic-ui-react";
import AppSideBar from '../../Components/SideBar/AppSideBar';
import Icondelete from "../../Components/DeleteConfirm/DeleteConfirm";
import {PrimaryButton} from "../../Components/Button/ButtonCore";
import {Headers,RegularContent,RegularTitle} from "../../Components/Typography/TypographyCore";
import useFullscreenStatus from "../../Utils/UseFullScreenStatus";
import {StudyDashbaordContext} from "../../Store/StudyDashboardContext";
import Roles from '../../Utils/Roles.json';
import DeleteFailureModal from './DeleteFailureModal'

const OpportunityContainer = styled.div`

`;
const MaximizableContainer=styled.div`
    display: flex;
    flex-direction: ${props=> props.isFullscreen?'column-reverse':'row'};
    ${props=>props.isFullscreen?'justify-content: flex-end;':''};
    ${props=>props.isFullscreen?'align-items: flex-end;':''};
    ${props=>props.isFullscreen?'padding: 2rem;':''};
    ${props=>props.isFullscreen?'background-color: #efefef':'#efefef'};
`;
const AccessSegment = styled(Segment)`
  &&&&{
    border-radius: 0;
    border: none;
    border-bottom: 1px solid rgba(34,36,38,.15);
  }
`
const LeftIcon = styled(Icon)`
&&&&{
  float:left;
  padding: 0 15px 0 0;
   color: ${props => props.category !=="idontknow" ?  "#0460a9" : "#f5a623"};
 }
`;
const RightIcons = styled(Icon)`
 &&&&{
  float:right;
  padding: 0 10px;
  color: #2185d0;
  height: 20px;
 }
 
`;
const RightIcon = styled(Icon)`
&&&&{
  float:right;
  padding: 0 15px;
  
 }
`
const TypoTittle = styled.div`

padding-bottom : 10px;
justify-content:space-around;
`

const ButtonContainer = styled.div`
padding-left : 320px;

`
const GridContainer = styled(Grid)`
&&& {
    padding-left : 20px;
    padding-top : 10px;
    padding-bottom : 40px;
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


/*
Function name: Oppoortunity
Author: Manasa
Last Updated: 25/04/2020
Description: mapping the index, title, category
Parameters: index, title, category
 
*/

function Opportunity({ index, id, name,domain, category,toggleSideBar,handleDelete,handleEdit,map_protocol_sections,labels ,domains,...opportunity}) {
  const [visibleInformation, toggleSideBarvisibleInformation] = useState(false);
  const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
  const [accdata,setaccdata] = useState(map_protocol_sections?map_protocol_sections:[]);
  const [acessdata,setacessdata] = useState(dashBoardState && dashBoardState.formatedData.accessData ? dashBoardState.formatedData.accessData : [])
  const itemData = opportunity.mapProtocolSections
  const [accboolean,setacc] = useState({ activeIndexs : []})
  const [newData, setnewData] = useState({
    asset: name,
    domain: domain,
    errmsgasst: "",
    errmsgdom: "",
    mapProtocol : dashBoardState.formatedData.accessData.map(data => {
      let obj = map_protocol_sections.find(el => el.id === data.id);
      return (
      {
        // title:data.title,
        // description:data.description,
        id : data.id,
        ischecked : obj !== undefined ? obj.ischecked:false ,  
      }
  )})
});
  useEffect (()=> {
    if(dashBoardState.formatedData.accessData) {
      if(dashBoardState.formatedData.accessData !== acessdata )
      {
        console.log('Use Effect called from Oppurtunity');
        setacessdata(dashBoardState.formatedData.accessData);
      }
  return() => {
  }
  }},[dashBoardState.formatedData.accessData])
const [boolean,setboolean] = useState({
    asstvalue: false,
    domainvalue: false,
    isenable : false,
    enable : false
});

let isFullscreen, setIsFullscreen;
let errorMessage;
const maximizableElement = useRef(null);
try {
  [isFullscreen, setIsFullscreen] = useFullscreenStatus(maximizableElement);
} catch (e) {
  errorMessage = "Fullscreen not supported";
  isFullscreen = false;
  setIsFullscreen = undefined;
}
const handleChange = (e,{name,value}) => {
 newData[name]= value
 if (name === "asset"){
  if(!value) {
   newData.errmsgasst = <ErrorMsg>Input not valid</ErrorMsg>
   boolean.isenable = true;
  } else {
    newData.errmsgasst = ""
    boolean.isenable = false
  }
}
if (name === "domain") {
  if(!value) {
    newData.errmsgdom = <ErrorMsg>Input not valid</ErrorMsg>
    boolean.enable = true
  } else {
    newData.errmsgdom = ""
    boolean.enable = false
  }
}
  // const {value, name} = e.target;
  // let errasset = "";
  // if(name === "asset") {
  //   console.log(value)
  //   if (!value){
  //     setboolean({asstvalue : true})
  //     setboolean({isenable : true})
  //     errasset = <ErrorMsg>Input field should not be empty</ErrorMsg>
  //   }
  //   else {
  //     setboolean({asstvalue : false})
  //     setboolean({isenable : false})
  //   }
  // } 
  
  // setnewData({asset : value})
  
  // setnewData({errmsgasset : errasset});
  setnewData({...newData.errmsgasst});
  setnewData({...newData.errmsgdom})
  setnewData({...newData})
 
}


const handleCheck = (id) => {

for (let i=0 ;  i++;){

  const dd = itemData[i].id
  console.log("dd" , dd)
  const cc = itemData[i].ischecked
  console.log ("cc" , cc)
  if (id===dd) {
    return cc
  }
  else {
    return false
  }
}
// if(itemData){
//   var newArray = [];
//  newArray = itemData.filter(function (el) {
//   return el.id === id;
//    // Changed this so a home would match
//  });
//  console.log("new",newArray);
// //  console.log("che", newArray[0].ischecked);

//  return newArray[0].ischecked
// }
}
const handleCheckChange = (e,{checked},id) =>{
  let mapProtocols = newData.mapProtocol;
  let obj =mapProtocols.find(proto =>proto.id === id)
  let index = mapProtocols.indexOf(obj)
  if (index!= -1) {
    obj["ischecked"]=checked;
     mapProtocols[index]=obj;
  }
setnewData({...newData,mapProtocol:[...mapProtocols]})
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
const handleExitFullscreen = () => 
  {
      document.exitFullscreen();
  }
const handleSetFullScreen = () => {
    setIsFullscreen();
}
const renderHtml = (html) => {
  if(html === undefined || html === '') return;
  return html.replace(/<[^>]*>/g,'')
}
  return (
    <div>
      {/* <AppSideBar
        title={<>{ !isFullscreen &&<Icon name="expand" onClick={handleSetFullScreen}></Icon>}</>}
        direction="right"
        animation="overlay"
        width="very wide"
        onHide={() => toggleSideBarvisibleInformation(false)}
        visible={visibleInformation}
        onClick={() => toggleSideBarvisibleInformation(false)}>
         <MaximizableContainer ref={maximizableElement} isFullscreen={isFullscreen}>
           
           <div>{isFullscreen && <RightIcon name="times" onClick={handleExitFullscreen} />}
           <GridContainer>
                  <Grid column={3} padded>
                      <Grid.Column width={10}>
                      <TypoTittle>
                      <Headers>Edit Assessments
                          </Headers>
                      </TypoTittle>
                      </Grid.Column>
                      <Grid.Column width={10}>
                      <TypoTittle>
                      <Headers>Type name to Add</Headers>
                      </TypoTittle>
                      </Grid.Column>
                      </Grid> </GridContainer>
                      <div style={{ backgroundColor: `#F4F5F8`,paddingleft : `20px`,paddingtop : `10px`, height:'100%'}}>
                          <Grid columns="equal" padded >
                              <Grid.Row stretched>
                                  <Grid.Column >
                                  <TypoTittle><RegularContent>Asseements name *</RegularContent>
                                  </TypoTittle>
                                  <StyledInput 
                                  name="asset"
                                  value = {newData.asset}
                                  onChange={handleChange}
                                  error = {boolean.isenable}
                                   ></StyledInput> {newData.errmsgasst}
                                  </Grid.Column>
                              </Grid.Row>
                              <Grid.Row stretched>
                                  <Grid.Column >
                                  <TypoTittle><RegularContent>Domain name *</RegularContent></TypoTittle>
                                  <StyledInput 
                                  name="domain"
                                  value = {newData.domain}
                                  onChange={handleChange}
                                  error = {boolean.enable}
                                  ></StyledInput>
                                  <Dropdown placeholder='Skills' search fluid multiple selection options={options} />
                                  {newData.errmsgdom}
                                  </Grid.Column>
                              </Grid.Row>
                              <Grid.Row stretched>
                                  <Grid.Column>
                                  <TypoTittle>
                                  <Headers>Map Protocal Section</Headers>
                                  </TypoTittle> 
                                  </Grid.Column>
                              </Grid.Row>
                              <Grid.Row stretched>
                                  <Grid.Column>
                                   {acessdata
                                   .map((info,i) => (
                                    <AccContainer>
                                    <Accordion>
                                    
                                        <Accordion.Title
                                        active={accboolean.activeIndexs.includes(info.id)}
                                        index={info.id}
                                        onClick={handleClick}
                                        >
                                    <Grid padded>
                                        <Grid.Column width={2}>
                                    <Checkbox 
                                      checked={newData.mapProtocol[i].ischecked} onChange={(e,data)=>handleCheckChange(e,data,info.id)}
                                    /></Grid.Column>
                            <Grid.Column width={12}><RegularContent>
                              {renderHtml(info.title)}
                              
                              </RegularContent></Grid.Column>
                                    <Grid.Column width={2}><Icon name="angle down"></Icon></Grid.Column>
                                    </Grid></Accordion.Title>
                                    <Accordion.Content 
                                    active={accboolean.activeIndexs.includes(info.id)}
                                    >
                                      <Grid padded="horizontally">
                                          <Grid.Row >
                                          <Grid.Column width={16}><RegularContent>
                                            {renderHtml(info.description)}
                                            
                                            </RegularContent></Grid.Column></Grid.Row>
                                      </Grid>
                                    </Accordion.Content>
                                    </Accordion></AccContainer>
                                   ))} 
                                  </Grid.Column>
                              </Grid.Row>
                              <Grid.Row stretched>
                                  <ButtonContainer>
                                      <PrimaryButton small
                                      disabled = {boolean.isenable || boolean.enable }
                                      onClick = {()=>{
                                        handleEdit(newData.asset,newData.domain,newData.mapProtocol,id,category);
                                        toggleSideBarvisibleInformation(false);
                                      }}
                                      >Save</PrimaryButton>
                                  </ButtonContainer>
                              </Grid.Row>
                          </Grid></div>
                     
           </div>
           </MaximizableContainer>
      </AppSideBar> */}
     
      <Draggable draggableId={id} key={id} index={index} isDragDisabled={dashBoardState.role==Roles.RoleOptions[0].value?false:true}>
      {(provided, snapshot) => (
        <OpportunityContainer
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging}

        > 
        <AccessSegment>
        <Grid>
        <Grid.Row>
        <Grid.Column width={1}>
        {
          category==="non_crf"&& (typeof domains ==="undefined"||domains.length===0)?
          <LeftIcon category ="idontknow" name="ellipsis vertical" />:
          <LeftIcon category ={category} name="ellipsis vertical" />
        }
                
          </Grid.Column>
            <Grid.Column width={10} style={{wordBreak:'break-word',fontFamily:"Segoe UI Regular"}} >
            {name}</Grid.Column>
            {
              dashBoardState.role==Roles.RoleOptions[0].value &&
             <Grid.Column floated="right" width={4} style={{paddingRight:'5%'}} >
            <RightIcons style={{cursor:'pointer'}} size="small" ><Icondelete
            name="trash alternate"
            content="Confirm Delete?"
            handleDeleteCB={()=>handleDelete(name,domain,category,id)}
            /></RightIcons>
            { category !== 'idontknow' &&
            <RightIcons style={{cursor:'pointer'}} onClick={() => {
              //toggleSideBarvisibleInformation(true);
              toggleSideBar(category,id,name,domain,labels,domains);
              // dashBoardDispatch({type:'TOGGLESIDEBAR',payload:true});
              // dashBoardDispatch({type:'ISCRFEDIT',payload:true})
            }} 
              name="pencil alternate" size="small" />}
        </Grid.Column>
            }
     
        </Grid.Row>
        </Grid> 
            <DeleteFailureModal status={dashBoardState.showmodel.status} message={dashBoardState.showmodel.message}/>
          </AccessSegment>
        </OpportunityContainer>
      )}
    </Draggable>
   
    </div>
  )
}

export default React.memo(Opportunity);