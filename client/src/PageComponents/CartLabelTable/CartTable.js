
import React,{useState,useEffect,useContext} from 'react';
import styled from "styled-components";
import { Grid,Table,Button,Image,Segment,Confirm, MessageList, Card, Container } from "semantic-ui-react";
import { SubHeadings, Content, StudyDetailsHeading, StudyDetailsContent, ComponentTitle } from '../../Components/Typography/Typography'
import Carddata from "../../Store/acessdata.json";
import DeveloperModal from "./Modal";
import {fetchCartLabel,addlabel,updatelabel,getcartLabelsdata,validateCart} from "../../Services/StudyDashBoardServices";
import { AppContext } from "../../Store/AppContext";
import DownloadModal from "../../Components/DownloadModal/DownloadModal";
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext';
import Roles from '../../Utils/Roles.json';
import {ECSSmallTitle} from '../../Components/Headings/headings';
import Messages from "../../Utils/messages.json";
import {dateFormat} from '../../Utils/DateFormatAmPm.js'
import messages from '../../Utils/messages.json';
const CartGrid = styled.div`
    &&&&&&&{
       border-top: 4px solid #0460a9;
        background: #fff;
        box-shadow: 0 3px 10px 0 rgba(10,10,10,0.16);
        padding: 30px;
        margin-top: 38px;
        width: 100%!important;
            && .row {
            // background-color : #F1F9FF;
                border-left : 3px solid white;
            }
            // && .row:hover {
            //     background-color : #F1F9FF;
            //     border-left : 3px solid #0460A9;
            // }
    }
   
`;
const NewLabelButton = styled(Button)`{
    &&&& {
        background-color: ${props => props.includeshopping ? 'grey' : '#0460A9'};
        color: white;
       // margin-left : 600px;
        border-radius: 0;
        height: 33px;
        width:135px;
    }
}`;
const ReviewButton = styled(Button)`{
    &&&& {
        background-color : white;
        height : 2rem;
        font-family : Segeo UI Regular;
        font-size : 10px;
        color : #0460A9;
        border-radius : 0;
        border : 1px solid #0460A9;
        width : 110px;
    }
}`
const ButtonText = styled.div`
text-align: left;
  font-size: 11px;
  font: Regular  Segoe UI;
  letter-spacing: 0px;
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`;
const SubText = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Regular";
    font-weight: 500;

