
import React, { useState, useEffect, useContext } from "react";
import {
  Icon,
  Grid,
  Accordion,
  Input,
  Button,
  GridRow,
  GridColumn,
  Dropdown
} from "semantic-ui-react";

import styled from "styled-components";
import DerivationStepComponent from './DerivationStepComponent';
import { retiveVisitDetails } from '../../Services/ECSServices';
import { AppContext } from "../../Store/AppContext";
import _ from 'lodash';

const PencilIcon = styled(Icon)`
    color: #0460a9;
    cursor: pointer;
  `;

  const StyledInput = styled(Input)`
    height: 80%;
    width: 50%;
    margin-right: -20%;
  `;

  

  const StyledDiv2 = styled.div`
    padding-left: 10%;
    width: 60%;
  `;

  const StyledDiv1 = styled.div`
    width: 40%;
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
    margin-left: 50%;
    margin-top: 10%;
    position: relative;
}
`;
export default function ALSMetaDataDerivation(props) {
  const { appState } = useContext(AppContext);
  const [alsmetadata, setALSMetadata] = useState(props.alsmetadata.als_metadata);
  const [currentStepFolderOID, setcurrentStepFolderOID] = useState("");
  const [editfields, setEditFields] = useState(false);
  const [closePopup, setClosePopup] = useState(false);
  const [newWidth, setNewWidth] = useState(false);
  const [activeIndex, setactiveIndex] = useState(0);
  const [compatiblitystatus, setcompatiblitystatus] = useState(false);
  const [optionData, setoptionData] = useState([])
  const [mappedfolderdata, setmappedfolderdata] = useState([]);

  
  useEffect(() => {
    if (props.compatiblilityData.ActionType == "compatible" && props.compatiblilityData.FieldOID == "compatible" && props.compatiblilityData.FormOID == "compatible") {
      setcompatiblitystatus(true);
    }
    return () => {
      setClosePopup(!closePopup);
      setNewWidth(false);
      //console.log("crfpop1", closePopup, newWidth);
    };
  }, []);
  useEffect(() => {
    let previewdata = props.data.preview_data.after_selection;
    if (typeof previewdata.dest_folder_oid !== 'undefined' && previewdata.dest_folder_oid.length > 0) {
      for (var i = 0; i < previewdata.dest_folder_oid.length; i++) {
        if (typeof previewdata.dest_folder_oid[i].isUseradded != 'undefined' && previewdata.dest_folder_oid[i].isUseradded && typeof previewdata.dest_folder_oid[i].derivationinfo != 'undefined' && previewdata.dest_folder_oid[i].derivationinfo === 0) {
          setcurrentStepFolderOID(previewdata.dest_folder_oid[i].mapped_folder_name)
        }
      }
    }
  });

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
          setoptionData([{key: '', value: '',text: ''}, ...sortedArray]);

        }
      });

    }
  })
  const handleFolderOIDChange = (e, value) => {
    const data = {
      "FolderOID": value.data.FolderOID,
      "mapped_folder_oid": value.value,
      "mapped_folder_name": e.currentTarget.textContent,
      'isUseradded': true,
      'derivationinfo': 0
    }
    setmappedfolderdata(data);
  }

  const setDerivationFolderIdData = (value) => {
    if(typeof props.alsmetadata.after_selection.dest_folder_oid  == 'undefined'){
      props.alsmetadata.after_selection['dest_folder_oid'] = [];
    }
    props.alsmetadata.after_selection.dest_folder_oid.push(value);
    //props.handleALSEdit(props.alsmetadata.after_selection);
    props.saveEditECSData(props.alsmetadata, 'FolderOID')
  }
  const checkSavebutton = () => {
    let toreturn = false;
    if (compatiblitystatus) {
      if (props.alsmetadata.als_metadata.Derivation_info.FolderOID !== "" && currentStepFolderOID == "") {
        toreturn = true;
      }
    }
    return toreturn;
  }
  const addCheckStep = () =>{
    if(typeof props.alsmetadata.after_selection.dest_folder_oid  == 'undefined'){
      props.alsmetadata.after_selection['dest_folder_oid'] = [];
    }
    props.alsmetadata.after_selection.dest_folder_oid.push(mappedfolderdata);
    props.saveEditECSData(props.alsmetadata, 'FolderOID');
  }
  return (
    <>
      <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
        <Accordion.Title active={activeIndex === 1} index={1} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} hasfolderOIDPresent={props.alsmetadata.als_metadata.Derivation_info.FolderOID !== "" && compatiblitystatus && currentStepFolderOID === "" ? true : false}>
          <b>Derivation Info</b>
          <div style={{ float: "right" }}>
            <Icon name='dropdown' style={{ 'float': 'right' }} />
          </div>
        </Accordion.Title>
        <Accordion.Content active={activeIndex === 1} index={1}>
          <div style={{ marginTop: "20px" }}>
            <Grid divided='vertically'>
              <StyledRow>
                <Grid.Column width={6}>Derivation Name</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.DerivationName} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>Active</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.Active === true ? "true" : "false"} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6} style={{'paddingLeft':'10px'}}>FolderOID</Grid.Column>
                {props.alsmetadata.als_metadata.Derivation_info.FolderOID !== "" && compatiblitystatus ?
                  <Grid.Column width={10}>
                    <StyledColumn style={{ 'width': '30%', 'float': 'left' }}>{props.alsmetadata.als_metadata.Derivation_info.FolderOID } </StyledColumn>
                    {currentStepFolderOID == "" ? <StyledColumn style={{ 'width': '70%', 'float': 'left' }}> <Dropdown selection onChange={handleFolderOIDChange} data={props.alsmetadata.als_metadata.Derivation_info} options={optionData} folderoid={props.alsmetadata.als_metadata.Derivation_info.FolderOID} placeholder="Select" width="mini" basic style={{ 'minWidth': '12em' }} /></StyledColumn> : <StyledColumn style={{ 'width': '70%', 'float': 'left' }}>{currentStepFolderOID} </StyledColumn>}
                  </Grid.Column>
                  : <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.FolderOID}</StyledColumn>
                }
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>FormOID</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.FormOID} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>FieldOID</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.FieldOID} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>VariableOID</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.VariableOID} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>Record Position</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.RecordPosition} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>AllVariablesInFolders</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.AllVariablesInFolders === true ? "true" : "false"} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>AllVariablesInFields</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.AllVariablesInFields === true ? "true" : "false"} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.FormRepeatNumber} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.FolderRepeatNumber} </StyledColumn>
              </StyledRow>

              <StyledRow>
                <Grid.Column width={6}>BypassDuringMigartion</Grid.Column>
                <StyledColumn width={10}>{props.alsmetadata.als_metadata.Derivation_info.BypassDuringMigartion === true ? "true" : "false"} </StyledColumn>
              </StyledRow>
              <StyledRow> 
              {checkSavebutton() ?
                <StyledButtonAdd primary size='small' onClick={addCheckStep} style={{
                  'marginBottom': '12px', 'marginLeft': 'auto', 'marginRight': 'auto'
                }}>Save</StyledButtonAdd> : null}

            </StyledRow> 
            </Grid>
          </div>
        </Accordion.Content>
      </Accordion>
      {
        props.alsmetadata.als_metadata.DerivationSteps.map((item, index) => {
          return (
            <DerivationStepComponent compatiblilityData= {props.compatiblilityData} data={item} index={index} setfolderid={setDerivationFolderIdData} selectiondata={props.data.preview_data.after_selection} />
          )
        })
      }
    </>
  );
}
