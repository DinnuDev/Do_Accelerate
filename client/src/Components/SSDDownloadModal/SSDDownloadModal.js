import React, {useContext,useState} from 'react'
import { Modal, Table, Icon, Button } from 'semantic-ui-react'
import Messages from '../../Utils/messages.json'
import styled from 'styled-components'
import _ from 'lodash';
import envVariable from '../../appSettings.json'
import Environment from '../../config'
import { getSASToken } from '../../Services/UploadProtocolServices'
import { AppContext } from '../../Store/AppContext';

const ErrorTable = styled(Table)`
  margin-left: 20px;

  thead > tr > th {
    color: #0460a9;
  }
  thead {
    border-bottom: 2px solid #0460a9 !important;
  }

  tbody {
    display: block;
    overflow: auto;
    height: 250px;
  }
  thead,
  tbody tr {
    display: table;
    width: 100%;
    table-layout: fixed;
  }
`
const ErrorWarningTable = styled(Table)`
     margin-left: 20px;

  thead > tr > th {
    color: #0460a9;
  }
  thead {
    border-bottom: 2px solid #0460a9 !important;
  }

  tbody {
    display: block;
    height:250px;
    overflow: auto;
  }
  thead,
  tbody tr {
    display: table;
    width: 100%;
    table-layout: fixed;
  }
`
const StyledModal = styled(Modal)`
  &&&& {
    width: 500px;
  }
`
const FlexDiv = styled.div`
  &&&& {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
  }
`
const SuccessDiv = styled.div`
  &&&& {
    text-align: center;
  }
`
const StyledButton = styled(Button)`
   &&&{
       border-radius: 0px;
   } 
    width: -webkit-fill-available;
`
const SSDDownloadModal = props => {
  const { status, state, errordata,warningdata,Data, flag,validationMessage } = props.downloadData;
  const { appState, appDispatch } = useContext(AppContext)
  const env = envVariable[Environment.Env]
  
   const CopytoClipboard = (e) => {
 const range = document.createRange()
    const selection = window.getSelection()
    range.selectNode(document.getElementById("table"))
    selection.empty()
    selection.addRange(range)

    if (document.execCommand('copy')){
      selection.empty()
    } else {
      console.log('Copy failed');
    }
    
  }
  let downloadlink = '';
  let failedmessage = '';
  let sucessmessage = '';
  let sucesswarning = '';
  if(props.modalType === 'ssd'){
    downloadlink = Messages.ssddownloadlink;
    failedmessage = Messages.ssdfailedmessage;
    sucessmessage = Messages.ssdsucessmessage;
    sucesswarning = Messages.ssdsucesswarning;
  } else if(props.modalType === 'ecs'){
    downloadlink = Messages.ecsdownloadlink;
    failedmessage = Messages.ecsfailedmessage;
    sucessmessage = Messages.ecssucessmessage;
    sucesswarning = Messages.ecssucesswarning;
  } else if(props.modalType === 'eccg'){
    downloadlink = Messages.eccgdownloadlink;
    sucessmessage = Messages.eccgsucess;
    failedmessage = Messages.eccgfailed
  } else if(props.modalType === 'alsspec'){
    failedmessage = Messages.alsspecfailed
    downloadlink = Messages.alsspecdownloadlink;
    sucessmessage = Messages.alsspecsucess;
  } else if(props.modalType === 'dqpm'){
    downloadlink = Messages.dqpmdownloadlink;
    sucessmessage = Messages.dqpmsucess;
    failedmessage = Messages.dqpmfailed
  }
  let errorArray = []
  let warningArray = []
  let modalString = ''
  let errorMessage = ''

  if (!_.isEmpty(errordata) && flag === 2){
    if(props.modalType === 'ssd'){
      errorArray = [
        ...errordata.Form_Attributes,
        ...errordata.Clinical_Coding,
        ...errordata.Collation_List,
        ...errordata.Dictionary,
        ...errordata.New_Form_and_Field_Attributes
      ]
    } else if(props.modalType === 'ecs'){
      errorArray = [
        ...errordata.Edit_checks,
        ...errordata.PD_Specs,
        ...errordata.eSAE_tab
      ]
    }
  }
  if (!_.isEmpty(warningdata) && flag === 4 || flag === 2){
    if(props.modalType === 'ssd'){
      warningArray = [
        ...warningdata.Form_Attributes,
        ...warningdata.Clinical_Coding,
        ...warningdata.Collation_List,
        ...warningdata.Dictionary,
        ...warningdata.New_Form_and_Field_Attributes
      ]
    } else if(props.modalType === 'ecs'){
      warningArray = [
        ...warningdata.Edit_checks,
        ...warningdata.PD_Specs,
        ...warningdata.eSAE_tab
      ]
    }
  }
  if (flag === 2) {
    errorMessage = (
      <>
        <Icon name='warning sign' color='red' />
  <b>{failedmessage}</b>
      </>
    )
    modalString = (
        <div>
        <StyledButton onClick={CopytoClipboard}>Copy to Clipboard</StyledButton>
        <div id="table">
      <ErrorWarningTable basic='very'>
        <Table.Header>
        <b style={{color:"red"}}>Errors</b>
          <Table.Row>
            <Table.HeaderCell style={{ color: 'red',paddingLeft:'25px' }}>
              Error Source
            </Table.HeaderCell>
            <Table.HeaderCell style={{ color: 'red',paddingLeft:'0px' }}>
              Error Message
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {errorArray.length > 0
            ? errorArray.map((res, key) => (
                <Table.Row>
                  <Table.Cell style={{ color: '#0460a9',paddingLeft:'13px', wordBreak: "break-all" }}>
                    {res.key}
                  </Table.Cell>
                  <Table.Cell style={{paddingRight:'7px', wordBreak: "break-all"}}>{res.message}</Table.Cell>
                </Table.Row>
              ))
            : ''}
        </Table.Body>
      </ErrorWarningTable>
      {!_.isEmpty(warningArray)?
      <ErrorWarningTable basic='very'>
        <Table.Header>
        <b style={{color:"#F5A623"}}>Warnings</b>
          <Table.Row>
            <Table.HeaderCell style={{ color: '#F5A623',paddingLeft:'25px' }}>
              Error Source
            </Table.HeaderCell>
            <Table.HeaderCell style={{ color: '#F5A623',paddingLeft:'0px' }}>
              Error Message
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {warningArray.length > 0
            ? warningArray.map((res, key) => (
                <Table.Row>
                  <Table.Cell style={{ color: '#0460a9',paddingLeft:'13px', wordBreak: "break-all" }}>
                    {res.key}
                  </Table.Cell>
                  <Table.Cell style={{paddingRight:'7px', wordBreak: "break-all"}}>{res.message}</Table.Cell>
                </Table.Row>
              ))
            : ''}
        </Table.Body>
      </ErrorWarningTable>:''}
      </div>
      </div>
    )
  } else if (flag === 3) {
    modalString = (
      <SuccessDiv>
        {/*<p>
          <Icon name='download' size='huge' color='blue' />
  </p>*/}
        {/*<p>
        <h5>sucess</h5>
  </p>*/}
  <div></div>
        {/*<p>{downloadlink}</p>
        <p>
          <a > filename</a>
  </p>*/}
      </SuccessDiv>
    )
    errorMessage = <b>{failedmessage}</b>
  } else if (flag === 1) {
    modalString = (
      <SuccessDiv>
        <p>
          <Icon loading name='spinner' size='large' color='blue' />
        </p>
        <p>
          <h5>Validating</h5>
        </p>
      </SuccessDiv>
    )
    errorMessage = ''
  } else if (flag === 5) {
    modalString = <p>Server Error</p>
    errorMessage = 'Server Error'
  } else if (flag === 4){
    //let fileName = Data.filename.split('/')
    let fileName = Data.split('/')
      modalString = (
          <SuccessDiv>
          <p>
          <Icon name='download' size='huge' color='blue' />
        </p>
        <p>{downloadlink}</p>
        <p>
  <a  style={{wordBreak:'break-all',cursor:'pointer',}} onClick={(e) => {
    getSASToken().then(re => {
      
                   window.location.href= env.BLOB_URI +
                       env.BLOB_CONTAINER_ALS_DOWNLOAD +
                      Data +
                      '?' +
                      re.data.QA   
                    }).catch(errorData =>{
appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: Messages.serverError, type : "error",  time: new Date()}})
                    })
  }
    
                  
                  }  >{fileName[3]}</a>
        </p>
       {/* <p>
  <a  href={Data.url} style={{wordBreak:'break-all'}}>{fileName[3]}</a>
  </p>*/}
       {!_.isEmpty(warningArray) ? 
          <StyledButton onClick={CopytoClipboard}>Copy to Clipboard</StyledButton>
         : ''} 
        {!_.isEmpty(warningArray) ?<div id="table"> <ErrorTable basic='very'>
        <Table.Header>
        <b style={{color:"#F5A623"}}>Warnings</b>
          <Table.Row>
            <Table.HeaderCell style={{ color: '#F5A623',paddingLeft:'25px' }}>
              Error Source
            </Table.HeaderCell>
            <Table.HeaderCell style={{ color: '#F5A623',paddingLeft:'0px' }}>
              Error Message
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {warningArray.length > 0
            ? warningArray.map((res, key) => (
                <Table.Row>
                  <Table.Cell style={{ color: '#0460a9',paddingLeft:'13px', wordBreak: "break-all" }}>
                    {res.key}
                  </Table.Cell>
                  <Table.Cell style={{paddingRight:'7px', wordBreak: "break-all"}}>{res.message}</Table.Cell>
                </Table.Row>
              ))
            : ''}
        </Table.Body>
  </ErrorTable></div> : ''}
          </SuccessDiv>
      )
      errorMessage = !_.isEmpty(warningArray) ?<b>{sucesswarning}</b>:<b>{sucessmessage}</b>
  } else if(flag === 6){
    let fileName = Data.split('/')
      modalString = (
          <SuccessDiv>
          <p>
          <Icon name='download' size='huge' color='blue' />
        </p>
        <p>{downloadlink}</p>
        <p>
  <a  style={{wordBreak:'break-all',cursor:'pointer',}} onClick={(e) => {
    getSASToken().then(re => {
      
                   window.location.href= env.BLOB_URI +
                      Data +
                      '?' +
                      re.data.QA   
                    }).catch(errorData =>{
appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: Messages.serverError, type : "error",  time: new Date()}})
                    })
  }
    
                  
                  }  >{fileName[3]}</a>
        </p>
        </SuccessDiv>
      )
      errorMessage = sucessmessage
        
  }
  return (
    <StyledModal size='small' open={status}>
      <Modal.Content style={{ padding: '1.9rem 1.9rem' }}>
        <FlexDiv>
          <div>{errorMessage}</div>
          <div
            style={{ fontSize: '16px', cursor: 'pointer' }}
            onClick={props.downloadmModalClose}
          >
            X
          </div>
        </FlexDiv>
        {modalString}
      </Modal.Content>
    </StyledModal>
  )
}

export default SSDDownloadModal
