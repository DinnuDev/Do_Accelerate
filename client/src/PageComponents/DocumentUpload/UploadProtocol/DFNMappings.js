import React, { useState, useEffect ,useContext} from "react";
import { Icon, Grid, Button, GridRow,Table ,Dropdown} from "semantic-ui-react";
import styled from "styled-components";
import messages from "../../../Utils/messages.json";
import { StudyFormInput } from '../../../Components/Forms/FormFields.js';
import {PrimaryButton,StudyDetailsButton} from '../../../Components/Button/ButtonCore';
import { StudyDetailsHeading,ComponentSpan } from "../../../Components/Typography/Typography";
import { getLabelList} from "../../../Services/UploadProtocolServices";
import { groupBy } from 'lodash';
import {updateVisit,updateAlsStudyDetails} from '../../../Services/StudyDashBoardServices' ;
import { AppContext } from "../../../Store/AppContext";


const Container = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  margin: 28px 35px 22px 13px;
  border-width: 2px;
  border-radius: 2px;
  border-color: #e6a157;
  //border-color: #e6a157;
  border-style: dashed;
  background-color: #fafdff;
  //color: #e6a157;
  outline: none;
  transition: border 0.24s ease-in-out;
  background:#e6a157;
  height: 270px
`;


const HeadingFileName = styled.h5`
  text-align: center;
  color: #ffffff; 
  margin-top: 35px !important;
  font-size: 17px;
`;

const HeadingFail = styled.div`
  text-align: center; 
  color: #ffffff; 
  padding-top: 20px;
  display:block;
  font-size: 20px;
  margin-top: 7px;
`;

const ErrorIcon = styled(Icon)`
  &&&&{
    padding-top: 15px;
    color: #ffffff;
  }
`;

const Div = styled.div`
  line-height: 1px;
`;

const Containerstudydetails = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  margin: 28px 35px 22px 13px;
  border-width: 2px;
  border-radius: 2px;
  outline: none;
  transition: border 0.24s ease-in-out;
`;

const MyStudy = styled.div`
  text-align: left;
  font-size: 18px;
  font-weight: bold;
  -webkit-letter-spacing: 0px;
  -moz-letter-spacing: 0px;
  -ms-letter-spacing: 0px;
  letter-spacing: 0px;
  opacity: 1;
  margin-top: 10px;
`

const MultiSelectDropDown= styled(Dropdown)`{
  &&&& {
    a {
      background-color: #0460a9;
      color:#fff;
    }
  }
}`;

