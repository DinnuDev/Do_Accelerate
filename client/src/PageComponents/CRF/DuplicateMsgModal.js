import React from "react";
import {
  Button,
  Header,
  Icon,
  Modal,
  Grid,
  Form,
  Dropdown,
  TextArea,
  Card,
} from "semantic-ui-react";
import { SubHeadings } from "../../Components/Typography/Typography";
import styled from "styled-components";
import messages from '../../Utils/messages.json';

const TextIcon = styled.h4`
  color: #9d9d9d;
`;

const StyledInput = styled.span`
  color: black;
`;

const StyledButton = styled(Button)`
  color: white;
`;

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    cursor: pointer;
    padding-top: 10px;
    padding-right: 450px;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;

const ModalHeading = styled.h4`
  font-weight: 900;
  padding-bottom: 30px;
  padding-left: 15px;
  padding-top: 10px;
  text-align: left;
`;

const StyledForm = styled(Form)`
text-align:left;
padding: 0px 15px 0px 15px;
`;

const StyledGrid = styled(Grid)`
justify-content:center;
`;

  
export default function DuplicateMsgModal(props) {
 return(
     <div>
         <Modal size="small"  open={true} closeOnDimmerClick>
      <Modal.Actions>
        <Header>
          <RowOne>
            <ModalHeading>{messages.validateFormOIDmsg}</ModalHeading>
            <CloseButton
              name="close"
              size="small"
              circular
         onClick={props.closeDuplicateMsgModal}
            />
          </RowOne>
        </Header>
      
      </Modal.Actions>
    </Modal>
     </div>
 )
}

