import React,{useState, useEffect,useContext,forwardRef, useRef, useImperativeHandle } from 'react';
import styled from "styled-components";
import { Tab,Grid, Card,Icon,Menu,Dropdown, Button,Segment,Header} from "semantic-ui-react";
import {SecondaryButton} from "../../Components/Button/ButtonCore";
import {retiveCartDetails} from "../../Services/ECSServices";
import {CrfScreen} from "./CrfScreen";
import {Downloads} from "./Downloads";
//import DeveloperModal from "./DeveloperModal"
import {Check} from "./Check";
//import {Dictionaries} from "./Dictionaries";
import { AppContext } from '../../Store/AppContext';
//import {CrfScreenChecked} from "./CrfScreenChecked";
//import {CrfCompleted} from "./CrfCompleted";
import Roles from '../../Utils/Roles.json';
const SRDescription = styled.div`
text-align: left;
font-size: 8px;
font-weight: regular;
font: Regular 11px Segoe UI;
letter-spacing: 0px;
color: #000000;
opacity: 1;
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
const H2 = styled.h2`
width: 61.5px;
  height: 17.5px;
  font-family: Segoe UI Regular;
  font-size: 1.5rem;
  font-weight: 600;
  text-align: left;
  color: #000000;

`

const StyledButton = styled(Button)`
&&&{
    background-color : white;
    height : 2rem;
    font-family:Segoe UI Regular;
    font-size:10px;
    border-radius : 0;
    //color: white;
    border: 1px solid  #0460A9;
    
}
`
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
             min-width: max-content;
             margin-right:5px;
             height: 28px;
             line-height: 1px;
             width:9em;
         }
     &.ui.fluid.dropdown>.dropdown.icon{
             top: 4px;
             color: #acacac
    }
    &.ui.selection.active.dropdown .menu{
        border: 1px solid #acacac;
    }
    
`;



  
  const Options = [
      {key : 'initialbuild', text:'Initial Build', value:'initialbuild'},
      {key : 'reviewchanges', text:'Review Changes', value:'reviewchanges'},
      {key : 'checks', text:'Checks', value:'checks'}
  ]
