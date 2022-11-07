import React, { useState } from 'react';
//import Task from '../PageComponents/LandingPage/TasksListings';
import Study from '../PageComponents/LandingPage/StudiesListingCard';
import PageStatistics from '../PageComponents/LandingPage/PageStatistics';
import { Grid, Button} from 'semantic-ui-react';
import styled from 'styled-components';
import UploadFileModal from '../PageComponents/UploadProtocolModal/UploadProtocol/UploadFileModal';
import GridTask from '../PageComponents/LandingPage/GridTaskCard';
import { NoPaddedSegment } from '../Components/Segments/Segments';

export const UpdateButton = styled(Button)`
  &&&&{
    background: #0460a9;
    color: white;
    border-radius: 0;
    //margin-left: 180px;
  }
`;
export const TopMarginGrid = styled(Grid)`
  &&&&{
    margin-top: 45px;
  }
`;
const LandingPageWrapper = styled.div`
  padding: 2%
`;

/*
Function name: LADNDINGPAGE
Author: SURBHI N
Last Updated: 24.04.2020
Description: LANDING PAGE COMPONENT WITH STUDY AND TASK CARDS
Parameters: -
*/
export default function LandingPage() {

  const [openModal, toggleModal] = useState(false);
  //const [closeModal, close] = useState(!openModal);

  const closeModal = () => {
    toggleModal(false);
  }

  return (
    <React.Fragment>
      
      <LandingPageWrapper>
        <PageStatistics />
        <TopMarginGrid>
          <Grid.Column width={5}>
            <NoPaddedSegment basic>
              <h3>Studies
                <UpdateButton floated="right" onClick={() => toggleModal(true)} size='mini'>New Study</UpdateButton>
              </h3>
            </NoPaddedSegment>
            <Study />
          </Grid.Column>
          <Grid.Column width={11}>
            <NoPaddedSegment basic>
              <h3>Tasks</h3>
            </NoPaddedSegment>
            {/* <Task /> */}
            <GridTask />
          </Grid.Column>
          <UploadFileModal open={openModal} onClose={closeModal} closeOnDimmerClick />
        </TopMarginGrid>
      </LandingPageWrapper>


    </React.Fragment>
  )
}
