import React, { useContext } from 'react'
import { Grid, Card, CardContent, Icon } from 'semantic-ui-react'
import styled from 'styled-components'
import { SRHeadingOne } from '../../Components/Headings/headings'
import { Heading5 } from '../../Components/Headings/headings'
import ManagerUpload from './UploadProtocol/ManagerUpload';
import { AppContext } from '../../Store/AppContext'
import envVariable from '../../appSettings.json'
import Environment from '../../config'
import { Link } from 'react-router-dom'
import { Container } from 'semantic-ui-react'

const StyledCard = styled(Card)`
  &&& {
    height: auto;
    width: 100%;
    border-radius: 0px;
    box-shadow: 0px 0px 3px 3px #ccc !important;
    &:hover {
        background:  #0460a9;
  }
  &:hover .managerName {
    color:  #ffffff;
}
}
`
const MyStudy = styled.div`
  text-align: left;
  font-size: 18px;
  font-weight: bold;
  -webkit-letter-spacing: 0px;
  -moz-letter-spacing: 0px;
  -ms-letter-spacing: 0px;
  letter-spacing: 0px;
  color: #0460a9;
  opacity: 1;
  margin-top: 10px;
`
const LandingWrapper = styled(Container)`
   {
    &&&& {
      margin: 6% 0 0 0;
    }
  }
`
const SRHeading = styled.div`
text-align: left;
font-size: 1.25rem;
font-weight: bold;
font-family: Segoe UI Semibold;
letter-spacing: 0px;
color: #0460A9;
opacity: 1;

`;
export default function UploadProcess (props) {
  const { appState, appDispatch } = useContext(AppContext)
  const env = envVariable[Environment.Env]
 
  let moduleList = [
    { name: 'ALS Manager', flag: 'ALS' },
    { name: 'ECS Manager', flag: 'ECS' },
    { name: 'DTS Manager', flag: 'DTS' }
  ]

 

  return (
    <LandingWrapper fluid>
      <Grid>
        <Grid.Row style={{ paddingBottom: 0 }}>
          <Grid.Column width={16}>
  <MyStudy>{`${props.flagParam} Manager`}</MyStudy>
          </Grid.Column>
        </Grid.Row>
        <Grid.Row style={{ paddingBottom: 0 }}>
        <ManagerUpload module  = {props.flagParam} />
        </Grid.Row>
      </Grid>
    </LandingWrapper>
  )
}