`;

function CartTable(){
    const [labeldata,setdata] = useState([]);
    const { appState, appDispatch } = useContext(AppContext);
    const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
    const [openFieldModal, toggleFieldModal] = useState(false);
    const [countvalues,setcountvalue] = useState(0);
    const [validate,setValidate]=useState(false)
    const [open,setopen]=useState(false);
    const [openAlsModal, setopenAlsModal] = useState({
        status: false,
        state: 'Validating',
        data: [],
        flag: 0,
        validationMessage: ''
      })
    let shoppingstatus=labeldata.map((ss)=>{
        return ss.label_status
    })
    let includeshopping=shoppingstatus.includes("Shopping")
    console.log("shoppingstatus",shoppingstatus,includeshopping)
    const closeFieldModal = () => {
    toggleFieldModal(false);
  };
    
    const handleadd = (value) => {
        var today=new Date();
        var dd=today.getDate()
        var mm=today.getMonth()+1
        var year=today.getFullYear()
        if(dd<10) 
       {
       dd='0'+dd;
      } 

      if(mm<10) 
      {
       mm='0'+mm;
    }
    today = mm+'/'+dd+'/'+year;
    console.log("today",today)
        var Data = {
                "doc_types": "cart_label",
                "study_code": appState.studyCode,
                "cart_label_name": value,
                "status": "Shopping",
                "created_by": localStorage.getItem('userName'),
                "created_on": today,
                "updated_by": "",
                "updated_on": ""
    };

  addlabel(Data).then((response)=>{
   console.log("addlabel",response)
   appDispatch({type:'LABEL_ID',payload:response.data.id})
   appDispatch({type:'LABEL_NAME',payload:value})
   
  var addlabel={
        cmt_count: 0,
        crf_cart_count: 0,
        ecs_cart_count: 0,
        label_id: response.data.id,
        label_name: value,
        label_status: "Shopping",
        updated_on: "",
        indexvalue: countvalues+1
    }
    setcountvalue(countvalues+1)
    let mapdata = labeldata
    /*.sort((a,b) => {
        return a.indexvalue - b.indexvalue
  })*/
    setdata([addlabel,...mapdata])
    appDispatch({type:'CART_LABEL',payload:[...appState.cart_label,addlabel]})
    appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.cartLabel, type : "success", class: 'successType', time: new Date()}})

  })
//var updateddata = Carddata.push(Data);
   //setdata(updateddata)
   

    }
const handlebutton = () => {
    toggleFieldModal(true)
   
}
const handleUpadatelable=(dataa)=>{
    setopenAlsModal({ status: true, state: 'validating', data: [], flag: 1,validationMessage: '' })
    validateCart(appState.studyCode).then((res)=>{
     if(res.data.status=="SUCCESS"|| (res.data.status=="FAILURE" && res.data.results.CheckActions.length==0 && res.data.results.CheckSteps.length==0 && res.data.results.Checks.length==0 && res.data.results.DerivationSteps.length==0 && res.data.results.Derivations.length==0 && res.data.results.Fields.length==0 && res.data.results.Folders.length==0 && res.data.results.Forms.length==0 && res.data.results.MasterDashboardMatrix.length==0)){
        setopenAlsModal({ status: false, state: '', data: [], flag: 0,validationMessage: '' })
          setValidate(false)
            dataa["label_status"]="Review"
    var updateItem={
        ...dataa,
        "doc_types": "cart_label",
    }
     let updatelabelvalues=labeldata.map((ld)=>{
            if(ld.id==dataa.id){
               // ld["label_status"]="Sent for review"
            }
          return ld
        })
        
        setdata([...updatelabelvalues])
getcartLabelsdata(appState.studyCode).then((response)=>{
   
    let responsedata=response.data.result.cart_label
    
    let filteredata
    let updatedata=responsedata.filter((rd)=>{
        if(rd.id==dataa.label_id){
        filteredata=rd
        }
       return rd.id==dataa.label_id
    })
   
    filteredata.status="Review"
    updatedata[0].status="Review"

    updatelabel(filteredata).then((res)=>{
        console.log("in carttable.js", res.data.etag,filteredata);
        filteredata['_etag'] = res.data.etag[0]['_etag'];
        appDispatch({type:'LABEL_ID',payload:''})
          appDispatch({type:'LABEL_NAME',payload:''})
          fetchCartLabel(appState.studyCode).then((responselabel)=>{
           let count = 0
      let numbers = responselabel.data.cart_count_details.map((dd) => {
    count++
    return {
        ...dd,indexvalue : count
    }
}).sort((a,b) => {
    return b.indexvalue-a.indexvalue
})
//setcountvalue(count)
setdata([...numbers])
          })
    })
})
appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.cartSendReview.replace('labelName',dataa.label_name), type : "success", class: 'successType', time: new Date()}})
     }
      else{
        setopenAlsModal({
            status: true,
            state: 'error',
            data: res.data.results,
            flag: 2,
            validationMessage: 'Cart Items validation'
          })
          setValidate(true)

      }
  })

    // updatelabel(updateItem).then((res)=>{
    //     console.log("handleUpadatelable",res)
    //     let updatelabelvalues=labeldata.map((ld)=>{
    //         if(ld.id==data.id){
    //             ld["label_status"]="Sent for review"
    //         }
    //       return ld
    //     })
    //     console.log("updatelabelvalues",updatelabelvalues)
    //    // setdata([...updatelabelvalues])
    // })
}
/*useEffect(() => {
    const info = localStorage.getItem('my-data');
    if(info){
        setdata(JSON.parse(info));
    }
    localStorage.setItem('my-data',JSON.stringify(data))
})*/

useEffect(()=>{
fetchCartLabel(dashBoardState.formatedData.studyDetails.study_code).then((res)=>{

let cartlabelid=res.data.cart_count_details.filter((cd)=>{
    return cd.label_status=="Shopping"
})
if(cartlabelid.length){
appDispatch({type:'CART_LABEL',payload:res.data.cart_count_details})
appDispatch({type:'LABEL_ID',payload:cartlabelid[0].label_id})
appDispatch({type:'LABEL_NAME',payload:cartlabelid[0].label_name})
}else{
  appDispatch({type:'LABEL_ID',payload:''}) 
  appDispatch({type:'LABEL_NAME',payload:''})
}
let count = 0
let numbers = res.data.cart_count_details.map((dd) => {
    count++
    return {
        ...dd,indexvalue : count
    }
}).sort((a,b) => {
    return b.indexvalue-a.indexvalue
})
setcountvalue(count)
setdata([...numbers])
})
},[]);
const closeAlsModal = () => {
    setopenAlsModal({ status: false, state: '', data: [], flag: 0 })
  }
    return(
        <React.Fragment>
        <DownloadModal downloadData={openAlsModal} downloadmModalClose={closeAlsModal}   modalType = 'cart' />
          

        <CartGrid style={{maxHeight : '337px', overflowY : "auto"}}>

        <Container fluid >
        <Grid>
       
    <Grid.Column  width={4}>
      <ComponentTitle >Cart </ComponentTitle>
      {/*<SubText >Shopping</SubText>*/}
      
    </Grid.Column>
    <Grid.Column width={9}>
    {
        !includeshopping && labeldata.length ?(
     <ErrorMsg>
    Please create a new label to be able to perform any actions
    </ErrorMsg>
        ):null
    }
    {
        validate?(  <ErrorMsg>
   There are errors in the Cart. Kindly rectify them before sending for review
    </ErrorMsg>):null
    }
   
    </Grid.Column>
    {
        dashBoardState.role==Roles.RoleOptions[0].value && 
        <Grid.Column floated="right" width={3}>
      <NewLabelButton style={{float:'right'}} onClick={handlebutton} disabled={includeshopping} ><ButtonText>Create new Label</ButtonText></NewLabelButton>
      <DeveloperModal
            open={openFieldModal}
            onClose={closeFieldModal}
            closeOnDimmerClick
            handleadd={handleadd}
            Name = {labeldata}            
          ></DeveloperModal>
    </Grid.Column>
    }
   
    
    </Grid>
    </Container>
    <Container fluid>
<Grid columns='equal' divided='vertically' >

<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>Label ID</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>Label Name</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>CRF Screens</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>ECS</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>Comments</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder',fontFamily: "Segoe UI Regular"}}>Status</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder', width:'120px',fontFamily: "Segoe UI Regular"}}>'Sent for review' <br/>Date</Grid.Column>
<Grid.Column style={{textAlign : 'center',fontWeight:'bolder', width:'120px',fontFamily: "Segoe UI Regular"}}></Grid.Column>

{labeldata.map((data,index) => (
    <Grid.Row style={{fontFamily: "Segoe UI Semibold"}} >
    <Grid.Column style={data.label_status === "Shopping" ? {textAlign : 'center',fontWeight:'bolder',paddingTop : '10px'}: {textAlign : 'center',fontWeight:'bolder'}}>{data.indexvalue}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{textAlign : 'center',fontWeight:'bolder',paddingTop:'10px'} : {textAlign : 'center',fontWeight:'bolder',paddingTop:'7px'}}>{data.label_name}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{textAlign : 'center',fontWeight:'bolder',paddingTop:'10px'}: {textAlign : 'center',fontWeight:'bolder'}}>{data.crf_cart_count}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{textAlign : 'center',fontWeight:'bolder',paddingTop:'10px'}: {textAlign : 'center',fontWeight:'bolder'}}>{data.ecs_cart_count}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{textAlign : 'center',fontWeight:'bolder',paddingTop:'10px'}: {textAlign : 'center',fontWeight:'bolder'}}>{data.cmt_count}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{textAlign : 'center',color: '#5291DD',fontWeight:'bolder',paddingTop:'10px'}:{textAlign : 'center',color: '#5291DD',fontWeight:'bolder'}}>{data.label_status}</Grid.Column>
    <Grid.Column style={data.label_status === "Shopping" ?{width:'120px', textAlign : 'center',fontWeight:'bolder',paddingTop:'10px'}:{width:'120px', textAlign : 'center',fontWeight:'bolder'}}>{dateFormat(data.updated_on)}</Grid.Column>
    <Grid.Column style={{textAlign : 'center',fontWeight:'bolder', width:'120px'}}>{data.label_status === "Shopping" &&  dashBoardState.role==Roles.RoleOptions[0].value ?
    <>
        <ReviewButton style={{float : 'right', width:'120px'}} disabled={!(data.crf_cart_count > 0 || data.ecs_cart_count > 0)} onClick={()=>setopen(true)}>Send for review</ReviewButton>
         <Confirm
          open={open}
          content={Messages.cartReview}
          onCancel={()=>{setopen(false)}}
          onConfirm={()=>{setopen(false)
              handleUpadatelable(data,index)}}
        /></> : ''}</Grid.Column>
    </Grid.Row>
))}
</Grid>
</Container>
       {/* <Table basic='very' selectable>
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell style={{textAlign : 'center'}}>Label ID</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>Label Name</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>CRF's</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>Checks</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>Comments</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>Status</Table.HeaderCell>
        <Table.HeaderCell style={{textAlign : 'center'}}>Updated On</Table.HeaderCell>
        <Table.HeaderCell></Table.HeaderCell>
      </Table.Row>
    </Table.Header>

    <Table.Body>
    {labeldata.map((data,index) => (
        <Table.Row >
    <Table.Cell style={{textAlign : 'center'}}>{index+ 1}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.label_name}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.crf_cart_count}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.ecs_cart_count}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.cmt_count}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.label_status}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.created_on}</Table.Cell>
        <Table.Cell style={{textAlign : 'center'}}>{data.label_status === "Shopping"?
        <ReviewButton onClick={()=>handleUpadatelable(data,index)}>Sent for Review</ReviewButton> : ''}</Table.Cell>
      </Table.Row>
    ))}
      
    </Table.Body>
  </Table>*/}
        </CartGrid>
        </React.Fragment>
    )
}
export  {CartTable}