const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`;

const StyledText = styled.div`
font-size : 0.875rem;
font-family : "Segoe UI Semibold";
color : #F5A623;
`

export default function DFNMappings(props){
    const { appState, appDispatch } = useContext(AppContext);
    const [dfnmapping,setdfnmapping] = useState([])
    const [options,handleDropDownOptions] = useState([]);
    const [selectedoptions,handleselectedoptions] = useState([])
    const [isFormValid, handleisFormValid] = useState(true);
    const [isEmptyFormvalid,handleisEmptyFormvalid] = useState(true)
    const [errorindexarray,seterrorindex] = useState([])
    const [emptyerrorindex,setemptyerrorindex] = useState([])
     useEffect(()=>{
          if(props.dFNMappings) {
            if(props && props.dFNMappings &&  props.dFNMappings !== dfnmapping) {
                let dfnmaapingarrays=props.dFNMappings.map((dfnm)=>{
                    //dfnm["labelarray"]=dfnm.label.split(',')
                  return dfnm
                })
                setdfnmapping(dfnmaapingarrays)
                if(props.dFNMappings.length>0){
                    getLabelList(props.dFNMappings[0]["study_code"]).then((response)=>{
                        if(response.data.status === "SUCCESS"){
                         let label_list=response.data.result.label_list
                           if(label_list !== options) {
                   let groupedData = groupBy(label_list &&label_list.length > 0 &&label_list,(o=>o.split(",")[0]))
                   let options =[]   
                  for(let key in groupedData){
                    if(groupedData[key].length === 1) {
                      options.push({
                      key:groupedData[key][0],
                      text:groupedData[key][0],
                     value:groupedData[key][0],
                    })
                    } else {
                    options.push({
                         key:key,
                         text:key,
                         value:key,
                     })
                 for(let i=0;i<groupedData[key].length;i++) {
                     options.push({
                         key:groupedData[key][i],
                         text:groupedData[key][i],
                         value:groupedData[key][i],
                       })
                   }
                   }
               }
               let optionsvalues=options.map((op)=>{
                   return op["value"]
               })
               dfnmaapingarrays.map((df)=>{
                 let includeslabel=optionsvalues.includes(df.label)
                 if(includeslabel===false){
                   options.push({
                         key:df.label,
                         text:df.label,
                         value:df.label,
                       })
                 }
               })
            handleDropDownOptions([...options])
      }
                        }   
                    })
                }
            }
        }
        return () => {  
        }
    },[props.dFNMappings ])

    const formSubmit = (e) => {

          // let updatecloseobj=props.apiresponse
          // updatecloseobj["status"] = "Closed"
          // updatecloseobj.payload[0].DFNMappings=dfnmapping
          // console.log("updatecloseobj",updatecloseobj)
          // updateAlsStudyDetails(updatecloseobj).then(response=>{
          //            if(res.data.status === "SUCCESS"){
          //                props.setflagvalue(0)
          //            }             
          // })
           let formvalid=true
           let emptyformvalid=true
           let indexarray=[]
           let emptydropdownarray=[]
           dfnmapping.map((el,index)=>{
          if(el.label.replace(/ +/g,"").includes(",,")){
           if(formvalid===true){
            formvalid=false
           }
            indexarray.push(index)
         }
         if(el.label.trim().length===0){
           if(emptyformvalid===true){
           emptyformvalid=false
           }
           emptydropdownarray.push(index)
         }
           })
           handleisFormValid(formvalid)
           handleisEmptyFormvalid(emptyformvalid)
           seterrorindex(indexarray)
           setemptyerrorindex(emptydropdownarray)
           if(formvalid&&emptyformvalid){
          updateVisit(dfnmapping).then((res)=>{
            if(res.data.status === "SUCCESS"){
               console.log("in dfn mappings etag",res.data.etag);
               let updatecloseobj=props.apiresponse
               updatecloseobj["status"] = "Closed"
               updateAlsStudyDetails(updatecloseobj).then(response=>{
                     if(res.data.status === "SUCCESS"){
                    updatecloseobj['_etag'] = res.data.etag[0]['_etag'];
                    console.log("in dfn mappings als etag",updatecloseobj,res.data.etag);
                           appDispatch({
                      type: 'TOASTMESSAGEALS',
                      payload: { status: false, message: '', class: '', type: '' }
                      })
                       props.setflagvalue(0)
                     }             
               })
            }
        })
          }
  
       
    }

    const handleChange = (e,data) =>{
     let dfn=[...dfnmapping]
     let dfnmappingarray=dfnmapping.find((element,index)=>index===data.index)
     dfnmappingarray.label=data.value
     dfn[data.index]=dfnmappingarray
     setdfnmapping(dfn)
     let formvalid=true
     let emptyformvalid=true
     let indexarray=[]
     let emptydropdownarray=[]
     dfn.map((el,index)=>{
         if(el.label.replace(/ +/g,"").includes(",,")){
           if(formvalid===true){
            formvalid=false
           }
            indexarray.push(index)
         }
         if(el.label.trim().length===0){
           if(emptyformvalid===true){
           emptyformvalid=false
           }
           emptydropdownarray.push(index)
         }
     })
     handleisFormValid(formvalid)
     handleisEmptyFormvalid(emptyformvalid)
     seterrorindex(indexarray)
     setemptyerrorindex(emptydropdownarray)
    }

    const handleAddition = (e, { value }) =>{
    handleDropDownOptions([{ text: value, value : value,key: value }, ...options])
    }
    return(
  <React.Fragment>
     <Container background = '#0460A9' border = '#0460A9' >
     <Grid.Row>
     <HeadingFileName>{props.apiresponse.als_study_code}</HeadingFileName>
       </Grid.Row>
       <Grid.Row>
       <Grid.Column  textAlign="center">
         <ErrorIcon  name='info circle' size='big' style={{paddingBottom: "3%",marginTop: '10px',fontSize: '40px'}}/>
           </Grid.Column>
       </Grid.Row>
   
          <Grid.Row style={{paddingTop:'2%'}}>
             <Grid.Column  textAlign="center">
             <span style = {{color: '#ffffff'}}>{messages.dfnmappinginfo}</span>
             </Grid.Column>
          
           </Grid.Row>
           <Grid.Row style={{paddingBottom: "3%", marginTop: '20px'}}>
            <span style = {{color: '#ffffff'}}><Icon name = 'info circle' size = 'small'/>{messages.dfnmappingText}</span>
           </Grid.Row>
      
     </Container>
     <Containerstudydetails>
      <Grid style={{width:'-webkit-fill-available'}}>
         
            <Grid.Row>
            <Table>
             <Table.Header  style={{borderBottom:'none'}}>
                  <Table.Row >
                  <Table.Cell  textAlign="left" >
                     <MyStudy>Dictionary Update</MyStudy>
                    </Table.Cell>
                  </Table.Row>
                  <Table.Row>
                    <Table.Cell  textAlign="left"  style={{width:'50%'}}>
                    <StudyDetailsHeading> DraftFormName</StudyDetailsHeading>
                    </Table.Cell>
                     <Table.Cell  textAlign="left"  style={{width:'50%'}}>
                     <StudyDetailsHeading> Label 1, Label 2 *</StudyDetailsHeading>
                     <StyledText>{messages.dfnmappinglebelinfo}</StyledText>
                    </Table.Cell>
                   
               
                  </Table.Row>
                 
              </Table.Header>
              <Table.Body>
              
              {
                  dfnmapping.map((dfn,index)=>{
                      return (
                        <Table.Row>
                        <Table.Cell  textAlign="left" style={{width:'50%'}}>
                        {dfn.DraftFormName}
                        </Table.Cell>
                    
                        <Table.Cell style={{width:'50%'}}>
                        
                          <MultiSelectDropDown
                           placeholder='Choose label'
                           name="label"
                            fluid
                         
                             search
                             selection
                             allowAdditions
                             additionLabel=' '
                               options={options}
                             value={dfn.label}
                             index={index}
                             onAddItem={handleAddition}
                             onChange={handleChange}
                            // value={dfn.labelarray && dfn.labelarray.length >0 ?dfn.labelarray:[]}
                        />
                        {
                          errorindexarray.includes(index) &&   <ErrorMsg>{messages.dfnerrormessage}</ErrorMsg>
                        }
                        {
                         emptyerrorindex.includes(index) && <ErrorMsg>Input field should not be empty</ErrorMsg>
                        }
                       
                        </Table.Cell>
                         
                        </Table.Row>
                         
                      )
                  })
              }
           
              </Table.Body>       
            </Table>
            </Grid.Row>
            <Grid.Row>
             <Grid.Column  textAlign="center">
                                <StudyDetailsButton type="submit" small={true} onClick={(e)=>formSubmit(e)} disabled={!isFormValid||!isEmptyFormvalid} style={{width:'auto'}}>Save & Proceed </StudyDetailsButton>
                                
             </Grid.Column>
            </Grid.Row>
      </Grid>                
      
     </Containerstudydetails>
     </React.Fragment>
    )
}