import React from 'react'
import AppHeader from '../Header/AppHeader'
import AppFooter from '../Footer/AppFooter'
import styled from 'styled-components'
import { Container } from 'semantic-ui-react'

const size = {
  mobileS: '320px',
  mobileM: '375px',
  mobileL: '425px',
  tablet: '768px',
  laptop: '1024px',
  laptopL: '1440px',
  desktop: '2560px'
}
const AppLayout = styled.div`
  padding-bottom: 2.5em;
  position: relative;
  min-height: 100vh;
  background: #f7f8f9;
  margin-top: -1.5%;
`
const ContentWrapper1 = styled.div`
  display: flex;
  padding: 45px;
  margin: 85px 0 0 0;
`
const ContentWrapper = styled(Container)`
   {
    &&&& {
      margin: 85px 0 0 0;
      padding-top: 10px;
      @media (min-width: 1200px) {
        width: 1200px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media only screen and (max-width: 991px) and (min-width: 768px) {
        width: 608px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media only screen and (max-width: 1199px) and (min-width: 992px) {
        width: 886px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
    }
  }
`

export default function Layout (props) {
  //   console.log('kam',props.children );
  // let landiPageWrapper = ''
  // if (props.path === '/') {
  //   landiPageWrapper = <LandingWrapper>{props.children}</LandingWrapper>;
  // } else {
  //   landiPageWrapper = <ContentWrapper>{props.children}</ContentWrapper>;
  // }
  return (
    <AppLayout>
      <AppHeader />
      {/* <ContentWrapper1> */}
      {props.children}
      {/* </ContentWrapper1> */}
      {/* <AppFooter /> */}
    </AppLayout>
  )
}
