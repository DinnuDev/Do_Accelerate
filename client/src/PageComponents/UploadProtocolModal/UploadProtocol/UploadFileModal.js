import React from 'react';
import PreviewFile from './FileReader';
import UpdateProtocol from './UpdateProtocolFile'
import styled from 'styled-components';
import { Modal, Button, Icon, Grid } from 'semantic-ui-react';

//Styling for Upload Study Protocol
const UploadStudyModal  = styled(Modal)`
    &&&&{
        border: 1px solid ;
        width: 60%;
        height: 70%;
        background: white;
    }
`;

const ModalHeading = styled.h3`
    font-weight: 900;
    //padding: 20px 0 10px 20px;
`;

const CloseButton = styled(Icon)`
   &&&&{
       position: relative;
       //top: 20px;
       cursor: pointer;
   }
`;

const RowOne = styled.div`
display: flex;
justify-content: space-between;
margin: 3%;
`;

/*
Function name: UPLOADFILEMODAL
Author: SURBHI N
Last Updated: 14.08.2020
Description: MODAL FOR UPLOADING PROTOCOL
Parameters: PROPS
*/
export default function UploadFileModal(props) {
    return(
        <div>
            {/* Upload File Modal*/}
            <UploadStudyModal dimmer open={props.open} closeOnDimmerClick>
                <UploadStudyModal.Content >
                <UploadStudyModal.Description>
                    <Grid.Row>
                        <UploadStudyModal.Header>
                            <RowOne>
                            {
                                props.isEdit === true ?  <ModalHeading>Update Study </ModalHeading> :  <ModalHeading>Create New Study </ModalHeading>
                            }
                               
                                <CloseButton style={{fontSize:'1.2rem'}} name='close' size='large' onClick={props.onClose}/>
                            </RowOne>
                        </UploadStudyModal.Header>
                    </Grid.Row>
                    <Grid.Row>
                    {
                        props.isEdit?<UpdateProtocol  isEdit={props.isEdit} onClose={props.onClose}/>:
                        <PreviewFile  isEdit={props.isEdit} onClose={props.onClose}/>
                    }
                        
                        
                        
                    </Grid.Row>
                </UploadStudyModal.Description>
                </UploadStudyModal.Content>
                </UploadStudyModal>
        </div>
    )
}
