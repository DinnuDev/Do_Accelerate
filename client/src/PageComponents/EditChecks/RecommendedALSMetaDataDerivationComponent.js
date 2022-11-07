import React, { useState, useEffect, useLayoutEffect } from "react";
import {
    Icon,
    Grid,
    GridRow,
    GridColumn,
    Accordion
} from "semantic-ui-react";
import styled from "styled-components";
import { ECSTitle, ECSSmallTitle } from "../../Components/Headings/headings";
import { getPreviewResults } from "../../Services/ECSServices";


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

export default function RecommendedALSMetaDataDerivationComponent(props) {
    const [alsdata, setalsData] = useState(props.data);
    const [activeIndex, setactiveIndex] = useState(0);

    const handleTitleClick = ((e, titleProps) => {
        const index = titleProps.index;
        const newIndex = activeIndex === index ? -1 : index;
        setactiveIndex(newIndex);
    })
    return (
        <>
            <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
                <Accordion.Title active={activeIndex === 1} index={1} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
                    <b style={{fontFamily:"Segoe UI Semibold"}}>Derivation Info</b>
                    <div style={{ float: "right" }}>
                        <Icon name='dropdown' style={{ 'float': 'right' }} />
                    </div>
                </Accordion.Title>
                <Accordion.Content active={activeIndex === 1} index={1}>
                    <div style={{ marginTop: "20px" }}>
                        <Grid divided='vertically'>
                            <StyledRow>
                                <Grid.Column width={6}>Derivation Name</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ?  alsdata.Derivation_info.DerivationName : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>Active</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ?  alsdata.Derivation_info.Active  : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>FolderOID</Grid.Column>
                                <StyledColumn  width={10}>{ typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.FolderOID : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>FormOID</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ?  alsdata.Derivation_info.FormOID: ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>FieldOID</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.FieldOID:""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>VariableOID</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.VariableOID: ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>Record Position</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.RecordPosition :""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>AllVariablesInFolders</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.AllVariablesInFolders : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>AllVariablesInFields</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ?  alsdata.Derivation_info.AllVariablesInFields : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ?  alsdata.Derivation_info.FormRepeatNumber :""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
                                <StyledColumn  width={10}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.FolderRepeatNumber : ""} </StyledColumn>
                            </StyledRow>

                            <StyledRow>
                                <Grid.Column width={6}>BypassDuringMigartion</Grid.Column>
                                <StyledColumn width={6}>{typeof alsdata.Derivation_info !== 'undefined' ? alsdata.Derivation_info.BypassDuringMigartion : ""} </StyledColumn>
                            </StyledRow>

                        </Grid>
                    </div>
                </Accordion.Content>
            </Accordion>
            
      {typeof alsdata.DerivationSteps !== 'undefined' ? alsdata.DerivationSteps.map((item, index) => {
          return (
          <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
          <Accordion.Title active={activeIndex === index + 2} index={index + 2}  style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
            <b>Derivation Step {index + 1}</b>
            <div style={{ float: "right" }}>
              <Icon name='dropdown' style={{ 'float': 'right' }} />
            </div>
    
          </Accordion.Title>
          <Accordion.Content active={activeIndex === index + 2} index={index + 2}>
            <div style={{ marginTop: "20px" }}>
              <Grid divided='vertically'>
                <StyledRow>
                  <Grid.Column width={6}>DerivationName</Grid.Column>
                  <StyledColumn width={10}>{item.DerivationName} </StyledColumn>
    
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>StepOrdinal</Grid.Column>
                  <StyledColumn  width={10}>{item.StepOrdinal} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>DataFormat</Grid.Column>
                  <StyledColumn  width={10}>{item.DataFormat} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>VariableOID</Grid.Column>
                  <StyledColumn  width={10}>{item.VariableOID} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>StepValue</Grid.Column>
                  <StyledColumn  width={10}>{item.StepValue} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>StepFunction</Grid.Column>
                  <StyledColumn  width={10}>{item.StepFunction} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>FolderOID</Grid.Column>
                  <StyledColumn  width={10}>{item.FolderOID ? item.FolderOID : ""} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>FormOID</Grid.Column>
                  <StyledColumn  width={10}>{item.FormOID} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>FeildOID</Grid.Column>
                  <StyledColumn  width={10}>{item.FieldOID} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>RecordPosition</Grid.Column>
                  <StyledColumn width={10}>{item.RecordPosition} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>CustomFunction</Grid.Column>
                  <StyledColumn  width={10}>{item.CustomFunction} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>LogicalRecordPosition</Grid.Column>
                  <StyledColumn width={10}>{item.LogicalRecordPosition} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Scope</Grid.Column>
                  <StyledColumn  width={10}>{item.Scope} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>OrderBy</Grid.Column>
                  <StyledColumn  width={10}>{item.OrderBy} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
                  <StyledColumn  width={10}>{item.FormRepeatNumber} </StyledColumn>
                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
                  <StyledColumn  width={10}>{item.FolderRepeatNumber} </StyledColumn>
                </StyledRow>
              </Grid>
            </div>
          </Accordion.Content>
        </Accordion>
     ) })
      : null }
        </>)
}