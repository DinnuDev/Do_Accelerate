import React,{useState,useContext,useEffect} from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,

} from "semantic-ui-react";
import styled from "styled-components";
import {
  SRHeadingOne,
  SRHeadingDesc,
  SRHeadingTwo,
  
} from "../../Components/Headings/headings";
import { AppContext } from '../../Store/AppContext';
import messages from '../../Utils/messages.json';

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

const ModalHeading = styled.div`
  font-weight: 900;
  padding-bottom: 15px;
  text-align: left;
`;
const BodyHeading = styled.div`
  font-weight: 900;
  padding-bottom: 15px;
  text-align: left;
`;

const StyledForm = styled(Form)`
text-align:left;
&.ui.form .field>label{
    padding-bottom: 10px;
    font-family: 'Segoe UI Regular';
}

`;


 const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
    padding-left:0% !important;
`; 
const AmberMessage = styled.div`
    color:#F5A623;
    font-size :13px;
    text-align: justify;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
`;
export default function DraftFormNameEditModal(props) {
  const {appState,appDispatch} = useContext(AppContext);
  const [data,setdata] = useState();
  const [uniquename,setUniqueName]=useState(false);
  const [ablebutton,setAbleButton]=useState(true);
  const [draftformnamevalue,setdraftformnamevalue]=useState('')
  const [emptydraftname,setemptydraftname]=useState(false)
 

  const handleChange = (e,results)=>{
    if(results.value.trim().length > 0){
      setemptydraftname(false)
      setdraftformnamevalue(results.value)
      let draftFormName=appState.ecscountdata.map((SS)=>{
       return SS.DraftFormName.toLowerCase()
      })
      let draftnameInclude=draftFormName.includes(results.value.toLowerCase().trim())
      if(draftnameInclude===false){
      setUniqueName(false)
      }else{
      setUniqueName(true)
      }  
    }
    else{
      setemptydraftname(true)
    }
    //else {
    //   setAbleButton(true);
    // }
    // if(labelnames.includes(results.value.trim().toLowerCase())){
    //           setUniqueName(true)
    //         }else{
    //           setUniqueName(false)
    //         }
    // setdata(results.value);
  }
  const handlebutton = () => {
      console.log("data",props.editselecteditem)
      if(draftformnamevalue.length>0){
     props.addcartitemwithdraftname(props.editselecteditem,draftformnamevalue)
      }else{
         setemptydraftname(true)
      }
  }
  const handleclose = () => {
      setdraftformnamevalue('')
      setUniqueName(false)
      setemptydraftname(false)
      props.closeduplicatedraftnamemodal()
  }

//   useEffect(()=>{
//    setdraftformnamevalue('')
//    setUniqueName(false)
//    setemptydraftname(false)
//   },[props.open])
  return  (
    <Modal size="small"  open={props.open} closeOnDimmerClick>
      <Modal.Actions>
        <Header>
          <Grid style={{padding:'15px'}}>
          <Grid.Row>
          <Grid.Column width={13}>
            <ModalHeading>Update Draft Form Name</ModalHeading>
            {
                props.isEdit===false && <AmberMessage> {messages.duplicatedraftformnamemsg}</AmberMessage>
            }
            
          </Grid.Column>
          <Grid.Column width={3}>
          <CloseButton
            style={{cursor : 'pointer',marginTop:'1%'}}
              name="close"
              size="small"
              circular
              onClick={handleclose}
            />
          </Grid.Column>
          </Grid.Row>
          </Grid>
        
        </Header>
        <Grid style={{paddingRight:'15px',paddingLeft:'15px',paddingBottom:'15px'}}>
        <Grid.Row>
        <Grid.Column>
         <BodyHeading>{props.isEdit===false?"Source Item":"Cart Item"}</BodyHeading>
         {
           typeof props.editselecteditem !== 'undefined' && <div style={{display:'flex',fontSize:'1.25em',fontWeight:'bold'}}>
           <SRHeadingOne>{props.editselecteditem.OID} </SRHeadingOne>&nbsp;:&nbsp;<SRHeadingOne>{props.editselecteditem.DraftFormName}</SRHeadingOne> 
           </div>
         }
        
        </Grid.Column>
        </Grid.Row>
        <Grid.Row>
        <Grid.Column width={15}>
              <StyledForm>
                <StyledForm.Group widths="equal">
                  <StyledForm.Input
                    label="New Draft Form Name"
                    style={{ paddingRight: "15px",width:'103%' }}
                    onChange={handleChange}
                  />
                </StyledForm.Group>
              </StyledForm>
              {uniquename?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>{messages.draftformnameuniquemsg}</ErrorMsg>):null}
              {emptydraftname?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>{messages.draftformnameemptymsg}</ErrorMsg>):null}
        </Grid.Column>
        </Grid.Row>
        <Grid.Row style={{textAlign: 'justify',paddingTop: '30px'}} >
          <Grid.Column>
              <Button primary onClick={handlebutton} disabled={emptydraftname||uniquename}>{props.isEdit===false?"Add to Cart":"Update"}</Button>
          </Grid.Column>
        </Grid.Row>
        {/*
             <Grid.Row>
            <Grid.Column width={10}>
            {uniquename?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Label Name should be unique</ErrorMsg>):null}
            </Grid.Column>
          </Grid.Row>
            */}
         
        </Grid>
        {/*
         <Grid>
          <Grid.Row style={{marginBottom : '1%'}} >
            <Grid.Column width={8}>
              <StyledButton size="mini" basic>
                <TextIcon onClick={props.onClose}>Cancel</TextIcon>
              </StyledButton></Grid.Column>
              <Grid.Column style={{paddingRight:'48%'}}width={8} >
              <Button primary onClick={handlebutton}  >Add</Button>
              </Grid.Column>
          </Grid.Row>
         </Grid>
            */}
     
      </Modal.Actions>
    </Modal>
  );
}

