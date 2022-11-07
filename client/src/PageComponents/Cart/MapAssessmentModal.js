import React,{useState,useEffect} from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,
  Dropdown,
  
  GridColumn,
  GridRow
} from "semantic-ui-react";

import Post from "../../Store/demographics.json";
import styled from "styled-components";
import messages from "../../Utils/messages.json";



const StyledDropdown = styled(Dropdown)`
  &&&& {
    border: 1px solid #0460a9; 
    width:85%
 
  }
  &.ui.selection.active.dropdown .menu {
    border: 1px solid #0460a9;
  }
`;


const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    /* margin-left: 400px;
    padding-top: 10px;
      
    padding-right: 450px; */
    color: #0460a9;
    border: 1px solid #0460a9;
    
  }
  background-color: #f1f9ff;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
   padding-bottom: 30px;
  padding-left: 15px;
  padding-top: 10px;
`;

const ModalHeading = styled.h4`
font-weight: 900;
  text-align: left;
  // font-weight: 900;
 
  // text-align: left;
`;
const SubHeading = styled.h4`
  font-weight: 700;
 // padding-bottom: 30px;
  //padding-left: 15px;
 // padding-top: 10px;
  //text-align: left;
`;



const StyledGrid = styled(Grid)`
justify-content:center;
    padding-top: 15em;
`;
  
export default function MapAssessmentModal(props) {
    const [slectedassessment,setSA]=useState({})
    const [isenabled,serISE]=useState(false)
    const [msgshow,setmsgshow]=useState(false)
    const  [displayvalue,setdv]=useState('shiva')
    const [options,setoptions] = useState([])
     const [customField,handleCustomField] = useState({
    PreText:'',
    FieldOID : "51"+Date.now(),
    ControlType :'',
    ViewRestrictions :'',
    EntryRestrictions :'',
    IsVisible:true,
    IsCustom:true,
    ALSFieldOID:''
  });
  const [update,setUpdate]=useState(false)
  const [flag,setflag]=useState(false)
  
    const closemodal = ()=>{
   serISE(false) 
   props.closemodal()
    }
    const handleMapFilter=(e,result)=>{
  console.log(result)
  if(result.value.length>0){
    console.log(result.options.filter(f=>f.value===result.value)[0].text)
    setdv(result.options.filter(f=>f.value===result.value)[0].value)
    serISE(true)
  }
  setSA(result)
    }
    useEffect(()=>{
    setdv(props.dropdownvalue.value)
    setflag(false)
    if(props&& props.dropdownvalue && props.dropdownvalue.value &&typeof props.dropdownvalue.value && props.dropdownvalue.value.length ){
      setUpdate(true)
    }else{
      setUpdate(false)
    }
    setoptions(props.displayfiltername)
   
    },[props.dropdownvalue,props.displayfiltername])
    function handleAdd(){
        console.log("add")
        let namevalue=slectedassessment.options.filter((op)=>{
            if(op.key==slectedassessment.value){
                return op.text
            }
        })
        console.log("namevalue",namevalue)
        serISE(false)
       props.assignassessment(slectedassessment,props.ids,namevalue)
        setSA({})
    }
  return  (
    <Modal size="small"  open={props.isOpenmodal} closeOnDimmerClick>
      <Modal.Actions style={{padding:'29px'}}>
        <Header>
          <RowOne>
         
            <ModalHeading>Map Assessment</ModalHeading>
            <CloseButton
              name="close"
              size="small"
              circular
              style={{cursor: 'pointer'}}
              onClick={()=>closemodal()}
            />
          </RowOne>
        </Header>
        {
          props.showsuccess&& 
          <Grid>
          <GridRow>
          <GridColumn style={{textAlign:'center'}}>
          <Icon.Group size='huge'>
         <Icon size='big' name='circle outline' style={{color:'#0460A9'}}/>
          <Icon name='check'style={{color:'#0460A9'}} />
         </Icon.Group>
         <SubHeading>{messages.Mapassessment}</SubHeading>
          </GridColumn>
          </GridRow>
          </Grid>
        }
        {
          !props.showsuccess&&
  <StyledGrid >
         <StyledGrid.Row >
          <SubHeading>Assessments</SubHeading>
         </StyledGrid.Row >
        
        <StyledGrid.Row >
        {/* <Dropdown placeholder="Select Control" style={{border : '1px solid #9D9D9C',borderRadius:'4px'}} value={displayvalue} fluid selection options={props.displayfiltername} name="ControlType" onChange={handleMapFilter}/>*/}
      
             <StyledDropdown
    placeholder='Select Assessment'
    fluid
    selection
    defaultValue={'ebcc98b8-45e8-4b70-9099-1d13f377de6b'}
    //value={customField.ControlType}
    value={displayvalue}
    options={options}
   onChange={handleMapFilter}
  />
  </StyledGrid.Row >
          <StyledGrid.Row style={{paddingTop:"13em"}} >
            <Form.Group widths="equal">
              <Button primary disabled={!isenabled} onClick={()=>handleAdd()}>{update?'Update':'ADD'}</Button>
            </Form.Group>
          </StyledGrid.Row>
        </StyledGrid>

        }
       
 
        
       
      </Modal.Actions>
    </Modal>
  );
}

