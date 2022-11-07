import React, {useState, useEffect, useContext} from 'react';
import styled from 'styled-components';
import LandingPagedetails from '../PageComponents/LandingPageDetails/LandingPagedetails';
import { AppContext } from '../Store/AppContext';
import MessageModal from '../Components/MessageModal/MessageModal';
import envVariable from '../appSettings.json'
import Environment from '../config';

const LandingPageWrapper = styled.div`
  padding-left: 50px;
  padding-top: 26px;
  padding-right: 50px;
`;

export default function InitialLanding() {
  const { appState, appDispatch } = useContext(AppContext);
  const [modalOpen, modalToggle] = useState(false);
  const env = envVariable[Environment.Env];
  useEffect(() => {
    console.log('initail landing',appState.user_groups)
    if (appState.user_groups.length > 1) {
      if(appState.user_groups.length == 2){
        if(appState.user_groups.filter(ug=>ug.group_id===env.USER_GROUP_IDS[0].group_id).length!==1){
               modalToggle(true);
            }
      }else{
         modalToggle(true);
      }
    }
  }, [appState.user_groups])
  let landingPage = '';
  if(modalOpen) {
    landingPage = <MessageModal open={modalOpen}  />;
  } else {
    landingPage = <LandingPagedetails/>;
  }
  return (
      <LandingPageWrapper>
        {landingPage} 
      </LandingPageWrapper> 
  )
}
