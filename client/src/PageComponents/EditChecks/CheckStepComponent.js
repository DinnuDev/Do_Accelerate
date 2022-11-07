import React, { useState, useEffect, useContext } from "react";
import {
  Icon,
  Grid,
  Accordion,
  Dropdown,
  GridRow,
  GridColumn,
  ItemDescription,
  Button
} from "semantic-ui-react";

import styled from "styled-components";
import { retiveVisitDetails } from '../../Services/ECSServices';
import { AppContext } from "../../Store/AppContext";
import Roles from "../../Utils/Roles.json";
import _ from 'lodash';
const StyledRow = styled(GridRow)`
&&&&{
  padding: 0 0 0 10px;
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
const StyledColumn = styled(GridColumn)`
&&&&{
  display: flex;
  padding-left: 0px;
}
`;
export default function CheckStepComponent(props) {
  const [checkstepData, setcheckstepData] = useState(props.data);
  const { appState } = useContext(AppContext);
  const [activeIndex, setactiveIndex] = useState(0);
  const [optionData, setoptionData] = useState([])
  const [closePopup, setClosePopup] = useState(false);
  const [compatiblitystatus, setcompatiblitystatus] = useState(false);
  const [newWidth, setNewWidth] = useState(false);
  const [currentStepFolderOID, setcurrentStepFolderOID] = useState("");
  const [mappedfolderdata, setmappedfolderdata] = useState([]);

  useEffect(() => {
    if (props.compatiblilityData.ActionType == "compatible" && props.compatiblilityData.FieldOID == "compatible" && props.compatiblilityData.FormOID == "compatible") {
      setcompatiblitystatus(true);
    }

    return () => {
      setClosePopup(!closePopup);
      setNewWidth(false);

     // console.log("crfpop1", closePopup, newWidth);
    };
  }, []);

  useEffect(() => {
    if (typeof props.selectiondata.dest_folder_oid !== 'undefined' && props.selectiondata.dest_folder_oid.length > 0) {
      for (var i = 0; i < props.selectiondata.dest_folder_oid.length; i++) {
        if (typeof props.selectiondata.dest_folder_oid[i].isUseradded != 'undefined' && props.selectiondata.dest_folder_oid[i].isUseradded && typeof props.selectiondata.dest_folder_oid[i].checkstep != 'undefined' && props.selectiondata.dest_folder_oid[i].checkstep === props.index) {
          setcurrentStepFolderOID(props.selectiondata.dest_folder_oid[i].mapped_folder_name)
        }
      }
    }
  })


  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
    if (titleProps.hasfolderOIDPresent && compatiblitystatus) {
      
      let toreturn = []
      let sortedArray = []
      const stdCode = {
        "study_code": typeof appState.studyCode != 'undefined' ? appState.studyCode : appState.ecs_data.study_code,
        "doc_types": ["visit_details"]
      }
      retiveVisitDetails(stdCode).then(res => {
        if (res && res.data && res.data.result) {
          res.data.result.visit_details.map(item => {
            let folderoid = item.folderOID == "" ? item.id : item.folderOID ;
            let folderoidValue = item.folderOID == "" ? " " : item.folderOID ;
            toreturn.push({ key: folderoid, text: item.folderName, value: folderoidValue, ordinal: item.ordinal })
          })
          if(toreturn.length > 0) {
            sortedArray =  _.orderBy(toreturn, ['ordinal'],['asc']);
          }
          setoptionData([{key: '', value: '', text: ''}, ...sortedArray]);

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
      'checkstep': props.index
    }
    setmappedfolderdata(data);
    // props.setfolderoid(value.data.FolderOID, e.currentTarget.textContent, value.value, )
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

  const addCheckStep = () => {
    props.setfolderoid(mappedfolderdata)

  }

  return (
    <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
      <Accordion.Title active={activeIndex === props.index + 2} index={props.index + 2} hasfolderOIDPresent={props.data.FolderOID !== "" ? true : false} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
        
        <b>Check Step {props.index + 1}</b>
        <div style={{ float: "right" }}>
          <Icon name='dropdown' style={{ 'float': 'right' }} />
        </div>

      </Accordion.Title>
      <Accordion.Content active={activeIndex === props.index + 2} index={props.index + 2}>
        {checkstepData.FolderOID !== "" && compatiblitystatus && currentStepFolderOID == "" ? <StyledRow style={{ 'padding': '0px' }}><span style={{ 'color': '#ff0000' }}>FolderOID required</span></StyledRow> : null}
        <div style={{ marginTop: "20px" }}>
          <Grid divided='vertically'>
            <StyledRow>
              <Grid.Column width={6}>Check Name</Grid.Column>
              <StyledColumn width={10}>{checkstepData.CheckName ? checkstepData.CheckName : ""} </StyledColumn>
            </StyledRow>

            <StyledRow>
              <Grid.Column width={6}>StepOrdinal</Grid.Column>
              <StyledColumn width={10}>{checkstepData.StepOrdinal ? checkstepData.StepOrdinal : ""} </StyledColumn>

            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>CheckFunction</Grid.Column>
              <StyledColumn width={10}>{checkstepData.CheckFunction ? checkstepData.CheckFunction : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>StaticValue</Grid.Column>
              <StyledColumn width={10}>{checkstepData.StaticValue ? checkstepData.StaticValue : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>DataFormat</Grid.Column>
              <StyledColumn width={10}>{checkstepData.DataFormat ? "" : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>VariableOID</Grid.Column>
              <StyledColumn width={10}>{checkstepData.VariableOID ? checkstepData.VariableOID : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FolderOID</Grid.Column>
              {checkstepData.FolderOID !== "" && compatiblitystatus ?
               <Grid.Column width={10} style={{'paddingLeft':'0px' }}>
               {currentStepFolderOID == "" ? 
               
                 <> <StyledColumn style={{ 'width': '30%', 'float': 'left' }}>{checkstepData.FolderOID ? checkstepData.FolderOID : ""} </StyledColumn>
                 <StyledColumn style={{ 'width': '70%', 'float': 'left' }}>
                   <Dropdown style={{ 'minWidth': '12em' }}
                    selection
                    placeholder="Select" width="mini" basic
                    data={checkstepData}
                    onChange={handleFormOIDChange}
                    options={optionData}
                    folderoid={checkstepData.FolderOID}
                    disabled = {props && props.role && (props.role===Roles.RoleOptions[0].value) ? false: true}
                  /></StyledColumn> </>: 
                  <StyledColumn width={10} style={{ 'wordBreak': 'break-word'}}>{currentStepFolderOID} </StyledColumn>}

                </Grid.Column>
                : <StyledColumn width={10}>{checkstepData.FolderOID}</StyledColumn>
              }

            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FormOID</Grid.Column>
              <StyledColumn width={10}>{checkstepData.FormOID ? checkstepData.FormOID : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FeildOID</Grid.Column>
              <StyledColumn width={10}>{checkstepData.FieldOID ? checkstepData.FieldOID : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>RecordPosition</Grid.Column>
              <StyledColumn width={6}>{checkstepData.RecordPosition ? checkstepData.RecordPosition : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>CustomFunction</Grid.Column>
              <StyledColumn width={10}>{checkstepData.CustomFunction ? checkstepData.CustomFunction : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>LogicalRecordPosition</Grid.Column>
              <StyledColumn width={10}>{checkstepData.LogicalRecordPosition ? checkstepData.LogicalRecordPosition : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>Scope</Grid.Column>
              <StyledColumn width={10}>{checkstepData.Scope ? checkstepData.Scope : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>OrderBy</Grid.Column>
              <StyledColumn width={10}>{checkstepData.OrderBy ? checkstepData.OrderBy : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
              <StyledColumn width={10}>{checkstepData.InstanceRepeatNumber ? checkstepData.InstanceRepeatNumber : ""} </StyledColumn>
            </StyledRow>
            <StyledRow>
              <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
              <StyledColumn width={10}> </StyledColumn>
            </StyledRow>
            <StyledRow>
            {props && props.role && (props.role===Roles.RoleOptions[0].value) ? 
              checkSavebutton() ?
                <StyledButtonAdd primary size='small' onClick={addCheckStep} style={{
                  'marginBottom': '12px', 'marginLeft': 'auto', 'marginRight': 'auto'
                }}>Save</StyledButtonAdd> : null: ''}

            </StyledRow>
          </Grid>

        </div>
      </Accordion.Content>
    </Accordion>

  );
}




