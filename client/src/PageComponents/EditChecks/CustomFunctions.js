import React, { useState, useEffect, useContext } from "react";
import {
  Icon,
  Button,
  Accordion,
  GridRow, Dropdown,
  GridColumn,
  Grid,
  Input
} from "semantic-ui-react";
import styled from "styled-components";
import { AppContext } from "../../Store/AppContext";
import Roles from "../../Utils/Roles.json";

const PencilIcon = styled(Icon)`
      color: #0460a9;
      cursor: pointer;
  `;
const StyledInput = styled(Input)`
    height: 40px;
    width: 250px;
    & > input{
      border-radius:0px !important;
    }
 `;

const StyledRow = styled(GridRow)`
  &&&&{
    padding: 0 0 0 10px;
  }
  `;

const StyledColumn = styled(GridColumn)`
  &&&&{
    display: flex;
    padding-left: 0px;
  }
  `;
const StyledButtonAdd = styled(Button)`
  &&&&{
      background-color: #0460A9;
      margin-left: 44%;
      margin-top: 7%;
      margin-bottom: 3%;
      position: relative;
  }
  `;
export default function CustomFunctions(props) {

  const [customFunctionData, setcustomFunctionData] = useState(props.data);
  const { appState } = useContext(AppContext);
  const [activeIndex, setactiveIndex] = useState(0);
  const [optionData, setoptionData] = useState([])
  const [closePopup, setClosePopup] = useState(false);
  const [newWidth, setNewWidth] = useState(false);
  const [editCFFeilds, seteditCFFeilds] = useState(false);
  const [validationnameError, setvalidationnameError] = useState(false)
  const [showPencil, setshowPencil] = useState(false)
  const [trackingData, settrackingData] = useState([]);
  const [checkUniqueValidationName, setcheckUniqueValidationName] = useState(false);
  const [currentValidationName, setCurrentValidationName] = useState('')

  useEffect(() => {
    if(props.data.validation_name) {
      setCurrentValidationName(props.data.validation_name);
      }
    return () => {
      setClosePopup(!closePopup);
      setNewWidth(false);
      
    };
  }, []);

  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
    if (newIndex == -1) {
      setshowPencil(false)
    }else{
      if(!editCFFeilds){
        setshowPencil(true)
      }
     
    }
  })
  const fncheckUniqueValidationName = (val) => {
    let _toreturn = false;
    const cartData = appState.ecsCart;
    let value = cartData.filter(item => {
      const name = item.item_type === "check" ? item.CheckName : item.DerivationName;
      return name != "" && name === val && val !== currentValidationName;
    })
    if (value.length > 0) {
      setcheckUniqueValidationName(true)
    } else {
      setcheckUniqueValidationName(false)
    }
  }
  const handleonECSChange = (e, value) => {
    let data = {
      [value.name]: value.value
    }
    if (value.name === "validation_name") {
      fncheckUniqueValidationName(value.value);
      if(value.value === "") {
        setvalidationnameError(true);
      }
    } else {
      setvalidationnameError(false);
    }
    fntrackingData(value.for, value.value, customFunctionData[value.name]);
    let changedValue = { ...customFunctionData, ...data }
    setcustomFunctionData(changedValue);
  }

  const handleAdd = () => {
    props.datamerge(customFunctionData, props.index)
    props.addEcsdata(trackingData,'Customfunction')
  }
  const fntrackingData = (key, value, oldval) => {
    if (trackingData.length > 0) {
      let haselemPresent = trackingData.find(elem => {
        if (elem.key === key) {
          elem.value = value
          return elem
        }
      })
      if (haselemPresent === undefined) {
        settrackingData([...trackingData, { "key": key, "value": value, "oldval": oldval , "from":`Custom Function${props.index +1}`}])
      }
      //console.log(trackingData);

    } else {
      settrackingData([...trackingData, { "key": key, "value": value, "oldval": oldval,"from":`Custom Function${props.index +1}`}])
    }

  }

  const handleEdit = (event, key) => {
    event.stopPropagation();
    seteditCFFeilds(!editCFFeilds);
    setshowPencil(false)
  }

  const evaluateCheckAction = () => {
    let _toreturn = false;
    const tempValue = ["open query", "openquery", "OpenQuery", "Openquery", "Open Query"];
    if (Array.isArray(customFunctionData.check_action)) {
      if (tempValue.indexOf(customFunctionData.check_action[0]) > 0) { _toreturn = true }
    } else {
      if (tempValue.indexOf(customFunctionData.check_action) > 0) { _toreturn = true }
    }

    return _toreturn;
  }

  const options = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
    { 'key': 'N', 'text': 'N', 'value': 'N' }
  ]

  const checkTypeOptions = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Global standard', 'text': 'Global Standard', 'value': 'Global standard' },
    { 'key': 'Global flexible', 'text': 'Global Flexible', 'value': 'Global flexible' },
    { 'key': 'Study specific', 'text': 'Study Specific', 'value': 'Study specific' },
    { 'key': 'Therapeutic area standard', 'text': 'Therapeutic Area standard', 'value': 'Therapeutic area standard' },
    { 'key': 'Therapeutic area flexible', 'text': 'Therapeutic Area flexible', 'value': 'Therapeutic area flexible' }
  ]

  const editCheckOptions = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Edit check', 'text': 'Edit Check', 'value': 'Edit check' },
    { 'key': 'Derivation', 'text': 'Derivation', 'value': 'Derivation' },
    { 'key': 'Dynamic', 'text': 'Dynamic', 'value': 'Dynamic' },
    { 'key': 'Custom function', 'text': 'Custom Function', 'value': 'Custom function' },
    { 'key': 'eSAE', 'text': 'eSAE', 'value': 'eSAE' }
  ]
  const checkTypeCase = (string) => {
    if(string) {
    let checkValue = checkTypeOptions.find((val) => {
      if(string.toLowerCase() === val.value.toLowerCase()) {
        return val.value;
      }
    })
    return checkValue.value;
  } else return '';
  }
  const checkEditCase = (string) => {
    if(string) {
    let checkValue = editCheckOptions.find((val) => {
      if(string.toLowerCase() === val.value.toLowerCase()) {
        return val.value;
      }
    })
    return checkValue.value;
  } else return '';
  }
 
  return (<>
    {
      <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
        <Accordion.Title active={activeIndex === props.index + 2} index={props.index + 2} from="ecs" hasfolderOIDPresent={customFunctionData.FolderOID !== "" ? true : false} style={{ 'color': '#0460A9' , minHeight:'30px'}} onClick={handleTitleClick} >
          <b>Custom function {props.index + 1}</b>
          <div style={{ float: "right" }}>
            {showPencil === true && props && props.role && (props.role === Roles.RoleOptions[0].value) ?
              <PencilIcon id="pencil" name="pencil" onClick={handleEdit} />
              : ""
            }
            <Icon name='dropdown' style={{ 'float': 'right' }} />
          </div>
        </Accordion.Title>
        <Accordion.Content active={activeIndex === props.index + 2} index={props.index + 2}>
          <div style={{ marginTop: "20px" }}>
            <Grid divided='vertically'>
              <StyledRow>
                <Grid.Column width={6} style={{ marginTop: "2%" }}>Validation Name*</Grid.Column>

                {editCFFeilds === false ?
                  <StyledColumn width={10} style={{ height: "60%", marginTop: "2%" }}>{customFunctionData.validation_name}</StyledColumn>
                  :
                  <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
                    <StyledInput type="text"  for="Validation Name" onChange={handleonECSChange} name="validation_name" value={customFunctionData.validation_name}  />
                    {(customFunctionData.validation_name === "") ? <span style={{ 'fontSize': '10px', 'color': 'red' }}>Validation Name is required</span> : null}
                    {checkUniqueValidationName ? <span style={{ 'fontSize': '12px', 'color': 'red' }}>Validation Name should be unique</span> : null}
                  </StyledColumn>
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>FormOID</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>{customFunctionData.form_oid}</StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <StyledInput for="FormOID" onChange={handleonECSChange} type="text"  name="form_oid" value={customFunctionData.form_oid} />
                  </StyledColumn>
                  
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Form Name</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>{customFunctionData.form_name}</StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <StyledInput for="Form Name" onChange={handleonECSChange} name="form_name" value={customFunctionData.form_name} />
                  </StyledColumn>
                  
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>User Requirement</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>{customFunctionData.user_requirement}</StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <StyledInput for="User Requirement" onChange={handleonECSChange} name="user_requirement" value={customFunctionData.user_requirement} />
                  </StyledColumn>
                  
                }
              </StyledRow>
              <StyledRow style={{ padding: "0 0 20px 10px" }}>
                <Grid.Column width={6}>Check Type</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.check_type}
                  </StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <Dropdown for="Check Type" style={{ height: "40px",width:'250px', borderRadius:'0px'}} placeholder="Select" onChange={handleonECSChange} name='check_type' selection options={checkTypeOptions} value={ checkTypeCase(customFunctionData.check_type)} width="mini" basic />
                  </StyledColumn>
                  
                }
                {/* For displaying message */}
                {customFunctionData.check_type_modified === true && customFunctionData.check_type == 'Study specific' ?
                  <StyledRow><span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>This value is defaulted to ‘Study specific’. Please update as required.</span></StyledRow>
                  : null
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Query Field</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10} >
                    {customFunctionData.query_field}
                  </StyledColumn>
                  :
                  <StyledColumn width={10}>
                     <StyledInput for="Query Field" onChange={handleonECSChange} name="query_field" value={customFunctionData.query_field} />
                  </StyledColumn>
                 
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Edit Check Category</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>{customFunctionData.edit_check_category}</StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <Dropdown  for="Edit Check Category" style={{ height: "40px",width:'250px', borderRadius:'0px'}} placeholder="Select" onChange={handleonECSChange} name='edit_check_category' width={10} selection options={editCheckOptions} value={checkEditCase( customFunctionData.edit_check_category)} width="mini" basic />
                  </StyledColumn>
                }

              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>User Parameter Modified(Y/N)</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.user_parameter_modified}
                  </StyledColumn>
                  :
                  (customFunctionData.check_type == "Global flexible" ?
                  <StyledColumn width={10}>
                    <Dropdown for="User Parameter Modified" placeholder="Select" onChange={handleonECSChange} name='user_parameter_modified' style={{ height: "40px",width:'250px', borderRadius:'0px'}} selection options={options} value={customFunctionData.user_parameter_modified} width="mini" basic />
                  </StyledColumn>
                    
                    : <StyledColumn width={10}> -NA- </StyledColumn>)}

              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Check Action</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.check_action}
                    {/*typeof customFunctionData.check_action != 'undefined' && customFunctionData.check_action.length > 1 ? customFunctionData.check_action.map((item, index) => {
                          if (index < customFunctionData.check_action.length - 1) {
                            return (`${item}, `)
                          } else {
                            return <span key={index}>{item}</span>
                          }
                        }) : customFunctionData.check_action*/}
                  </StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <StyledInput for="Check Action" onChange={handleonECSChange} name='check_action' value={customFunctionData.check_action} />
                  </StyledColumn>
                  
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Special Instruction</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.special_instructions}
                  </StyledColumn>
                  :
                  <StyledColumn width={10}>
                    <StyledInput for="Special Instruction" onChange={handleonECSChange} name='special_instructions' value={customFunctionData.special_instructions} />
                  </StyledColumn>
                  
                }
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Edit Check Message</Grid.Column>
                {editCFFeilds === false ?
                  (
                    <StyledColumn width={10}>
                      {customFunctionData.edit_check_message}

                      {evaluateCheckAction() && customFunctionData.edit_check_message == "" ?
                        <StyledRow><span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>Information couldn’t be found in the Source Code. Please update as discussed with DB Developer.</span></StyledRow>
                        : ""}
                    </StyledColumn>
                  )
                  :
                  (evaluateCheckAction() ?
                  <StyledColumn width={10}>
                    <StyledInput for="Edit Check Message" onChange={handleonECSChange} name='edit_check_message' value={customFunctionData.edit_check_message} />
                  </StyledColumn>
                    : <StyledColumn width={10}>-NA-</StyledColumn>)}
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.requires_response}
                    {evaluateCheckAction() && customFunctionData.edit_check_message == "" ?
                      <StyledRow><span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>Information couldn’t be found in the Source Code. Please update as discussed with DB Developer.</span></StyledRow>
                      : ""}
                  </StyledColumn>
                  :
                  (evaluateCheckAction() ?
                  <StyledColumn width={10}>
                    <Dropdown  for="Requires Response" placeholder="Select" onChange={handleonECSChange} name='requires_response' selection options={options} value={customFunctionData.requires_response} width="mini" basic style={{ height: "40px",width:'250px', borderRadius:'0px'}} />
                  </StyledColumn>
                    : <StyledColumn width={10}>-NA-</StyledColumn>)}
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Requires Manual Close? (Y/N)</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.requires_manual_close}
                    {evaluateCheckAction() && customFunctionData.edit_check_message == "" ?
                      <StyledRow><span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>Information couldn’t be found in the Source Code. Please update as discussed with DB Developer.</span></StyledRow>
                      : ""}
                  </StyledColumn>
                  :
                  (evaluateCheckAction() ?
                  <StyledColumn width={10}>
                    <Dropdown  for="Requires Manual Close" placeholder="Select" onChange={handleonECSChange} name='requires_manual_close' width={10} selection options={options} value={customFunctionData.requires_manual_close} width="mini" basic style={{ height: "40px",width:'250px', borderRadius:'0px'}} />
                  </StyledColumn>
                    
                    : <StyledColumn width={10}>-NA-</StyledColumn>)}
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Marking Group</Grid.Column>
                {editCFFeilds === false ?
                  <StyledColumn width={10}>
                    {customFunctionData.marking_group}
                    {evaluateCheckAction() && customFunctionData.edit_check_message == "" ?
                      <StyledRow><span style={{ 'color': '#ff0000', 'padding': '1px 1px 15px' }}>Information couldn’t be found in the Source Code. Please update as discussed with DB Developer.</span></StyledRow>
                      : ""}
                  </StyledColumn>
                  :
                  (evaluateCheckAction() ?
                  <StyledColumn width={10}>
                    <StyledInput for="Marking Group" onChange={handleonECSChange} name='marking_group' value={customFunctionData.marking_group} />
                  </StyledColumn>
                    
                    : <StyledColumn width={10}>   -NA-   </StyledColumn>)}
              </StyledRow>

            </Grid>
            {editCFFeilds === true ?
              <StyledRow>
                <StyledButtonAdd primary size='small' disabled={customFunctionData.validation_name === "" || checkUniqueValidationName ? true : false} onClick={handleAdd}>Save</StyledButtonAdd>
              </StyledRow>

              : ""}
          </div>
        </Accordion.Content>
      </Accordion>
    }
  </>
  );
}
