import React, { useState, useEffect } from "react";
import {
  Grid,
  Input,
  GridRow, Dropdown,
  GridColumn,
  Button
} from "semantic-ui-react";
import styled from "styled-components";
import DropDownData from '../../Utils/EcsConfig.json'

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
export default function PDMetaDataCheckComponent(props) {
  const [pdcheckdata, setPDCheckData] = useState(props.data);
  const [trackingData, settrackingData] = useState([]);
  const pdCodedTerm = () => {
    if(pdcheckdata.PDIdentifier.indexOf("INCL") === 0) {
      pdcheckdata.ProtocolDeviationCodedTerm = 'Selection criteria not met';
    } else if(pdcheckdata.PDIdentifier.indexOf("EXCL") === 0) {
      pdcheckdata.ProtocolDeviationCodedTerm = 'Selection criteria not met';
    } else if(pdcheckdata.PDIdentifier.indexOf("WITH") === 0) {
      pdcheckdata.ProtocolDeviationCodedTerm = 'Subject not withdrawn as per protocol';
  }  else if(pdcheckdata.PDIdentifier.indexOf("TRT") === 0) {
    pdcheckdata.ProtocolDeviationCodedTerm = 'Treatment Deviation';
  }  else if(pdcheckdata.PDIdentifier.indexOf("COMD") === 0) { 
    pdcheckdata.ProtocolDeviationCodedTerm  = 'Prohibited Con Med';
  } else if(pdcheckdata.PDIdentifier.indexOf("OTH") === 0) {
    pdcheckdata.ProtocolDeviationCodedTerm  = 'Other Deviation';
  } else {
    pdcheckdata.ProtocolDeviationCodedTerm  = '';
  }
}

  useEffect(() => {
    pdCodedTerm();
  },[pdcheckdata.PDIdentifier])
  // const validationsResult = (PDdata) => {
  //   console.log(PDdata, 'KPD');
  //       if(PDdata.PDIdentificationMethod === '') {
  //         setIDMvalidations(true);
  //       } else {
  //         setIDMvalidations(false);
  //       }
  //       if(PDdata.PDShortDescription === '') {
  //         setPDshortValidation(true);
  //       } else {
  //         setPDshortValidation(false);
  //       }
  // }
  const handleonChange = (e, value) => {
    let data = {
      [value.name]: value.value
    }
   
    fntrackingData(value.name, value.value, pdcheckdata[value.name]);
    let changedValue = { ...pdcheckdata, ...data }
    setPDCheckData(changedValue);
    if(value.name === "PDIdentifier") {
      pdcheckdata.PDIdentifier = pdcheckdata.PDIdentifier.toUpperCase();
        let PDIdentifierValue = value.value.toUpperCase();
        // const PDIValue = {
        //   [value.name]: PDIdentifierValue
        // }
        let  codeValue = "";
        if(PDIdentifierValue.indexOf("INCL") === 0) {
            pdcheckdata.ProtocolDeviationCodedTerm = "Selection criteria not met";
            codeValue = "Selection criteria not met";
        } 
        else if(PDIdentifierValue.indexOf("EXCL") === 0) {
          codeValue = "Selection criteria not met";
        } else if(PDIdentifierValue.indexOf("WITH") === 0) {
          codeValue ="Subject not withdrawn as per protocol";
        } else if(PDIdentifierValue.indexOf("TRT") === 0) {
          codeValue ="Treatment Deviation";
        } else if(PDIdentifierValue.indexOf("COMD") === 0) {
          codeValue = "Prohibited Con Med";
        } else if(PDIdentifierValue.indexOf("OTH") === 0) {
          codeValue = "Other Deviation";
        } else {
          codeValue = '';
        }
        const PDIValue = {
          [value.name]: PDIdentifierValue,
          ['ProtocolDeviationCodedTerm']: codeValue
        }
        setPDCheckData({ ...pdcheckdata, ...PDIValue });
      }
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
        settrackingData([...trackingData, { "key": key, "value": value, "oldval": oldval, "from": "PD Check metadata" }])
      }

    } else {
      settrackingData([...trackingData, { "key": key, "value": value, "oldval": oldval, "from": "PD Check metadata" }])
    }

  }
  const handleAdd = () => {
    props.datamerge(pdcheckdata);
    props.addEcsdata(trackingData,'PDMeta')
  }
  const options = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
    { 'key': 'N', 'text': 'N', 'value': 'N' }
  ]

  const optionsForIdentification = [
    { 'key': '', 'text': '', 'value': '' },
    { 'key': 'P', 'text': 'P', 'value': 'P' },
    { 'key': 'M', 'text': 'M', 'value': 'M' }
  ]

  return (
    <Grid divided='vertically'>
      <StyledRow>
        <Grid.Column width={6}>PD Identification Method (P/M)</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10}>{pdcheckdata.PDIdentificationMethod} </StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown onChange={handleonChange} for="PD Identification Method" selection options={optionsForIdentification} width="mini" basic style={{ 'height': '40px', width:'250px' , borderRadius:'0px'}} name="PDIdentificationMethod" value={pdcheckdata.PDIdentificationMethod} />
          </StyledColumn>
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>PD Short Description</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10} style = {{wordBreak: 'break-word'}} >{pdcheckdata.PDShortDescription}</StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <StyledInput onChange={handleonChange} for="PD Short Description"  placeholder='' maxLength="40" name="PDShortDescription" value={pdcheckdata.PDShortDescription} />
            {(pdcheckdata.PDIdentifier !== "" && pdcheckdata.PDShortDescription.toUpperCase().indexOf(pdcheckdata.PDIdentifier.toUpperCase()) === -1) ? <span style={{ 'fontSize': '12px', 'color': 'red', 'display': 'block' }}>Protocol Deviation Short Description should contain PDIdentifier</span> : null}
        </StyledColumn>
      }
      </StyledRow>

      <StyledRow>
        <Grid.Column width={6}>Protocol Deviation Term for reporting <span style = {{color:"red"}}>*</span></Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10} style = {{wordBreak: 'break-word'}}>
            {pdcheckdata.ProtocolDeviationTermforreporting}
          </StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <StyledInput onChange={handleonChange} for="Protocol Deviation Term" placeholder='' maxLength="200" name="ProtocolDeviationTermforreporting" value={pdcheckdata.ProtocolDeviationTermforreporting} />
            {(pdcheckdata.ProtocolDeviationTermforreporting === "") ? <span style={{ 'fontSize': '12px', 'color': 'red', 'display': 'block' }}>Protocol Deviation Term is required</span> : null}
          </StyledColumn>
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>PD Identifier</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10}>
            {pdcheckdata.PDIdentifier}
          </StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
             <StyledInput onChange={handleonChange} for="PD Identifier" placeholder='' name="PDIdentifier" value={pdcheckdata.PDIdentifier.toUpperCase()} />
             
          </StyledColumn>
         
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Protocol Deviation Coded Term</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10} style = {{wordBreak: 'break-word'}}>
            {pdcheckdata.ProtocolDeviationCodedTerm}
          </StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
          <Dropdown  disabled onChange={handleonChange} for="Protocol Deviation Coded Term"  selection options={DropDownData.protocolDeviationCodedTerm} width="mini" basic style={{ 'height': '40px', width:'250px', borderRadius:'0px' }} name="ProtocolDeviationCodedTerm" value={pdcheckdata.ProtocolDeviationCodedTerm}  defaultValue = {pdcheckdata.ProtocolDeviationCodedTerm}/>
           
            {/* <StyledInput onChange={handleonChange} for="Protocol Deviation Coded Term"  placeholder='' name="ProtocolDeviationCodedTerm" value={pdcheckdata.ProtocolDeviationCodedTerm} /> */}
          </StyledColumn>
          
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Protocol Visit Number/Description</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10} style = {{wordBreak: 'break-word'}}>
            {pdcheckdata.ProtocolVisitNumberDescription}
          </StyledColumn>
          :
          <StyledColumn width={10} style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <StyledInput onChange={handleonChange} for="Protocol Visit Number" placeholder='' name="ProtocolVisitNumberDescription" value={pdcheckdata.ProtocolVisitNumberDescription} />

          </StyledColumn>
          
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Requirement of Medical Review (Y/N)</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10}>
            {pdcheckdata.RequirementofMedicalReview}
          </StyledColumn>
          :
          <StyledColumn width={10}  style={{ 'display': 'flex', 'flexDirection': 'column' }}>
            <Dropdown onChange={handleonChange} for="Requirement of Medical Review" name='RequirementofMedicalReview'  selection options={options} width="mini" basic style={{ 'height': '40px', width:'250px', borderRadius:'0px' }} name="RequirementofMedicalReview" value={pdcheckdata.RequirementofMedicalReview} />
        
          </StyledColumn>
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Blinded (Y/N)</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10}>
            {pdcheckdata.Blinded}
          </StyledColumn>
          :
          <StyledColumn width={10}>
            <Dropdown onChange={handleonChange} for="Blinded"  selection options={options} width="mini" basic style={{ 'height': '40px', width:'250px', borderRadius:'0px' }} name="Blinded" value={pdcheckdata.Blinded} />
          </StyledColumn>
          
        }
      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>PD Obsolete</Grid.Column>
        {props.editfields === false ?
          <StyledColumn width={10} style = {{wordBreak: 'break-word'}}>
            {pdcheckdata.PDObsolete}
          </StyledColumn>
          :
          <StyledColumn width={10}>
            <StyledInput onChange={handleonChange} for="PD Obsolete" placeholder='' name="PDObsolete" value={pdcheckdata.PDObsolete} />
          </StyledColumn>
          
        }
      </StyledRow>
      {props.editfields === true ?
        <StyledRow><StyledButtonAdd primary size='small' disabled = {
         ( pdcheckdata.ProtocolDeviationTermforreporting === '' ||
  (pdcheckdata.PDIdentifier !== "" && pdcheckdata.PDShortDescription.toUpperCase().indexOf(pdcheckdata.PDIdentifier.toUpperCase()) === -1)) ? true: false}
          onClick={handleAdd}>Save</StyledButtonAdd></StyledRow>
        : null}
    </Grid>
  );
}