export default function HeaderTab(props){
    console.log("header props", props.data)
    const {appState,appDispatch} = useContext(AppContext);
    const childRef = useRef();
    const [openFieldModal, toggleFieldModal] = useState(false);
    const [ecsCartItems,setEcsCartItems]=useState([])
    const [crfItems,setCrfItems]=useState(0)
    const [labels,setlabels]=useState([])
    const [selectedFilter,setSelectedFilter]=useState({})
    const [newWidth,setnewWidth] =useState(false)
    const [download,setdownload] = useState('')
    const [crfcartitems,setcrfcartitems]=useState([])
      
     let displayfiltername=labels && labels.length >0 && labels.map((item,i)=>({key:item["label_id"],text:item["label_name"],value:item["label_id"],type:'specific'}))
const panes = [
    {
      menuItem: <Menu.Item style={{marginRight : '3%'}} ><Header as="h4" style={{fontFamily:'Segoe UI Regular'}}>CRF Screens({appState&&appState.cart_crf_count})</Header></Menu.Item>,
      render: () => <Tab.Pane   attached={false}>
        <CrfScreen ref={childRef} setcartHeader={setcartHeader} setcartHeader1={setcartHeader1} role={props.role} cartdata={props.data} ecscart={ecscart} mapcrfitems={mapcrfitems} crfItemslength={crfItemslength} cartlabels={cartlabels} selectedFilter={selectedFilter}/>
        </Tab.Pane>,
    },
    {
      menuItem: (<Menu.Item style={{marginRight : '3%'}}><Header as="h4" style={{fontFamily:'Segoe UI Regular'}}>ECS ({appState && appState.cart_ecs_count})</Header></Menu.Item>),
      render: () => <Tab.Pane attached={false}>
      <Check ref={childRef} setcartHeader={setcartHeader} setcartHeader1={setcartHeader1} ecsCartItems={ecsCartItems} ecscart={ecscart} crfcartitems={crfcartitems} selectedFilter={selectedFilter} role = {props.role}/></Tab.Pane>,
    },
    // {
    //   menuItem: <Menu.Item style={{marginRight : '3%'}} ><Header as="h4">Dictionaries</Header></Menu.Item>,
    //   render: () => <Tab.Pane attached={false}>
    //       {/* <Dictionaries/> */}<CrfCompleted/>
    //       </Tab.Pane>,
    // },
    // {
    //     menuItem: <Menu.Item style={{marginRight : '3%'}} ><Header as="h4">DQPM</Header></Menu.Item>,
    //     render: () => <Tab.Pane attached={false}><CrfScreenChecked/></Tab.Pane>,
    //   },
    
      {
        menuItem: (props.role==Roles.RoleOptions[0].value)?<Menu.Item style={{marginRight : '3%'}} ><Header as="h4" style={{fontFamily:'Segoe UI Regular'}}>Downloads</Header></Menu.Item>:null,
        render: () => 
        (props.role==Roles.RoleOptions[0].value)?
        <Tab.Pane attached={false}>
        <Downloads  setcartHeader={setcartHeader} codedata={props.data}/>
        </Tab.Pane>:null,
      }
  ]
  const mapcrfitems=(crfcartitemmapping)=>{
  setcrfcartitems(crfcartitemmapping)
  }
  const setcartHeader = () =>{
    setnewWidth(false)
  }
  const setcartHeader1 = () =>{
       setnewWidth(true)
  }
  useEffect(()=>{
setlabels([{cmt_count: 0,
crf_cart_count: 0,
ecs_cart_count: 0,
label_id: "",
label_name: "",
label_status: "",
updated_on: ""},...appState.cart_label.reverse()])
  },[appState.cart_label])
  const ecscart=(ecscartitems)=>{
    console.log("ecscartitems in header",ecscartitems)
    appDispatch({type:"ECSAllCartCount", payload: ecscartitems.length})
    setEcsCartItems([...ecscartitems])
  }
  const handleFilter=(e,result)=>{
    result["placeholder"]="label"
    console.log(childRef,"child")
    if(childRef.current){
     childRef.current.handleFilter(e,result)
    }
  
    setSelectedFilter(result)
  }
  const crfItemslength=(crflength)=>{
    setCrfItems(crflength)
  }
  const closeFieldModal = () => {
    toggleFieldModal(false);
  };
  const cartlabels=(label)=>{
setlabels([{cmt_count: 0,
crf_cart_count: 0,
ecs_cart_count: 0,
label_id: "",
label_name: "",
label_status: "",
updated_on: ""},...label])
   
  }
  const handleChange = (e,data) => {
    setdownload(data.activeIndex)
    if(data.activeIndex === 0) {
       const crfCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["CRF"]
      }
      }
      if(selectedFilter.value !== "") {
        crfCartPayloadData.filters.cart_label_id = selectedFilter.value;
      }
      retiveCartDetails(crfCartPayloadData).then(cartCRFResponse => {
        if(cartCRFResponse.data.status.toLowerCase() === "success") {
        let crfCartItems = cartCRFResponse.data.results.cart_items;
        appDispatch({type:'CART_CRF',payload:crfCartItems})
        appDispatch({type: "CART_CRF_PAGES_COUNT", payload: cartCRFResponse.data.total_results}) 
         appDispatch({type:'currentCRF',payload:0});
           
        } else {
          appDispatch({type:'CART_CRF',payload:[]})
        appDispatch({type :'CART_CRF_PAGES',payload:0});
         appDispatch({type: "CART_CRF_COUNT", payload: 0});
        }
      })
    } else if(data.activeIndex === 1) {
        const ecsCartPayloadData = {
        "study_code": appState.studyCode,
        "doc_types": ["cart_items"],
        "pageNo":1,
        "filters": { 
        "cart_type": ["ECS"]
      }
      }
      if(selectedFilter.value !== "") {
        ecsCartPayloadData.filters.cart_label_id = selectedFilter.value;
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
          appDispatch({type: "CART_ECS_PAGES_COUNT",payload: cartECSResponse.data.total_results }) 
        } else {
          appDispatch({type:'ecs_data',payload:[]})
        appDispatch({type:'CART_ECS_PAGES',payload:0})
          appDispatch({type: "CART_ECS_PAGES_COUNT",payload: 0 }) 
        }
      })
     
    } else {

    }
   }
    return (
        <div  style={
        newWidth === true
          ? { width: "50%" }
          : { width: "100%" }
      }>
      {console.log("datata",download)}
        <Grid >
            <Grid.Row>
            <Grid.Column width={12} style={{justifyContent:"space-around"}}>
                <H2>CART</H2>
                <div style={{fontFamily:'Segoe UI Semibold', fontSize:'1rem'}}>{props.data}</div>
                </Grid.Column>
           {download === 2 ? "":(<Grid.Column  width={4}><StyledDropdown style={{float:'right'}}            
          placeholder="All"
         clearable={true}
         fluid
          selection
          value={selectedFilter.value}
          options={displayfiltername}
          onChange={handleFilter}
           />
           </Grid.Column>)}
        
            </Grid.Row>
            <Grid.Row>
                <Grid.Column width={16} id ="crfCart"><Tab 
        menu={{
            secondary: true, 
            pointing: true,
            color: 'blue',
            style: {
                display : "flex",
              borderBottom: 'none',
             // justifyContent : 'center'
            }
          }}
        panes={panes}
        onTabChange={handleChange}
          ></Tab></Grid.Column>
            </Grid.Row>
        </Grid>
        
        {/* <Tab 
        menu={{
            secondary: true, 
            pointing: true,
            color: 'blue',
            style: {
                display : "flex",
              borderBottom: 'none',
              
            }
          }}defaultActiveIndex={1}
        panes={panes}  ></Tab> */}
         </div>
    
    )
    
}