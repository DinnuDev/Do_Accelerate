
import React, { useState, useEffect } from "react";
import {
  Icon,
  Grid,
  Accordion,
  Input,
  Button,
  Dropdown,
  GridRow,
  GridColumn
} from "semantic-ui-react";

import styled from "styled-components";
import CheckStepComponent from './CheckStepComponent';
import CheckActionComponent from './CheckActionComponent';

export default function ALSMetaData(props) {
  const [alsmetadata, setALSMetadata] = useState(props.alsmetadata.als_metadata || {});
  const [activeIndex, setactiveIndex] = useState(0);
  const [optionData, setoptionData] = useState([]);
  const [editfields, setEditFields] = useState(false);
  const [closePopup, setClosePopup] = useState(false);
  const [newWidth, setNewWidth] = useState(false);

  useEffect(() => {
    //console.log("props ", props);
    return () => {
      setClosePopup(!closePopup);
      setNewWidth(false);
     //console.log("crfpop1", closePopup, newWidth);
    };
  }, []);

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
  
  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
  })


  const setFolderIdData = (value) => {
    /* const data = {
      "FolderOID": oid,
      "mapped_folder_oid": value,
      "mapped_folder_name": mfname,
      'isUseradded':true,
      'checkaction':index
    } */
    if(typeof props.alsmetadata.after_selection.dest_folder_oid  == 'undefined'){
      props.alsmetadata.after_selection['dest_folder_oid'] = [];
    }
    props.alsmetadata.after_selection.dest_folder_oid.push(value)
    props.handleALSEdit(props.alsmetadata.after_selection);
    handleAdd('FolderOID');
    //props.saveEditECSData(props.alsmetadata)
  }
  const setcheckActionFormIdData = (data) => {
    /* const data = {
      "OID": oid,
      "DraftFormName": dfname,
      "mapped_form_name": mfname,
      "mapped_form_oid": mfoid,
      'isUseradded':true,
      'checkaction':index
    } */
    if(typeof props.alsmetadata.after_selection.dest_add_form  == 'undefined'){
      props.alsmetadata.after_selection['dest_add_form'] = [];
    }
    props.alsmetadata.after_selection.dest_add_form.push(data)
    props.handleALSEdit(props.alsmetadata.after_selection);
    handleAdd('FormOID');
   //
  }
  const setFolderOIDData = (value) => {
    /* const data = {
      "FolderOID": oid,
      "mapped_folder_oid": mfoid,
      "mapped_folder_name": mfname,
      'isUseradded':true,
      'checkstep':index
    } */
    if(typeof props.alsmetadata.after_selection.dest_folder_oid  == 'undefined'){
      props.alsmetadata.after_selection['dest_folder_oid'] = [];
    }
    props.alsmetadata.after_selection.dest_folder_oid.push(value)
    props.handleALSEdit(props.alsmetadata.after_selection);
    handleAdd('FolderOID');
  }
  const handleAdd =(id)=>{
    props.saveEditECSData(props.alsmetadata, id);
  }

  return (
    <>
      <Accordion style={{ 'margin': '10px 0', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)" }}>
        <Accordion.Title active={activeIndex === 1} index={1} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
          <b>Check Info</b>
          <div style={{ float: "right" }}>
            <Icon name='dropdown' style={{ 'float': 'right' }} />
          </div>

        </Accordion.Title>
        <Accordion.Content active={activeIndex === 1} index={1}>
          <div style={{ marginTop: "20px" }}>
            <Grid divided='vertically'>
            <StyledRow>
                <Grid.Column width={6}>Check Name</Grid.Column>
                <StyledColumn width={10} style={{ height: "60%", marginTop: "2%", wordBreak: "break-word" }}>
                    {typeof alsmetadata.Check_info != 'undefined' ? alsmetadata.Check_info.CheckName : ""}
                  </StyledColumn>
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>Check Active</Grid.Column>
                <Grid.Column width={10} style={{'display':'flex', 'justifyContent':'space-around'}}>{typeof alsmetadata.Check_info != 'undefined' ? (alsmetadata.Check_info.CheckActive === true) ? <span>true</span>:<span>false</span>: ""} </Grid.Column>
              </StyledRow>
              <StyledRow>
                <Grid.Column width={6}>BypassDuringMigration</Grid.Column>
                <Grid.Column width={10} style={{'display':'flex', 'justifyContent':'space-around'}}> {typeof alsmetadata.Check_info != 'undefined' ? (alsmetadata.Check_info.BypassDuringMigration === true) ? <span>true</span>:<span>false</span>: ""}  </Grid.Column>
              </StyledRow>
              
            </Grid>
          </div>
        </Accordion.Content>
      </Accordion>
      {
        typeof alsmetadata.CheckSteps != 'undefined' ? alsmetadata.CheckSteps.map((item, index) => {
          return (
            <CheckStepComponent data={item} index={index} setfolderoid={setFolderOIDData} compatiblilityData={props.compatiblilityData} selectiondata={props.alsmetadata.after_selection} handleAdd={handleAdd} role = {props.role}/>
          )
        })
      :null}
      {
       typeof alsmetadata.CheckActions != 'undefined' ? alsmetadata.CheckActions.map((item, index) => {
          return (
            <CheckActionComponent setfolderid={setFolderIdData} setformid={setcheckActionFormIdData} data={item} alsdata={alsmetadata} index={index}  compatiblilityData={props.compatiblilityData} selectiondata={props.alsmetadata.after_selection} handleAdd={handleAdd} role = {props.role} />
          )
        })
      :null}
     
      
    </>
  );
}
