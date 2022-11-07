import React, { useContext } from 'react'
import { Grid, Card, CardContent, Icon } from 'semantic-ui-react'
import styled from 'styled-components'
import { SRHeadingOne } from '../../Components/Headings/headings'
import { Heading5 } from '../../Components/Headings/headings'
import UploadFileModal from '../UploadProtocolModal/UploadProtocol/UploadFileModal'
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
export default function ModuleList () {
  const { appState, appDispatch } = useContext(AppContext)
  const env = envVariable[Environment.Env]

  let moduleList = [
    { name: 'ALS Manager', flag: 'ALS' },
    { name: 'ECS Manager', flag: 'ECS' },
    { name: 'DTS Manager', flag: 'DTS' },
    {name: 'Impact Manager', flag: 'Impact'},
    {name: 'DQPM Manager', flag: 'DQPM'}
  ]

  let ModuleDataList = moduleList.map((details, index) => {
    return (
      <Grid.Column style={{ padding: '1%' }}>
        <Link to = {`upload/${details.flag}`}>
        <StyledCard>
          <CardContent>
            <Card.Header style={{ color: '#0460a9' }}></Card.Header>
            <Card.Description style={{ paddingTop: '2%' }}>
              <Grid style={{ marginTop: '10%' }}>
                <Grid.Row>
                  <Grid.Column width={16}>
                    <SRHeading>
                      <div style = {{display: 'inline-block'}} className = 'managerName'>{details.name}</div>
                      <div  style = {{display: 'inline-block'}} className = 'managerName'>
                        <Icon
                          name='long arrow alternate right'
                          size='large'
                        />
                      </div>
                    </SRHeading>
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            </Card.Description>
          </CardContent>
        </StyledCard>
        </Link>
      </Grid.Column>
    )
  })

  return (
    <LandingWrapper fluid>
      <Grid>
        <Grid.Row style={{ paddingBottom: 0 }}>
          <Grid.Column width={16}>
            <MyStudy>My Modules</MyStudy>
          </Grid.Column>
        </Grid.Row>
      </Grid>
      <Grid columns={3}>
        <Grid.Row style={{ paddingTop: 0, paddingBottom: 0 }}>
          {ModuleDataList}
        </Grid.Row>
      </Grid>
    </LandingWrapper>
  )
}
