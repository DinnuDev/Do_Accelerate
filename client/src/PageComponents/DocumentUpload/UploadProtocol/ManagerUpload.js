import React from 'react'
import PreviewFile from './ManagerFileReader'
import styled from 'styled-components'
import { Modal, Button, Icon, Grid } from 'semantic-ui-react'

//Styling for Upload Study Protocol
const UploadStudyModal = styled(Modal)`
  &&&& {
    border: 1px solid;
    width: 60%;
    height: 70%;
    background: white;
  }
`

const ModalHeading = styled.h3`
  font-weight: 900;
  //padding: 20px 0 10px 20px;
`

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    //top: 20px;
    cursor: pointer;
  }
`

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 3%;
`
const UploadDiv  = styled.div`
    &&&&{
        width: 100%;
        height: 70%;
    }
`;
/*
Function name: UPLOADFILEMODAL
Author: SURBHI N
Last Updated: 14.08.2020
Description: MODAL FOR UPLOADING PROTOCOL
Parameters: PROPS
*/
export default function ManagerUpload (props) {
  return (
    <UploadDiv>
      <Grid.Row>
          <PreviewFile isEdit={props.isEdit} onClose={props.onClose} module = {props.module} />
      </Grid.Row>
    </UploadDiv>
  )
}
