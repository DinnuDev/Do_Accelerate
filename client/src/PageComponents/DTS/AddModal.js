import React, { useState, useContext } from 'react'
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,

} from "semantic-ui-react";
import { AppContext } from '../../Store/AppContext';
import {addquicklink} from '../../Services/DTSServices';
import styled from "styled-components";

const TextIcon = styled.h4`
  color: #9d9d9d;
`;



const StyledButton = styled(Button)`
  color: white;
`;

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    margin-right: 10px;
    padding-top: 10px;
    padding-right: 450px;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;

const ModalHeading = styled.h4`
  font-weight: 900;
  padding-bottom: 30px;
  padding-left: 15px;
  padding-top: 10px;
  text-align: left;
`;

const StyledForm = styled(Form)`
text-align:left;
padding: 0px 15px 0px 15px;
`;


 const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`; 
export default function AddModal(props) {
    const { appState, appDispatch } = useContext(AppContext)
  const [data,setdata] = useState({
                "doc_types": "quick_links",
                "study_code": props.studycodevar,
                "page" : "DTS_SHOPPING",
                "title": "",
                "href": ""
    });
    const [errmsgLink,seterrmsgLink] = useState(false)
    const [errmsghref,seterrmsghref] = useState(false)
   const [uniquename,setUniqueName]=useState(false);
   const [linkable,setlinkable]=useState(true);
   const [linkable2,setlinkable2]=useState(true)
   const [hrefable,sethrefable] = useState(true);
   const [hrefable2,sethrefable2] = useState(true)
   const [validhref,setvalidhref] = useState(false)
   let linkName = props.DuplicateLink.map(ss=> {
     return ss.title.toLowerCase()
   })
   let hrefName = props.DuplicateLink.map(ss => {
     return ss.href.toLowerCase()
   })

const reset = () => {
    sethrefable(true)
    sethrefable2(true)
    setlinkable2(true)
    setlinkable(true)
    seterrmsgLink(false)
    seterrmsghref(false)
    setUniqueName(false)
    setvalidhref(false)
}
const handleChange = (e,results) => {
    
    // if(results.value.length > 0){
    //    setAbleButton(false);
    //  }else {
    //    setAbleButton(true);
    //  }
    if(results.name === "title"){
      if(linkName.includes(results.value.trim().toLowerCase())){
        setUniqueName(true)
        setlinkable2(true)
      } else {
        setUniqueName(false)
        setlinkable2(false)
      }
        if(results.value === ""){
            seterrmsgLink(true)
            setlinkable(true)
        } else {
           seterrmsgLink(false)
           setlinkable(false)
        }
    }
    if(results.name === "href"){
      var regexp = /^(?:http(s)?:\/\/)/
    if (regexp.test(results.value)){
      setvalidhref(false)
      sethrefable(false)
    } else{
      setvalidhref(true)
      sethrefable(true)
    }
        if(results.value === ""){
          seterrmsghref(true)
          sethrefable2(true)  
        }else {
           seterrmsghref(false)
           sethrefable2(false) 
        }
    }
    setdata({
        ...data,
        [results.name] : results.value
    })
    
    console.log("results",results)
}
  const handlebutton = () => {
    addquicklink(data).then(res => {
        if (res && res.data.status === "SUCCESS") {
            var addeddata = {
                ...data,
                "created_by": res.data.created_by,
                "created_on": res.data.created_on,
                "id" : res.data.id,
                "_etag":res.data.etag[0]['_etag']
            }
        appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: "Quicklinks added", type : "success",  time: new Date()}})
        props.handleadd(addeddata)
        } else {
         appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: "not added", type : "error",  time: new Date()}})     
        }
      })
      //props.getdata({data})
      
    console.log("dtsdata",data)
  }
  return  (
    <Modal size="small"  open={props.open} closeOnDimmerClick>
      <Modal.Actions>
        <Header>
          <RowOne>
            <ModalHeading>Create New QuickLink</ModalHeading>
            <CloseButton
            style={{cursor : 'pointer',marginTop:'1%'}}
              name="close"
              size="small"
              circular
              onClick =  {()=>{
                  reset();
                  props.onClose()
              }} 
            />
          </RowOne>
        </Header>
        <Grid>
          <Grid.Row >
            <Grid.Column width={16}>
              <StyledForm>
                <StyledForm.Group widths="equal">
                  <StyledForm.Input
                    label="Quick Link Name*"
                    style={{ paddingRight: "15px",width:'103%' }}
                    onChange={handleChange}
                    name = "title"
                  />
                </StyledForm.Group>
              </StyledForm>
            </Grid.Column>
            <Grid.Column width={10}>
            {errmsgLink ?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Link Name is Mandatory</ErrorMsg>):null}
            {uniquename ? (<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Link Name should be Unique</ErrorMsg>): null}
</Grid.Column>
          </Grid.Row>
          <Grid.Row >
            <Grid.Column width={16}>
              <StyledForm>
                <StyledForm.Group widths="equal">
                  <StyledForm.Input
                  type="url"
                    label="Link URL *"
                    style={{ paddingRight: "15px",width:'103%' }}
                    onChange={handleChange}
                    name = "href"
                  />
                </StyledForm.Group>
              </StyledForm>
            </Grid.Column>
            <Grid.Column width={10}>
            {validhref ? (<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Provide valid Link Url</ErrorMsg>) :null}
            {errmsghref?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Link Url is Mandatory</ErrorMsg>):null}
</Grid.Column>
          </Grid.Row>
        </Grid>
        <Grid>
          <Grid.Row style={{marginBottom : '1%'}} >
            <Grid.Column width={8}>
              <StyledButton size="mini" basic>
                <TextIcon onClick =  {()=>{
                  reset();
                  props.onClose()
              }}>Cancel</TextIcon>
              </StyledButton></Grid.Column>
              <Grid.Column style={{paddingRight:'48%'}}width={8} >
              <Button primary onClick =  {()=>{
                  handlebutton();
                  props.onClose()
              }} disabled={linkable || linkable2  || hrefable2 || hrefable} >Add</Button>
              </Grid.Column>
          </Grid.Row>
        </Grid>
      </Modal.Actions>
    </Modal>
  );
}

