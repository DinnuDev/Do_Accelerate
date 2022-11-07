import React, {useState,useEffect,useContext} from 'react';
import styled from 'styled-components';
import { Modal, Button, Icon, Grid, Segment } from 'semantic-ui-react';
import { AppContext } from '../../Store/AppContext';

const VersionUpdatePopup  = styled(Modal)`
    &&&&{
        border: 1px solid ;
        width: 60%;
        height: auto;
        background: white;
       
    }
`;
const RowOne = styled.div`
display: flex;
justify-content: space-between;
margin: 3%;
`;
const CloseButton = styled(Icon)`
   &&&&{
       position: relative;
       //top: 20px;
       cursor: pointer;
   }
`;
const ModalHeading = styled.h3`
    font-weight: 900;
    //padding: 20px 0 10px 20px;
`;


export default function VersionUpdateModal(props) {

const [updateData,setUpdateData] = useState([]);
const { appState, appDispatch } = useContext(AppContext);
const [crfsindex,setcrfsindex] = useState([])
const [checkindex,setcheckindex] = useState([])
const [studytableindex,setstudytableindex] = useState([])
const reset = () => {
    setcrfsindex([])
    setcheckindex([])
    setstudytableindex([])
}

useEffect(() => {
    
if(appState && appState.versionUpdates) {
  console.log("app state",appState.versionUpdates);
  setUpdateData(appState.versionUpdates);
  console.log('updated date',updateData);
  appDispatch({type:'triggerVUModal',payload:false}); 
}
},[appState.versionUpdates])
 
const showCRFtable = (index,data) => {
    // let matchindex = varindex.map((x) => {
    //    if(checkindex.indexOf(x) !== -1){
    //        return x
    //    }
    // })
    // console.log("mi",matchindex)
    // setcheckindex(matchindex)
    let crfindex = checkindex.filter(function(indexs){
        return index != indexs
    })
    setcheckindex(crfindex)
    if(!crfsindex.includes(index)){
        let num = [index,...crfsindex]
        setcrfsindex(num)
    }  
    
    console.log("varnum",crfsindex)
    let crfTable =  document.getElementById('versionTableCRF'+index);
    let checksTable = document.getElementById('versionTableChecks'+index);
    let TableDisplay = crfTable.style.display;
    if(TableDisplay === 'none' && data.CRF.length > 0) {
         crfTable.style.display = 'block';
         checksTable.style.display = 'none';
    }
    let messageDiv = document.getElementById('messageDiv'+index);
    messageDiv.style.display = 'none';
}
const showChecksTable = (index,data) => {
    // let matchindex = checkindex.map((x) => {
    //    if(varindex.indexOf(x) !== -1){
    //        return x
    //    } 
    // })
    // setvarindex(matchindex)
    let checkindexs = crfsindex.filter(function(numm){
        return index !== numm
        
    })
    console.log("che",checkindex)
    setcrfsindex(checkindexs)
    let studytable = studytableindex.filter(function(indexs){
        return index != indexs
    })
    setstudytableindex(studytable)
    if(!checkindex.includes(index)){
        let num = [index,...checkindex]
        setcheckindex(num)
    }
    let crfTable =  document.getElementById('versionTableCRF'+index);
    let checksTable = document.getElementById('versionTableChecks'+index);
    let TableDisplay = checksTable.style.display;
    if(TableDisplay === 'none' && data.Checks.length > 0) {
         checksTable.style.display = 'block';
         crfTable.style.display = 'none';
    }
    let messageDiv = document.getElementById('messageDiv'+index);
    messageDiv.style.display = 'none';
}
const showTable = (index,data) => {
    let crfTable =  document.getElementById('versionTableCRF'+index);
    let checksTable = document.getElementById('versionTableChecks'+index);
    let TableDisplay = crfTable.style.display;
    if(TableDisplay === 'block' || checksTable.style.display === "block") {
         crfTable.style.display = 'none';
         checksTable.style.display = 'none';
    } else {
        if(data.CRF.length > 0) {
            if(!studytableindex.includes(index)){
            let num = [index,...studytableindex]
            setstudytableindex(num)
        }
         let checkindexs = crfsindex.filter(function(numm){
        return index !== numm
        
    })
    console.log("che",checkindex)
    setcrfsindex(checkindexs)
    let crfindex = checkindex.filter(function(indexs){
        return index != indexs
    })
    setcheckindex(crfindex)
    
             crfTable.style.display = 'block';
             checksTable.style.display = 'none';
        } else {
            crfTable.style.display = 'none';
             checksTable.style.display = 'none';
        }
       
    }
    let messageDiv = document.getElementById('messageDiv'+index);
    let msgDivDisplay = messageDiv.style.display;
    if(msgDivDisplay === 'block' && (data.CRF.length > 0 || data.Checks.length > 0)) {
        messageDiv.style.display = 'none';
    } else {
        let checkindexs = crfsindex.filter(function(numm){
        return index !== numm
        
    })
    console.log("che",checkindex)
    setcrfsindex(checkindexs)
    let crfindex = checkindex.filter(function(indexs){
        return index != indexs
    })
    setcheckindex(crfindex)
    let studytable = studytableindex.filter(function(indexs){
        return index != indexs
    })
    setstudytableindex(studytable)
        messageDiv.style.display = 'block';
    }
}
const getFormattedDateValue = (value) => {
    let givenDate = new Date(value).toDateString();
    let date = givenDate.split(" ")[2];
    let month = givenDate.split(" ")[1];
    let year = givenDate.split(" ")[3].substring(2,4);

    return date+" "+month+"'"+year;
}
    return(
        <div>
            <VersionUpdatePopup open={props.openVU}>
               <Grid.Row>
                        <VersionUpdatePopup.Header>
                            <RowOne>
                            <ModalHeading>Version Updates({updateData.length})</ModalHeading> 
                            <CloseButton style={{fontSize:'1.2rem'}} name='close' size='large' onClick={() => {
                                reset();
                                props.onCloseVU()
                            }}/>
                            </RowOne>
                        </VersionUpdatePopup.Header>
                    </Grid.Row>
                    {updateData.length === 0 ?
                    <Grid.Row   style = {{border:'1px solid #9D9D9C',margin:'20px',padding:'10px'}}>
                    <Grid.Column width = {16} style={{marginLeft:'40%'}}>
                          No Updates to Display
                    </Grid.Column>
                    </Grid.Row>
                         :""}
                    <div style={{height:'450px',overflowY:'auto'}}>
                    {updateData.length > 0 && updateData.map((data,index) => (
                    <Segment style={{margin:'13px', borderRadius:'0'}}>
                    <Grid>
                    <Grid.Row style={{backgroundColor: (data.ishighLight ? '#BEDCFA':'')}}>
                    <Grid.Column width={3} style={{fontSize:'1rem',color:'#0460A9',fontWeight:'Semibold',cursor:'pointer'}} onClick={() => showTable(index,data)}>
                    {data.source_study}
                    </Grid.Column>
                    <Grid.Column width = {5} style={{wordBreak:'break-all'}}>
                    {data.latest_DraftName}
                    </Grid.Column>
                    <Grid.Column width = {5} style={{minWidth:'0px',display:'inline-flex'}}>
                    { data.CRF.length > 0 ? 
                    <div style={ crfsindex.includes(index) || studytableindex.includes(index)  ? {marginBottom:'1px',borderBottom:'3px solid #0460A9',fontSize:'1.2rem',cursor:'pointer'}:{fontSize:'1.2rem',cursor:'pointer'}} onClick={() => showCRFtable(index,data)}>
                    {data.CRF.length} CRFs</div> : <div style={{marginLeft:'28%'}}></div> }
                    {data.Checks.length > 0 ?
                    <div style={ checkindex.includes(index) ? {marginLeft:'25%',fontSize:'1.2rem',borderBottom:'3px solid #0460A9',cursor:'pointer'}:{marginLeft:'25%',fontSize:'1.2rem',cursor:'pointer'}} onClick={() => showChecksTable(index,data)}>
                    {data.Checks.length} Checks</div> : <div style={{marginLeft:'25%'}} ></div>}
                    </Grid.Column>
                    <Grid.Column width = {2} floated="right" style={{marginLeft:'5%'}}>
                    {getFormattedDateValue(data.ts)}
                    </Grid.Column>
                    <Grid.Column width={16} id = {'messageDiv'+index} style={{display:'block',marginTop:'10px'}}>{data.message}</Grid.Column>
                    <Grid.Column width = {16} id={"versionTableCRF"+index} style={{display:'none',marginTop:'10px'}}>
                    <table class="ui single line table">
                        <tbody>
                        {data.CRF.map((CRFInfo,pos) => 
                            <tr style={{backgroundColor:'gainsboro'}}>
                            <td style={{wordBreak:'break-word',whiteSpace:'break-spaces',maxWidth:'250px'}}>{CRFInfo.DraftFormName}</td>
                            <td style={{wordBreak:'break-word',whiteSpace:'break-spaces',maxWidth:'150px'}}>{CRFInfo.DraftName}</td>
                            <td style={{wordBreak:'break-word',whiteSpace:'break-spaces',maxWidth:'150px'}}>{CRFInfo.cart_label_name}</td>
                            </tr>
                        )}
                        </tbody>
                        </table>
                    </Grid.Column>
                     <Grid.Column width = {16} id={"versionTableChecks"+index} style={{display:'none',marginTop:'10px'}}>
                    <table class="ui single line table">
                        <tbody>
                        {data.Checks.map((CheckInfo,pos) => 
                            <tr style={{backgroundColor:'gainsboro'}}>
                            <td style={{wordBreak:'break-word',whiteSpace:'break-spaces',maxWidth:'250px'}}>{CheckInfo.CheckName ?CheckInfo.CheckName : CheckInfo.DerivationName}</td>
                            <td style={{wordBreak:'break-word',whiteSpace:'break-spaces',maxWidth:'150px'}}>{CheckInfo.cart_label_name}</td>
                            </tr>
                        )}
                        </tbody>
                        </table>
                    </Grid.Column>
                    </Grid.Row>
                    </Grid>
                    </Segment>

                  ))}
                    </div>
                </VersionUpdatePopup>
        </div>
    )
}