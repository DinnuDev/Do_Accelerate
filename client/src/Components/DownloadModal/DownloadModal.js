import React from 'react'
import { Modal, Table, Icon } from 'semantic-ui-react'
import Messages from '../../Utils/messages.json'
import styled from 'styled-components'
import _ from 'lodash';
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
    height: 400px;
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
const DownloadModal = props => {
  const { status, state, data, flag,validationMessage } = props.downloadData;
  let alsMessage = '';
  let alsDownloadMsg = '';
  if(props.modalType === 'als') {
     alsMessage = Messages.alsSuccess;
     alsDownloadMsg = Messages.alsDownload;
  } else if(props.modalType === 'task') {
     alsMessage = Messages.taskSuccess;
     alsDownloadMsg = Messages.taskDownLoad;
  }
  let errorArray = []
  let modalString = ''
  let errorMessage = ''
  if (!_.isEmpty(data) && flag === 2) {
    if(props.modalType === 'als') {
      errorArray = [
        ...data.CheckActions,
        ...data.CheckSteps,
        ...data.MasterDashboardMatrix,
        ...data.Checks,
        ...data.DerivationSteps,
        ...data.Derivations,
        ...data.Fields,
        ...data.Folders,
        ...data.Forms
      ]
    } else if (props.modalType === 'task') {
      errorArray = [
        ...data.Checks,
        ...data.Fields,
        ...data.Folders,
        ...data.Forms
      ]
    } else if (props.modalType === 'cart') {
      errorArray = [
        ...data.CheckActions,
        ...data.CheckSteps,
        ...data.MasterDashboardMatrix,
        ...data.Checks,
        ...data.DerivationSteps,
        ...data.Derivations,
        ...data.Fields,
        ...data.Folders,
        ...data.Forms
      ]
    }
    
  }
  if (flag === 2) {
    errorMessage = (
      <>
        <Icon name='warning sign' color='red' />
        <b>{validationMessage}</b>
      </>
    )
    modalString = (
      <ErrorTable basic='very'>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell style={{ color: '#0460a9',paddingLeft:'25px' }}>
              Error Source
            </Table.HeaderCell>
            <Table.HeaderCell style={{ color: '#0460a9',paddingLeft:'0px' }}>
              Error Message
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {errorArray.length > 0
            ? errorArray.map((res, key) => (
                <Table.Row>
                  <Table.Cell style={{ color: '#0460a9',paddingLeft:'25px', wordBreak: "break-all" }}>
                    {res.key}
                  </Table.Cell>
                  <Table.Cell style={{paddingLeft:'0px', wordBreak: "break-all"}}>{res.message}</Table.Cell>
                </Table.Row>
              ))
            : ''}
        </Table.Body>
      </ErrorTable>
    )
  } else if (flag === 3) {
    let fileName = data.filename.split('/')
    modalString = (
      <SuccessDiv>
        <p>
          <Icon name='download' size='huge' color='blue' />
        </p>
        <p>
        <h5>{alsMessage}</h5>
        </p>
        <p>{alsDownloadMsg}</p>
        <p>
          <a href={data.url}> {fileName[3]}</a>
        </p>
      </SuccessDiv>
    )
    errorMessage = ''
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
    errorMessage = 'Server Error '
  }else if(flag===6){
   modalString=(
   <SuccessDiv>
        {/* <p>
         <Icon name='warning sign' color='red' />
        </p> */}
        <div style = {{marginBottom: "30px"}}>
          <h5>{validationMessage}</h5>
        </div>
      </SuccessDiv>
   

   )
  }
  return (
    <StyledModal size='small' open={status}>
      <Modal.Content style={{ padding: '1.5rem 1.5rem' }}>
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

export default DownloadModal
