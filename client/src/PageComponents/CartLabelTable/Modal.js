import React,{useState} from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,

} from "semantic-ui-react";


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
export default function DeveloperModal(props) {
  const [data,setdata] = useState();
  const [uniquename,setUniqueName]=useState(false);
  const [ablebutton,setAbleButton]=useState(true);
  let labelnames = props.Name.map(ss => {
    return ss.label_name.toLowerCase()
  })
  console.log("labelname",labelnames);

  const handleChange = (e,results)=>{
    if(results.value.length > 0){
      setAbleButton(false);
    }else {
      setAbleButton(true);
    }
    if(labelnames.includes(results.value.trim().toLowerCase())){
              setUniqueName(true)
            }else{
              setUniqueName(false)
            }
    setdata(results.value);
  }
  const handlebutton = () => {
    console.log("details",data)
    props.handleadd(data);
    props.onClose();
  }
  return  (
    <Modal size="small"  open={props.open} closeOnDimmerClick>
      <Modal.Actions>
        <Header>
          <RowOne>
            <ModalHeading>Create New Label</ModalHeading>
            <CloseButton
            style={{cursor : 'pointer',marginTop:'1%'}}
              name="close"
              size="small"
              circular
              onClick={props.onClose}
            />
          </RowOne>
        </Header>
        <Grid>
          <Grid.Row >
            <Grid.Column width={16}>
              <StyledForm>
                <StyledForm.Group widths="equal">
                  <StyledForm.Input
                    label="Label Name *"
                    style={{ paddingRight: "15px",width:'103%' }}
                    onChange={handleChange}
                  />
                </StyledForm.Group>
              </StyledForm>
            </Grid.Column>
            <Grid.Column width={10}>
            {uniquename?(<ErrorMsg style={{paddingLeft:'4%',textAlign:'left'}}>Label Name should be unique</ErrorMsg>):null}
            </Grid.Column>
          </Grid.Row>
        </Grid>
        <Grid>
          <Grid.Row style={{marginBottom : '1%'}} >
            <Grid.Column width={8}>
              <StyledButton size="mini" basic>
                <TextIcon onClick={props.onClose}>Cancel</TextIcon>
              </StyledButton></Grid.Column>
              <Grid.Column style={{paddingRight:'48%'}}width={8} >
              <Button primary onClick={handlebutton} disabled={ablebutton||uniquename} >Add</Button>
              </Grid.Column>
          </Grid.Row>
        </Grid>
      </Modal.Actions>
    </Modal>
  );
}

