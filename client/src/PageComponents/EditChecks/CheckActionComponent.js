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
import { retiveCartDetails, retiveVisitDetails } from '../../Services/ECSServices';
import { AppContext } from "../../Store/AppContext";
import Roles from "../../Utils/Roles.json";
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
export default function CheckActionComponent(props) {
    const [checkactionData, setcheckactonData] = useState(props.data);
    const { appState } = useContext(AppContext);
    const [activeIndex, setactiveIndex] = useState(0);
    const [optionData, setoptionData] = useState([]);
    const [folderData, setfolderData] = useState([]);
    const [showRequiredMsg, setshowRequiredMsg] = useState(true)
    const [closePopup, setClosePopup] = useState(false);
    const [compatiblitystatus, setcompatiblitystatus] = useState(false);
    const [newWidth, setNewWidth] = useState(false);
    const [currentStepFolderOID, setcurrentStepFolderOID] = useState("")
    const [currentStepFormOID, setcurrentStepFormOID] = useState("");
    const [mappedfolderdata, setmappedfolderdata] = useState({});
    const [mappedformdata, setmappedformdata] = useState({});

    useEffect(() => {
        console.log("check action data", checkactionData);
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
        if (typeof props.selectiondata.dest_folder_oid !=='undefined' && props.selectiondata.dest_folder_oid.length > 0) {
            for (var i = 0; i < props.selectiondata.dest_folder_oid.length; i++) {
                if (typeof props.selectiondata.dest_folder_oid[i].isUseradded != 'undefined' && props.selectiondata.dest_folder_oid[i].isUseradded && typeof props.selectiondata.dest_folder_oid[i].checkaction != 'undefined' && props.selectiondata.dest_folder_oid[i].checkaction === props.index) {
                    setcurrentStepFolderOID(props.selectiondata.dest_folder_oid[i].mapped_folder_name)
                }
            }
        }

        if (typeof props.selectiondata.dest_add_form !=='undefined' && props.selectiondata.dest_add_form.length > 0) {
            for (var i = 0; i < props.selectiondata.dest_add_form.length; i++) {
                if (typeof props.selectiondata.dest_add_form[i].isUseradded != 'undefined' && props.selectiondata.dest_add_form[i].isUseradded && typeof props.selectiondata.dest_add_form[i].checkaction != 'undefined' && props.selectiondata.dest_add_form[i].checkaction === props.index) {
                    setcurrentStepFormOID(props.selectiondata.dest_add_form[i].mapped_form_name)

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
                    setfolderData([ {key: '',value: '',text: ''}, ...sortedArray]);
                }
            });
        }

        if (titleProps.hasactionType) {
            let _toreturn = []
            const _stdCode = {
                "study_code": typeof appState.studyCode != 'undefined' ? appState.studyCode : appState.ecs_data.study_code,
                "doc_types": ["cart_items"],
                "filters": { "cart_type": ["CRF"] }
            }

            retiveCartDetails(_stdCode).then(res => {
                if (res && res.data && res.data.result) {
                    res.data.result.cart_items.map(item => {
                        if (item.cart_source !== "custom") {
                            _toreturn.push({ key: item.OID, text: item.DraftFormName, value: item.OID })
                        }

                    })
                    setoptionData([ {key: '', value: "", text: ''}, ..._toreturn]);
                }
            });

        }
    })

    const handleFolderOIDChange = (e, value) => {
        const data = {
            "FolderOID": value.data.FolderOID,
            "mapped_folder_oid": value.value,
            "mapped_folder_name": e.currentTarget.textContent,
            'isUseradded':true,
            'checkaction':props.index
          }
          setmappedfolderdata(data);
        //props.setfolderid(value.data.FolderOID, value.value, props.index, e.currentTarget.textContent);

    }
    const handleFormOIDChange = (e, value) => {
        const data = {
            "OID": value.data.FormOID,
            "DraftFormName": value.data.DraftName,
            "mapped_form_name": e.currentTarget.textContent,
            "mapped_form_oid": value.value,
            'isUseradded':true,
            'checkaction':props.index
          }
          setmappedformdata(data);
        //props.setformid(value.data.FormOID, value.data.DraftName, e.currentTarget.textContent, value.value, props.index)
    }
    const addCheckStep = () => {
        if(Object.keys(mappedfolderdata).length > 0){
            props.setfolderid(mappedfolderdata);
        }
        if(Object.keys(mappedformdata).length > 0){
            props.setformid(mappedformdata);
        }
    }
    const checkSaveButton = () => {
        let toreturn = false;
        if (compatiblitystatus) {
            if ((checkactionData.FolderOID !== "" && currentStepFolderOID == "") || (checkactionData.ActionType === "AddForm" && currentStepFormOID == "")) {
                toreturn = true
            }

        }

        return toreturn;
    }
    return (
        <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
            <Accordion.Title active={activeIndex === (props.index + props.alsdata.CheckSteps.length)} index={props.index + props.alsdata.CheckSteps.length} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} hasfolderOIDPresent={checkactionData.FolderOID !== "" ? true : false} hasactionType={checkactionData.ActionType == "AddForm" ? true : false} >
                <b>Check Action {props.index + 1}</b>
                <div style={{ float: "right" }}>
                    <Icon name='dropdown' style={{ 'float': 'right' }} />
                </div>

            </Accordion.Title>
            <Accordion.Content active={activeIndex === props.index + props.alsdata.CheckSteps.length} index={props.index + props.alsdata.CheckSteps.length}>
                {checkactionData.ActionType == "AddForm" && compatiblitystatus && currentStepFormOID == "" ? <StyledRow style={{ 'padding': '0px' }}><span style={{ 'color': '#ff0000', 'padding': '0px' }}>ActionOptions required</span></StyledRow> : null}
                {checkactionData.FolderOID !== "" && compatiblitystatus && currentStepFolderOID == "" ? <StyledRow style={{ 'padding': '0px' }}><span style={{ 'color': '#ff0000' }}>FolderOID required</span></StyledRow> : null}
                <div style={{ marginTop: "20px" }}>
                    <Grid divided='vertically'>
                        <StyledRow>
                            <Grid.Column width={6}>CheckName</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.CheckName ? checkactionData.CheckName : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>FolderOID</Grid.Column>
                            {checkactionData.FolderOID !== "" && compatiblitystatus ?
                                <Grid.Column width={10} style={{'paddingLeft':'0px' }}>
                                    
                                    {currentStepFolderOID == "" ? 
                                   <><StyledColumn style={{ 'width': '30%', 'float': 'left' }}>{checkactionData.FolderOID ? checkactionData.FolderOID : ""} </StyledColumn>
                                    <StyledColumn style={{ 'width': '70%', 'float': 'left' }}> <Dropdown disabled = {props && props.role && (props.role===Roles.RoleOptions[0].value) ? false : true } selection onChange={handleFolderOIDChange} data={checkactionData} options={folderData} folderoid={checkactionData.FolderOID} placeholder="Select" width="mini" basic style={{ 'minWidth': '12em' }} /></StyledColumn> 
                                   </> : 
                                    <StyledColumn style={{ 'width': '100%', 'float': 'left' }}>{currentStepFolderOID} </StyledColumn>}
                                    </Grid.Column>
                                : <StyledColumn width={10}>{checkactionData.FolderOID}</StyledColumn>
                            }

                        </StyledRow>
                       
                        <StyledRow>
                            <Grid.Column width={6}>FormOID</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.FormOID ? checkactionData.FormOID : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>FieldOID</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.FieldOID ? checkactionData.FieldOID : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>VariableOID</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.VariableOID ? checkactionData.VariableOID : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>RecordPosition</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.RecordPosition ? checkactionData.RecordPosition : ""} </StyledColumn>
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
                            <StyledColumn width={10}>{checkactionData.LogicalRecordPosition ? checkactionData.LogicalRecordPosition : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>Scope</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.Scope ? checkactionData.Scope : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                            <Grid.Column width={6}>OrderBy</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.OrderBy ? checkactionData.OrderBy : ""} </StyledColumn>
                        </StyledRow>

                        <StyledRow>
                            <Grid.Column width={6}>ActionType</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.ActionType ? checkactionData.ActionType : ""} </StyledColumn>

                        </StyledRow>

                        <StyledRow>
                            <Grid.Column width={6}>ActionString</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.ActionString ? checkactionData.ActionString : ""} </StyledColumn>
                        </StyledRow>

                        <StyledRow>
                            <Grid.Column width={6}>ActionOptions</Grid.Column>
                            {checkactionData.ActionType === "AddForm" && compatiblitystatus ?
                                <StyledColumn width={10}>
                                    {currentStepFormOID == "" ? 
                                    <><StyledColumn style={{ 'width': '30%', 'float': 'left' , 'wordBreak': 'break-word'}} >{checkactionData.ActionOptions} </StyledColumn>
                                        <StyledColumn style={{ 'width': '70%', 'float': 'left' }} > 
                                        <Dropdown disabled = {props && props.role && (props.role===Roles.RoleOptions[0].value) ? false : true } selection name="ActionOptions" onChange={handleFormOIDChange} options={optionData} data={checkactionData} placeholder="Select" width="mini" basic style={{ width: '280px' }} /></StyledColumn></> : 
                        <StyledRow>
                        {/*<StyledColumn width={5} style={{ 'wordBreak': 'break-word' }}>{checkactionData.ActionOptions} </StyledColumn>*/}
                        <StyledColumn width={10} style={{ 'wordBreak': 'break-word' }}>{currentStepFormOID} </StyledColumn>
                        </StyledRow>}
                                </StyledColumn>
                                : <StyledColumn width={10}>{checkactionData.ActionOptions}</StyledColumn>}






                        </StyledRow>

                        <StyledRow>
                            <Grid.Column width={6}>ActionScript</Grid.Column>
                            <StyledColumn width={10}>{checkactionData.ActionScript ? checkactionData.ActionScript : ""} </StyledColumn>
                        </StyledRow>
                        <StyledRow>
                        {props && props.role && (props.role===Roles.RoleOptions[0].value) ? 
                            checkSaveButton() ?
                                <StyledButtonAdd primary size='small' onClick={addCheckStep} style={{
                                    'marginBottom': '12px', 'marginLeft': 'auto', 'marginRight': 'auto'
                                }}>Save</StyledButtonAdd> : null : ''}

                        </StyledRow>

                    </Grid>
                </div>
            </Accordion.Content>
        </Accordion>

    );
}
