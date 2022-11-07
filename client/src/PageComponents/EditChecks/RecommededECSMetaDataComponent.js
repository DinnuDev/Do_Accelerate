import React, { useState, useEffect, useLayoutEffect } from "react";
import {
  Icon,
  Grid,
  GridRow,
  GridColumn, Accordion
} from "semantic-ui-react";
import { TopBorderedgrid } from "../../Components/Grids/Grids";
import styled from "styled-components";
import { ECSTitle, ECSSmallTitle } from "../../Components/Headings/headings";
import { getPreviewResults } from "../../Services/ECSServices";
import CustomFunctions from './CustomFunctions';

const StyledRow = styled(GridRow)`
&&&&{
  padding: 0 0 0 10px;
}
`;

const StyledColumn = styled(GridColumn)`
&&&&{
  display: flex;
  padding-left: 0px;
  text-align:left;
}
`;

export default function RecommededECSMetaDataComponent(props) {
  const [ecsdata, setecsData] = useState(props.data.Edit_checks || []);
  const [customfuncdata, setcustomfuncdata] = useState(props.data.Custom_function || []);
  const [PDSpecData, setPDSpecData] = useState(props.data.PD_Specs || []);
  const [editCFData,setEditCFData] = useState([]);
  const [CFValidationName,setCFValidationName] = useState('');
  const [CFCheckAction,setCFCheckAction] = useState('');
  const [CFEditCheckMessage,setCFEditCheckMessage] = useState('');
  const [CFRequiresResponse,setCFRequiresResponse] = useState('');
  const [CFRequiresManualClose,setCFRequiresManualClose] = useState('');
  const [CFMarkingGroup,setCFMarkingGroup] = useState('');
 const checkActionPriorityOrder = ['','CustomFunction','Update Form Name','Set Subject Status','Set Non Conformant',
  'Set Datapoint Visible','Send Message','Email Notification','Add Form','Add Matrix','Merge Matrix','Open Query'];
  console.log("ecs data before use effect",props.data.Edit_checks);
  useEffect(() => {
    console.log("ecs data",props.data.Edit_checks);
    if (typeof props.data.Edit_checks !== 'undefined') {
      setecsData(props.data.Edit_checks);
    }
    if (typeof props.data.Custom_function !== 'undefined') {
      setcustomfuncdata(props.data.Custom_function)
    }
    if (typeof props.data.PD_Specs !== 'undefined') {
      setPDSpecData(props.data.PD_Specs)
    }
    
   getCFData();
    
  },[ecsdata])
  const getCFData = () => {
    console.log("enterred Cf data");
    let checkActions = [];
    let checkActionMap = {};
    let customFunctionMap = {};
    if(customfuncdata.length === 0 && ecsdata.check_action && ecsdata.check_action.includes("Email Notification")) {
     ecsdata.check_action[0] = "Send Message";
     setecsData(ecsdata);
   }
    for(let k=0;k<customfuncdata.length;k++) {
      if(customfuncdata[k].check_action || customfuncdata[k].check_action == "") {
        checkActionMap[checkActionPriorityOrder.indexOf(customfuncdata[k].check_action)] = customfuncdata[k].check_action ;
        customFunctionMap[checkActionPriorityOrder.indexOf(customfuncdata[k].check_action)] = customfuncdata[k];  
    }
    if(customfuncdata[k].check_action.toLowerCase() === "email notification") {
      customfuncdata[k].check_action = "Send Message";
      setcustomfuncdata(customfuncdata);
    }
    }
    console.log("custom function check actions map",checkActionMap);
    if(customfuncdata.length > 0) {
    let priorityOrder = Object.keys(checkActionMap);
    priorityOrder = priorityOrder.map(x=> parseInt(x));
    console.log("cusotm function priority order1",priorityOrder);
    priorityOrder.sort(function(a,b){return a-b});
    console.log("cusotm function priority order",priorityOrder);
    let topPrior = priorityOrder[priorityOrder.length-1];
    let topPriorCheckAction = checkActionMap[topPrior];
    if(topPriorCheckAction.toLowerCase() === "email notification") {
      topPriorCheckAction = "Send Message"
    }
    let data = customfuncdata.filter(cf => cf.check_action === topPriorCheckAction)
    setEditCFData(data);
    console.log("custom function data",data,editCFData);
    let cf_check_action = data.map(cf => cf.check_action);
    setCFCheckAction(cf_check_action.join(", "));
    console.log("custom function check action",CFCheckAction,cf_check_action);
        let cf_edit_check_message = data.map(cf => cf.edit_check_message);
    let cf_edit_check_message_txt = "";
    cf_edit_check_message.map(msg => {
         if(msg !== "") {
           cf_edit_check_message_txt += msg+", ";
         }
    })
    let cf_ecm_length = cf_edit_check_message_txt.length;
    if(cf_edit_check_message_txt.lastIndexOf(",") === cf_ecm_length-2) {
      cf_edit_check_message_txt =cf_edit_check_message_txt.substring(0,cf_ecm_length-2);
    }
    if(cf_edit_check_message_txt.trim() === "") {
      cf_edit_check_message_txt = "NA"
    }
   console.log("cf edit check msg",cf_edit_check_message_txt);
    setCFEditCheckMessage(cf_edit_check_message_txt);
    console.log("custom function edit check message",CFEditCheckMessage,cf_edit_check_message_txt);
    let cf_requires_response = data.map(cf => cf.requires_response);
    let cf_requires_response_txt = "";
    cf_requires_response.map(msg => {
         if(msg !== "") {
           cf_requires_response_txt += msg+", ";
         }
    })
    let cf_rr_length = cf_requires_response_txt.length;
    if(cf_requires_response_txt.lastIndexOf(",") === cf_rr_length-2) {
      cf_requires_response_txt =cf_requires_response_txt.substring(0,cf_rr_length-2);
    }
    if(cf_requires_response_txt.trim() === ""){
      cf_requires_response_txt = "NA"
    }
    setCFRequiresResponse(cf_requires_response_txt);
     console.log("custom function requires response",CFRequiresResponse,cf_requires_response_txt);
     let cf_requires_manual_close = data.map(cf => cf.requires_manual_close);
     let cf_requires_manual_close_txt = "";
     cf_requires_manual_close.map(msg => {
         if(msg !== "") {
           cf_requires_manual_close_txt += msg+", ";
         }
    })
    let cf_rmc_length = cf_requires_manual_close_txt.length;
    if(cf_requires_manual_close_txt.lastIndexOf(",") === cf_rmc_length-2) {
      cf_requires_manual_close_txt =cf_requires_manual_close_txt.substring(0,cf_rmc_length-2);
    }
    if(cf_requires_manual_close_txt.trim() === ""){
      cf_requires_manual_close_txt = "NA";
    }
     setCFRequiresManualClose(cf_requires_manual_close_txt);
     console.log("custom function requires manual close",CFRequiresManualClose,cf_requires_manual_close_txt);
     let cf_marking_group = data.map(cf => cf.marking_group);
     let cf_marking_group_txt = "";
     cf_marking_group.map(msg => {
         if(msg !== "") {
           cf_marking_group_txt += msg+", ";
         }
    })
    let cf_mg_length = cf_marking_group_txt.length;
    if(cf_marking_group_txt.lastIndexOf(",") === cf_mg_length-2) {
      cf_marking_group_txt =cf_marking_group_txt.substring(0,cf_mg_length-2);
    }
    if(cf_marking_group_txt.trim() === "") {
      cf_marking_group_txt = "NA"
    }
    setCFMarkingGroup(cf_marking_group_txt);
    console.log("custom function marking group",CFMarkingGroup,cf_marking_group_txt);
    }
    let cf_vl_name = customfuncdata.map(cf => cf.validation_name);
    let cf_vl_name_txt = cf_vl_name.join(", ");
    let cf_vl_length = cf_vl_name_txt.length;
    if(cf_vl_name_txt.indexOf(",") === cf_vl_length-1) {
      cf_vl_name_txt =cf_vl_name_txt.substring(0,cf_vl_length-1);
    } else if(cf_vl_name_txt.indexOf(",") === 0){
      cf_vl_name_txt =cf_vl_name_txt.substring(1,cf_vl_length);
    } else {
      cf_vl_name_txt = cf_vl_name_txt;
    }
    setCFValidationName(cf_vl_name_txt);
    console.log("custom function validation name",CFValidationName,cf_vl_name_txt);
   
  }
  const [activeIndex, setactiveIndex] = useState(0);
  const handleTitleClick = ((e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);

  })
   /* check action checking */
  const checkActionEvaluation = () => {
    // console.log(ecsdata.check_action, 'keva')
    let checkActionArray = [];
    if(ecsdata.check_action && ecsdata.check_action.length > 0) {
      ecsdata.check_action.filter((Ca) => {
        checkActionArray.push(Ca.replace(/\s/g, '').toLowerCase());
      })
    }
    let returnValue = false;
    if (Array.isArray(ecsdata.check_action)) {
      if(checkActionArray.includes('openquery')) {
        returnValue = true;
      }
    } else {
        if(ecsdata.check_action && ecsdata.check_action.replace(/\s/g, '').toLowerCase() === 'openquery') {
          returnValue = true;
        }
    }
    return returnValue;
  }
 

  return (<>
    <Grid divided='vertically' style={{ "border": "1px solid rgba(34,36,38,.15)", 'padding': '10px', 'margin': '0px' }}>
      <StyledRow>
        <Grid.Column width={6}>Validation Name</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak:'break-word'}}>{(CFValidationName === "") ? 
            ecsdata.validation_name :
             (ecsdata.validation_name === ""? 
             CFValidationName : 
             ecsdata.validation_name+", "+CFValidationName)}</StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>FormOID</Grid.Column>
        <StyledColumn width={10} >{ecsdata.form_oid}</StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Form Name</Grid.Column>
        <StyledColumn width={10} >{ecsdata.form_name}</StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>User Requirement</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>{ecsdata.user_requirement}</StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Check Type</Grid.Column>
        <StyledColumn width={10} >{ecsdata.check_type}</StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Query Field</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>{ecsdata.query_field}
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Edit Check Category</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
          {ecsdata.edit_check_category}
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>User Parameter Modified(Y/N)</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}} >
          {ecsdata.user_parameter_modified}
        </StyledColumn>
      </StyledRow>

      <StyledRow>
        <Grid.Column width={6}>Check Action</Grid.Column>
        <StyledColumn width={10}style={{ wordBreak: 'break-word'}} >
          {editCFData.length === 0 ?
            (Array.isArray(ecsdata.check_action)
              ? ecsdata.check_action.map((item, index) => {
                  if (index < ecsdata.check_action.length - 1) {
                    return `${item}, `
                  } else {
                    return <span key={index}>{item}</span>
                  }
                }) 
            : ecsdata.check_action) : CFCheckAction}  
          {/*  {typeof ecsdata.check_action != 'undefined' ? ecsdata.check_action.map((item, index) => {
            return <span key={index}>{item}</span>
          }) : null} */}
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Special Instruction</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
          {ecsdata.special_instructions}
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Edit Check Message</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
          {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsdata.edit_check_message : "NA") : CFEditCheckMessage} 
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
         {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsdata.requires_response : "NA") : CFRequiresResponse} 
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Requires Manual Close?(Y/N)</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
         {editCFData.length === 0 ?
             (checkActionEvaluation() ? ecsdata.requires_manual_close : "NA") : CFRequiresManualClose}
        </StyledColumn>

      </StyledRow>
      <StyledRow>
        <Grid.Column width={6}>Marking Group</Grid.Column>
        <StyledColumn width={10} style={{ wordBreak: 'break-word'}}>
          {editCFData.length === 0 ?
             ((ecsdata.marking_group !== "" || checkActionEvaluation()) ? ecsdata.marking_group : "NA") : CFMarkingGroup}  
        </StyledColumn>

      </StyledRow>

    </Grid>
    {PDSpecData != {} && (Object.keys(PDSpecData).length > 0) ?
      <Grid divided='vertically' style={{ 'margin': '10px 0px 0px 0px' }}>
        <Accordion style={{ 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)", width: '100%' }}>
          <Accordion.Title active={activeIndex === 2} index={2} style={{ 'color': '#0460A9' }} from="pdcheck" onClick={handleTitleClick} >
            <b>PD Check MetaData</b>
            <div style={{ float: "right" }}>
              <Icon name='dropdown' style={{ 'float': 'right' }} />
            </div>
          </Accordion.Title>
          <Accordion.Content active={activeIndex === 2} index={2}>
            <div style={{ marginTop: "20px" }}>
              <Grid divided='vertically'>
                <StyledRow>
                  <Grid.Column width={6}>PD Identification Method</Grid.Column>

                  <StyledColumn width={10}>{PDSpecData.PDIdentificationMethod} </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>PD Short Description</Grid.Column>

                  <StyledColumn width={10} >{PDSpecData.PDShortDescription}</StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Protocol Deviation Term for reporting</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.ProtocolDeviationTermforreportin}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>PD Identifier</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.PDIdentifier}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Protocol Deviation Coded Term</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.ProtocolDeviationCodedTerm}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Protocol Visit Number/Description</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.ProtocolVisitNumberDescription}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Requirement of Medical Review (Y/N)</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.RequirementofMedicalReview}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>Blinded (Y/N)</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.Blinded}
                  </StyledColumn>

                </StyledRow>
                <StyledRow>
                  <Grid.Column width={6}>PD Obsolete</Grid.Column>

                  <StyledColumn width={10}>
                    {PDSpecData.PDObsolete}
                  </StyledColumn>

                </StyledRow>
              </Grid>

            </div>
          </Accordion.Content>
        </Accordion>
      </Grid>

      : ""}

    {/*{customfuncdata != 0 &&
      customfuncdata.map((item, index) => {
        return (
          <Grid divided='vertically' style={{ 'margin': '0px 0px 0px 0px' }}>
            <Accordion style={{ marginTop: '10px', 'padding': '10px', 'borderRadius': '0px', "border": "1px solid rgba(34,36,38,.15)", width: '100%' }}>
              <Accordion.Title active={activeIndex === index + 1} index={index + 1} style={{ 'color': '#0460A9' }} onClick={handleTitleClick} >
                <b>Custom function {index + 1}</b>
                <div style={{ float: "right" }}>

                  <Icon name='dropdown' style={{ 'float': 'right' }} />
                </div>
              </Accordion.Title>
              <Accordion.Content active={activeIndex === index + 1} index={index + 1}>
                <div style={{ marginTop: "20px" }}>

                  <Grid divided='vertically'>
                    <StyledRow>
                      <Grid.Column width={6} style={{ marginTop: "2%" }}>Validation Name</Grid.Column>

                      <StyledColumn width={10} style={{ height: "60%", marginTop: "2%" }}>{item.validation_name}</StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>FormOID</Grid.Column>

                      <StyledColumn width={10}>{item.form_oid}</StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Form Name</Grid.Column>

                      <StyledColumn width={10}>{item.form_name}</StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>User Requirement</Grid.Column>

                      <StyledColumn width={10}>{item.user_requirement}</StyledColumn>

                    </StyledRow>
                    <StyledRow style={{ padding: "0 0 20px 10px" }}>
                      <Grid.Column width={6}>Check Type</Grid.Column>

                      <StyledColumn width={10}>
                        {item.check_type}
                      </StyledColumn>


                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Query Field</Grid.Column>

                      <StyledColumn width={10} style={{ height: "60%", marginTop: "2%" }}>
                        {item.query_field}
                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Edit Check Category</Grid.Column>

                      <StyledColumn width={10}>{item.edit_check_category}</StyledColumn>


                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>User Parameter Modified(Y/N)</Grid.Column>

                      <StyledColumn width={10}>
                        {item.user_parameter_modified}
                      </StyledColumn>


                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Check Action</Grid.Column>

                      <StyledColumn width={10}>
                        {typeof item.check_action !== 'string' && item.check_action.length > 1 ? item.check_action.map((item, index) => {
                          if (index < item.check_action.length - 1) {
                            return (`${item}, `)
                          } else {
                            return <span key={index}>{item}</span>
                          }
                        }) : item.check_action}

                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Special Instruction</Grid.Column>

                      <StyledColumn width={10}>
                        {item.special_instructions}
                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Edit Check Message</Grid.Column>

                      <StyledColumn width={10}>
                        {item.edit_check_message}
                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Requires Response?(Y/N)</Grid.Column>

                      <StyledColumn width={10}>
                        {item.requires_response}
                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Requires Manual Close?(Y/N)</Grid.Column>

                      <StyledColumn width={10}>
                        {item.requires_manual_close}
                      </StyledColumn>

                    </StyledRow>
                    <StyledRow>
                      <Grid.Column width={6}>Marking Group</Grid.Column>

                      <StyledColumn width={10}>
                        {item.marking_group}
                      </StyledColumn>

                    </StyledRow>

                  </Grid>

                </div>
              </Accordion.Content>
            </Accordion>

          </Grid>)
      })
} */}




  </>)
}