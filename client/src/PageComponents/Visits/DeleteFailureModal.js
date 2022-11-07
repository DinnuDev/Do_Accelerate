import React,{useContext} from 'react'
import { Modal, Table, Icon,Grid } from 'semantic-ui-react'
import Messages from '../../Utils/messages.json'
import styled from 'styled-components'
import _ from 'lodash'
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext';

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
const DeleteFailureModal = props => {
   const { dashBoardState,dashBoardDispatch } = useContext(StudyDashbaordContext);
  return (
    <StyledModal size='small' open={props.status}>
      <Modal.Content style={{ padding: '1.5rem 1.5rem' }}>
        <FlexDiv>
          <div></div>
        <div
            style={{ fontSize: '16px', cursor: 'pointer' }}
            onClick={()=>dashBoardDispatch({type:"SHOWVISITMODAL",payload:{status:false,message:[]}})}
          >
            X
          </div>
        </FlexDiv>
        <div style={{display: "grid", justifyContent: "center", marginTop: "6%"}}>
       <Grid.Row style={{width: "100%", margin: "5% 0", display: "flex", justifyContent: "center"}}>
                <Icon
                    size="large"
                    circular
                    inverted
                    color="red"
                    name="warning"
                ></Icon>
       </Grid.Row>
       {
           props.message.map((m,id)=>(
               <>
                <Grid.Row style={{width: "100%", margin: "5.5% 0", display: "flex", justifyContent: "center",fontSize: "16px",paddingLeft:'5%'}}>
            {m}
       </Grid.Row>
               </>
               
           ))
       }
      
    </div>
      </Modal.Content>
    </StyledModal>
  )
}

export default DeleteFailureModal
