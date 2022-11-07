import React, {useState, useEffect, useContext} from "react";
import {
  Grid,
  Form,
  
} from "semantic-ui-react";
import styled from "styled-components";
import { AppContext } from "../../Store/AppContext";

const StyledForm = styled(Form)`
  text-align:left;
  padding: 0px 15px 0px 15px;
  &.ui.form .field>label {
      padding: 3% 0%;
  }
`;

export default function PDCheckForm(props){
    const { appState, appDispatch } = useContext(AppContext);
    const [pdformData, setpdformData] = useState(props.data);
    const [showRequirementMessage, setshowRequirementMessage] = useState(false);
    const protocolDeviationCodedTerm = [
      {'key':'',text:'',value:''},
      {'key':'Selection criteria not met',text:'Selection criteria not met',value:'Selection criteria not met'},
      {'key':'Subject not withdrawn as per protocol',text:'Subject not withdrawn as per protocol',value:'Subject not withdrawn as per protocol'},
      {'key':'Treatment Deviation',text:'Treatment Deviation',value:'Treatment Deviation'},
      {'key':'Prohibited Con Med',text:'Prohibited Con Med',value:'Prohibited Con Med'},
      {'key':'Other Deviation',text:'Other Deviation',value:'Other Deviation'}
    ];
   const [PDCTOptions,setPDCTOptions] = useState(protocolDeviationCodedTerm);
   useEffect(() => {
    props.datamerge(pdformData)
   },[pdformData])

    const setfeildValue = (e, feildval) => {
      const data = {
        [feildval.name]: feildval.value
      }
     
      if(feildval.name === "PDIdentificationMethod") {
        appDispatch({type: 'PDIDENTMETHOD', payload: feildval.value})
      }
      /* if(feildval.name == 'ProtocolDeviationTermforreporting' && feildval.value == ''){
        setshowRequirementMessage(true)
      }else{
        setshowRequirementMessage(false)
      } */
      setpdformData({ ...pdformData, ...data });
      if(feildval.name == "PDIdentifier") {
        let PDIdentifierValue = feildval.value.toUpperCase();
       let codeValue = '';
        const PDCTElement = document.getElementById("PDCterm")
        if(PDIdentifierValue.indexOf("INCL") === 0) {
            setPDCTOptions([
            {key:'Selection criteria not met',text:'Selection criteria not met',value:'Selection criteria not met'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Selection criteria not met";
          codeValue = "Selection criteria not met";
        } else if(PDIdentifierValue.indexOf("EXCL") === 0) {
          setPDCTOptions([
            {key:'Selection criteria not met',text:'Selection criteria not met',value:'Selection criteria not met'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Selection criteria not met";
          codeValue = "Selection criteria not met";
        } else if(PDIdentifierValue.indexOf("WITH") === 0) {
          setPDCTOptions([
            {key:'Subject not withdrawn as per protocol',text:'Subject not withdrawn as per protocol',value:'Subject not withdrawn as per protocol'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Subject not withdrawn as per protocol";
          codeValue = 'Subject not withdrawn as per protocol';
        } else if(PDIdentifierValue.indexOf("TRT") === 0) {
          setPDCTOptions([
            {key:'Treatment Deviation',text:'Treatment Deviation',value:'Treatment Deviation'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Treatment Deviation";
          codeValue =  "Treatment Deviation";
        } else if(PDIdentifierValue.indexOf("COMD") === 0) {
          setPDCTOptions([
            {key:'Prohibited Con Med',text:'Prohibited Con Med',value:'Prohibited Con Med'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Prohibited Con Med";
          codeValue = "Prohibited Con Med";
        } else if(PDIdentifierValue.indexOf("OTH") === 0) {
          setPDCTOptions([
            {key:'Other Deviation',text:'Other Deviation',value:'Other Deviation'}
          ]);
          PDCTElement.firstElementChild.innerHTML = "Other Deviation";
          codeValue =  "Other Deviation";
        }  else  {
          setPDCTOptions([
            {key:'',text:'',value:''}
          ]);
          PDCTElement.firstElementChild.innerHTML = "";
          codeValue = '';
        }
        const PDIValue = {
          [feildval.name]: PDIdentifierValue,
          ['ProtocolDeviationCodedTerm']: codeValue
        }

        setpdformData({ ...pdformData, ...PDIValue });
      }
     // props.datamerge(pdformData)
    }
    const options = [
      { 'key': '', 'text': '', 'value': '' },
      { 'key': 'P', 'text': 'P', 'value': 'P' },
      { 'key': 'M', 'text': 'M', 'value': 'M' }
    ]
    const otheroptions = [
      { 'key': '', 'text': '', 'value': '' },
      { 'key': 'Y', 'text': 'Y', 'value': 'Y' },
      { 'key': 'N', 'text': 'N', 'value': 'N' }
    ]

    return(
            <Grid.Row >
              <Grid.Column width={16}>
                <StyledForm>
                  <StyledForm.Group widths="equal">
                    <StyledForm.Select fluid onChange={setfeildValue} value={pdformData.PDIdentificationMethod} options={options} name="PDIdentificationMethod" label="PD Identification Method (P/M)"   />
                    <div style={{ width: "100%" }}>
                    <StyledForm.Input fluid onChange={setfeildValue} value={pdformData.PDShortDescription} name="PDShortDescription" maxLength="40" label="PD Short Description" />
                    {(pdformData.PDIdentifier != "" &&  pdformData.PDShortDescription.toUpperCase().indexOf(pdformData.PDIdentifier.toUpperCase()) === -1)?
                      <div style={{ 'color': '#ff0000', 'fontSize': '13px', display: "flex", marginTop: "5px", width: "100%" }}>Protocol Deviation Short Description should contain PDIdentifier</div>
                      : null}
                      </div>
                  </StyledForm.Group>
                  <StyledForm.Group widths="equal">
                    <div style={{width: "100%"}}>
                    <StyledForm.Input fluid onChange={setfeildValue} required value={pdformData.ProtocolDeviationTermforreporting} maxLength="200" name="ProtocolDeviationTermforreporting" label="Protocol Deviation Term for reporting" />
                    {pdformData.ProtocolDeviationTermforreporting == "" ? 
                    <div style={{ 'color': '#ff0000', 'fontSize': '13px', display: "flex", marginTop: "5px", width: "100%" }}>Protocol Deviation Term for reporting can’t be empty.</div>
                    : null}
                    </div>
                    <StyledForm.Input fluid onChange={setfeildValue} value={pdformData.PDIdentifier.toUpperCase()} name="PDIdentifier" label="PD Identifier" />
                    
                  </StyledForm.Group>
                  <StyledForm.Group widths="equal">
                    <StyledForm.Select id = "PDCterm" options={PDCTOptions} disabled fluid onChange={setfeildValue} value={pdformData.ProtocolDeviationCodedTerm}  name="ProtocolDeviationCodedTerm" label="Protocol Deviation Coded Term" />
                    <StyledForm.Input fluid onChange={setfeildValue} value={pdformData.ProtocolVisitNumberDescription} name="ProtocolVisitNumberDescription" label="Protocol Visit Number/Description" />
                    
                  </StyledForm.Group>
                  <StyledForm.Group widths="equal">
                  <StyledForm.Select fluid onChange={setfeildValue} options={otheroptions} value={pdformData.RequirementofMedicalReview} name="RequirementofMedicalReview" label="Requirement of Medical Review (Y/N)"  />
                  <StyledForm.Select fluid onChange={setfeildValue} options={otheroptions} value={pdformData.Blinded}  name="Blinded"  label="Blinded (Y/N)"/>
                  </StyledForm.Group>
                  
                  <StyledForm.Group widths="equal">
                     <StyledForm.Input fluid onChange={setfeildValue} value={pdformData.PDObsolete} name="PDObsolete" label="PD Obsolete" />
                  </StyledForm.Group>
                </StyledForm>
              </Grid.Column>
            </Grid.Row>
    )
}