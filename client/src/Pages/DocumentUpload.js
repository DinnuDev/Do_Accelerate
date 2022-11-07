import React, { useState } from 'react'
//import Task from '../PageComponents/LandingPage/TasksListings';
import Study from '../PageComponents/LandingPage/StudiesListingCard'
import { Grid, Button } from 'semantic-ui-react'
import styled from 'styled-components'
import ModuleList from '../PageComponents/DocumentUpload/ModuleList'
const LandingPageWrapper = styled.div`
  padding-left: 50px;
  padding-top: 26px;
  padding-right: 50px;
`

export default function DocumentUpload () {
  return (
    <React.Fragment>
      <LandingPageWrapper>
        <ModuleList />
      </LandingPageWrapper>
    </React.Fragment>
  )
}
