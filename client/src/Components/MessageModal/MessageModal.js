import React from 'react'
import {Modal} from "semantic-ui-react";
import Messages from "../../Utils/messages.json";

const MessageModal = (props) => {
  return (
      <Modal
        size="small"
        open={props.open}
      >
        <Modal.Content>
        <p>{Messages.multipleGroupErrorMessage}</p>
        </Modal.Content>
        {/* <Modal.Actions>
          <Button positive onClick= {props.messageClose} color = "blue">
            Okay
          </Button>
        </Modal.Actions> */}
      </Modal>
    
  )
}

export default MessageModal;