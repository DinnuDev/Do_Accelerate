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

export default function RecommededECSMetaDataComponent(props) {
    const [alsdata, setalsData] = useState(props.data);
    const [activeIndex, setactiveIndex] = useState(0);

    const handleTitleClick = ((e, titleProps) => {
        const index = titleProps.index;
        const newIndex = activeIndex === index ? -1 : index;
        setactiveIndex(newIndex);
        scroolToDiv();
    })
    const scroolToDiv  = () => {
        let idInfo = "acc0";
        var myElement = document.getElementById(idInfo);
        var topPos = myElement.offsetTop;
        myElement.scrollTop = topPos;

    }
    return (
        <>
            <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
                <Accordion.Title active={activeIndex === 0} index={0} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
                    <b>Check Info</b>
                    <div style={{ float: "right" }}>
                        <Icon name='dropdown' style={{ 'float': 'right' }} />
                    </div>

                </Accordion.Title>
                <Accordion.Content active={activeIndex === 0} index={0}>
                    <div style={{ marginTop: "20px" }}>
                        <Grid divided='vertically'>
                            <StyledRow>
                                <Grid.Column width={6}>CheckName</Grid.Column>
                                <StyledColumn width={10} >{typeof alsdata.Check_info != 'undefined' ? alsdata.Check_info.CheckName : ""}</StyledColumn>

                            </StyledRow>
                            <StyledRow>
                                <Grid.Column width={6}>Check Active</Grid.Column>
                                <Grid.Column width={10} style={{'display':'flex', 'justifyContent':'space-around'}}>{typeof alsdata.Check_info != 'undefined' ? (alsdata.Check_info.CheckActive === true) ? <span>true</span>:<span>false</span>: ""} </Grid.Column>

                            </StyledRow>
                            <StyledRow>
                                <Grid.Column width={6}>BypassDuringMigration</Grid.Column>
                                <Grid.Column width={10} style={{'display':'flex', 'justifyContent':'space-around'}}>
                                    {typeof alsdata.Check_info != 'undefined' ? (alsdata.Check_info.BypassDuringMigration === true) ? <span>true</span>:<span>false</span>: ""}
                                </Grid.Column>

                            </StyledRow>
                        </Grid>
                    </div>
                </Accordion.Content>
            </Accordion>
            {
                typeof props.data.CheckSteps != 'undefined' ? props.data.CheckSteps.map((item, index) => {
                    return (
                        <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
                            <Accordion.Title active={activeIndex === index + 1} index={index + 1} onClick={handleTitleClick} style={{ 'color': '#0460A9' }}>
                                <b>Check Step {index + 1}</b>
                                <div style={{ float: "right" }}>
                                    <Icon name='dropdown' style={{ 'float': 'right' }} />
                                </div>

                            </Accordion.Title>
                            <Accordion.Content active={activeIndex === index + 1} index={index + 1}>
                                <div style={{ marginTop: "20px" }}>
                                    <Grid divided='vertically'>
                                        <StyledRow>
                                            <Grid.Column width={6}>Check Name</Grid.Column>
                                            <StyledColumn width={10}>{item.CheckName } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>StepOrdinal</Grid.Column>
                                            <StyledColumn width={10}>{item.StepOrdinal} </StyledColumn>

                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>CheckFunction</Grid.Column>
                                            <StyledColumn width={10}>{item.CheckFunction } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>StaticValue</Grid.Column>
                                            <StyledColumn width={10}>{item.StaticValue } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>DataFormat</Grid.Column>
                                            <StyledColumn width={10}>{item.DataFormat } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>VariableOID</Grid.Column>
                                            <StyledColumn width={10}>{item.VariableOID } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FolderOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FolderOID } </StyledColumn>

                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FormOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FormOID } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FeildOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FieldOID } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>RecordPosition</Grid.Column>
                                            <StyledColumn width={10}>{item.RecordPosition } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>CustomFunction</Grid.Column>
                                            <StyledColumn width={10}>{item.CustomFunction } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>LogicalRecordPosition</Grid.Column>
                                            <StyledColumn width={10}>{item.LogicalRecordPosition} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>Scope</Grid.Column>
                                            <StyledColumn width={10}>{item.Scope} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>OrderBy</Grid.Column>
                                            <StyledColumn width={10}>{item.OrderBy } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FormRepeatNumber</Grid.Column>
                                            <StyledColumn width={10}>{item.FormRepeatNumber } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FolderRepeatNumber</Grid.Column>
                                            <StyledColumn width={10}>{item.FolderRepeatNumber} </StyledColumn>
                                        </StyledRow>
                                    </Grid>
                                </div>
                            </Accordion.Content>
                        </Accordion>
                    )
                })
                    : null}

            {
                typeof props.data.CheckActions != 'undefined' ? props.data.CheckActions.map((item, index) => {
                    return (
                        <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
                            <Accordion.Title active={activeIndex === (1 + props.data.CheckSteps.length)} index={1 + props.data.CheckSteps.length} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
                                <b>Check Action {index + 1}</b>
                                <div style={{ float: "right" }}>
                                    <Icon name='dropdown' style={{ 'float': 'right' }} />
                                </div>

                            </Accordion.Title>
                            <Accordion.Content active={activeIndex === 1 + props.data.CheckSteps.length} index={1 + props.data.CheckSteps.length}>
                                <div style={{ marginTop: "20px" }}>
                                    <Grid divided='vertically'>
                                        <StyledRow>
                                            <Grid.Column width={6}>Check Name</Grid.Column>
                                            <StyledColumn width={10}>{item.CheckName } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FolderOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FolderOID} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FormOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FormOID} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>FeildOID</Grid.Column>
                                            <StyledColumn width={10}>{item.FieldOID } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>VariableOID</Grid.Column>
                                            <StyledColumn width={10}>{item.VariableOID} </StyledColumn>
                                        </StyledRow>
                                        
                                        <StyledRow>
                                            <Grid.Column width={6}>RecordPosition</Grid.Column>
                                            <StyledColumn width={10}>{item.RecordPosition} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>PageRepeatNumber</Grid.Column>
                                            <StyledColumn width={10}> </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>InstanceRepeatNumber</Grid.Column>
                                            <StyledColumn width={10}> </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>LogicalRecordPosition</Grid.Column>
                                            <StyledColumn width={10}>{item.LogicalRecordPosition} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>Scope</Grid.Column>
                                            <StyledColumn width={10}>{item.Scope} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>OrderBy</Grid.Column>
                                            <StyledColumn width={10}>{item.OrderBy } </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>ActionType</Grid.Column>
                                            <StyledColumn width={10}>{item.ActionType} </StyledColumn>
                                        </StyledRow>
                                        <StyledRow>
                                            <Grid.Column width={6}>ActionString</Grid.Column>
                                            <StyledColumn width={10}>{item.ActionString} </StyledColumn>
                                        </StyledRow>

                                        <StyledRow>
                                            <Grid.Column width={6}>ActionOptions</Grid.Column>
                                            <StyledColumn width={10} style={{wordBreak:"break-word"}}>{item.ActionOptions}</StyledColumn>
                                        </StyledRow>

                                        <StyledRow>
                                            <Grid.Column width={6}>ActionScript</Grid.Column>
                                            <StyledColumn width={10}>{item.ActionScript} </StyledColumn>
                                        </StyledRow>
                                        {/* <StyledRow>
                                            <Grid.Column width={6}>RecordPosition</Grid.Column>
                                            <StyledColumn width={10}>{item.RecordPosition} </StyledColumn>
                                        </StyledRow> */}

                                    </Grid>
                                </div>
                            </Accordion.Content>
                        </Accordion>

                    )
                })
                    : null}

        </>)
}