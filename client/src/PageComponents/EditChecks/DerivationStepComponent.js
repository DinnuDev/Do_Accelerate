import React, { useState, useEffect, useContext } from "react";
import {
  Icon,
  Grid,
  Accordion,
  Dropdown,
  GridRow,
  GridColumn,
  Button
} from "semantic-ui-react";

import styled from "styled-components";
import { retiveVisitDetails } from '../../Services/ECSServices';
import { AppContext } from "../../Store/AppContext";
import _ from 'lodash';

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
    margin-left: 50%;
    margin-top: 10%;
    position: relative;
}
`;
export default function DerivationStepComponent(props) {
  const [derivationData, setderivationData] = useState(props.data);
  const { appState } = useContext(AppContext);
  const [activeIndex, setactiveIndex] = useState(0);
  const [optionData, setoptionData] = useState([])
  const [closePopup, setClosePopup] = useState(false);
  const [compatiblitystatus, setcompatiblitystatus] = useState(false);
  const [mappedfolderdata, setmappedfolderdata] = useState([]);
  const [currentStepFolderOID, setcurrentStepFolderOID] = useState("");

  const [newWidth, setNewWidth] = useState(false);

  useEffect(() => {
    if (props.compatiblilityData.ActionType == "compatible" && props.compatiblilityData.FieldOID == "compatible" && props.compatiblilityData.FormOID == "compatible") {
      setcompatiblitystatus(true);
    }
    return () => {
      setClosePopup(!closePopup);
      setNewWidth(false);
      console.log("crfpop1", closePopup, newWidth);
    };
  }, []);

 useEffect(() => {
    let previewdata = props.selectiondata;
    if (typeof previewdata.dest_folder_oid !== 'undefined' && previewdata.dest_folder_oid.length > 0) {
      for (var i = 0; i < previewdata.dest_folder_oid.length; i++) {
        if (typeof previewdata.dest_folder_oid[i].isUseradded != 'undefined' && previewdata.dest_folder_oid[i].isUseradded && typeof previewdata.dest_folder_oid[i].derivationstep != 'undefined' && previewdata.dest_folder_oid[i].derivationstep === props.index) {
          setcurrentStepFolderOID(previewdata.dest_folder_oid[i].mapped_folder_name)
        }
      }
    }
  })

  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
    if (titleProps.hasfolderOIDPresent && compatiblitystatus) {
      let toreturn = [];
      let sortedArray = [];
      const stdCode = {
        "study_code": typeof appState.studyCode != 'undefined' ? appState.studyCode : appState.ecs_data.study_code,
        "doc_types": ["visit_details"]
      }
      retiveVisitDetails(stdCode).then(res => {
        if (res && res.data && res.data.result) {
          res.data.result.visit_details.map(item => {
            let folderoid = item.folderOID == "" ? item.id : item.folderOID ;
            let folderoidValue = item.folderOID == "" ? " " : item.folderOID ;
            toreturn.push({ key: folderoid, text: item.folderName, value: folderoidValue,ordinal: item.ordinal })
          })
          if(toreturn.length > 0) {
            sortedArray =  _.orderBy(toreturn, ['ordinal'],['asc']);
          }
          setoptionData([{key: '', value: '', text: ''},...toreturn]);
        }
      });
    }
  })

  const handleFormOIDChange = (e, value) => {
    const data = {
      "FolderOID": value.data.FolderOID,
      "mapped_folder_oid": value.value,
      "mapped_folder_name": e.currentTarget.textContent,
      'isUseradded': true,
      'derivationstep': props.index
    }
    setmappedfolderdata(data);
   // props.setfolderid(value.folderoid, value.value)
  }
  const addderivationStep = () =>{
    props.setfolderid(mappedfolderdata)
  }
  const checkSavebutton = () => {
    let toreturn = false;
    if (compatiblitystatus) {
      if (props.data.FolderOID !== "" && currentStepFolderOID == "") {
        toreturn = true;
      }
    }
    return toreturn;
  }
  return (
    <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
      <Accordion.Title active={activeIndex === props.index + 2} index={props.index + 2} hasfolderOIDPresent={derivationData.FolderOID !== "" ? true : false} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
        <b>Derivation Step {props.index + 1}</b>
        <div style={{ float: "right" }}>
          <Icon name='dropdown' style={{ 'float': 'right' }} />
        </div>

      </Accordion.Title>
      <Accordion.Content active={activeIndex === props.index + 2} index={props.index + 2}>
        {props.data.FolderOID !== "" && compatiblitystatus && currentStepFolderOID === ""? <StyledRow style={{ 'padding': '0px' }}><span style={{ 'color': '#ff0000' }}>FolderOId required</span></StyledRow> : null}
        <div style={{ marginTop: "20px" }}>
          <Grid divided='vertically'>
            <StyledRow>
              <Grid.Column width={6}>DerivationName</Grid.Column>
              <StyledColumn width={10}>{props.data.DerivationName} </StyledColumn>

            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>StepOrdinal</Grid.Column>
              <StyledColumn width={10}>{props.data.StepOrdinal} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>DataFormat</Grid.Column>
              <StyledColumn width={10}>{props.data.DataFormat} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>VariableOID</Grid.Column>
              <StyledColumn width={10}>{props.data.VariableOID} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>StepValue</Grid.Column>
              <StyledColumn width={10}>{props.data.StepValue} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>StepFunction</Grid.Column>
              <StyledColumn width={10}>{props.data.StepFunction} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FolderOID</Grid.Column>
              {props.data.FolderOID !== "" && compatiblitystatus ?
                <Grid.Column width={10}>
                  <StyledColumn style={{ 'width': '30%', 'float': 'left' }}>{props.data.FolderOID} </StyledColumn>
                  {currentStepFolderOID == "" ? <StyledColumn style={{ 'width': '70%', 'float': 'left' }}> <Dropdown style={{ 'minWidth': '12em' }}
                    selection
                    placeholder="Select" width="mini" basic
                    data={props.data}
                    onChange={handleFormOIDChange}
                    options={optionData}
                    folderoid={props.data.FolderOID}
                  /></StyledColumn> : <StyledColumn style={{ 'width': '70%', 'float': 'left' }}>{currentStepFolderOID} </StyledColumn>}

                </Grid.Column>
                : <StyledColumn width={10}>{props.data.FolderOID}</StyledColumn>
              }

            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FormOID</Grid.Column>
              <StyledColumn width={10}>{props.data.FormOID} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FeildOID</Grid.Column>
              <StyledColumn width={10}>{props.data.FieldOID} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>RecordPosition</Grid.Column>
              <StyledColumn width={10}>{props.data.RecordPosition} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>CustomFunction</Grid.Column>
              <StyledColumn width={10}>{props.data.CustomFunction} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>LogicalRecordPosition</Grid.Column>
              <StyledColumn width={10}>{props.data.LogicalRecordPosition} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>Scope</Grid.Column>
              <StyledColumn width={10}>{props.data.Scope} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>OrderBy</Grid.Column>
              <StyledColumn width={10}>{props.data.OrderBy} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
              <StyledColumn width={10}>{props.data.FormRepeatNumber} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
              <StyledColumn width={10}>{props.data.FolderRepeatNumber} </StyledColumn>
            </StyledRow>
            <StyledRow> 
              {checkSavebutton() ?
                <StyledButtonAdd primary size='small' onClick={addderivationStep} style={{
                  'marginBottom': '12px', 'marginLeft': 'auto', 'marginRight': 'auto'
                }}>Save</StyledButtonAdd> : null}

            </StyledRow>
          </Grid>
        </div>
      </Accordion.Content>
    </Accordion>

  );
}
