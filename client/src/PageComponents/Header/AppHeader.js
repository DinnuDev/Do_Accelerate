import React, {useContext} from 'react'
import Novartislogo from '../../Assets/img/novartis_logo_pos_rgb.png'
import Usericon from '../../Assets/img/Usericon.svg';
import styled from 'styled-components';
import { Header } from 'semantic-ui-react';
import { Link } from "react-router-dom";
import { Icon } from 'semantic-ui-react';
import { authContext } from '../../adalConfig';
import User from "../../Assets/img/User.svg";
import Notifications from "../../Assets/img/Notifications.svg";
import { AppContext } from '../../Store/AppContext'
import envVariable from '../../appSettings.json'
import Environment from '../../config';
import settings_outline from '../../Assets/img/settings.svg';
const StyledIcon = styled(Icon)`
    &&&&&& {
        // margin: 0 7px;
        margin: 3px 0 0 0;
        color: #4d4747;
    }
`;


const HeaderWrapper = styled.nav`
    position: fixed;
    box-sizing: border-box;
    z-index: 9;
    width: 100%;
    min-height: 60px;
    color: black;
    background: #fff;
    padding: 15px 50px;
    top: 0;
    box-shadow: 0px 3px 6px #00000029;
`;

const NormalNavBarWrapper = styled.div`
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    justify-content: space-between;
`;

const StartWrapper = styled.div`
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: start;
    justify-content: flex-start;
`;

const EndWrapper = styled.div`
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: end;
    justify-content: flex-end;
`;

const Accelerate = styled(Header)`
&&&& { 
    font-family: 'Segoe UI Semibold';
    //font-size: 26px;
    font-size: 1.3rem;
    //line-height: 0.46;
    text-align: left;
    color: #0460A9;
    margin: 2px 0 0 46px;
    h1 {
        font-size:0.785rem;
        color:green;
    }
    div {
        background:blue;
        color:white;
    }
    &:hover {

    }
 }
`;
 
const NameTag = styled.span`
    padding: 0 8px;
    white-space: nowrap;
`;

export default function AppHeader() {
    const { appState, appDispatch } = useContext(AppContext);
    const env = envVariable[Environment.Env];

const userAccess = () => {
      const userGroups = appState.user_groups;
      if (userGroups.length  ===  1 ) {
          if(userGroups[0].group_id === env.DM_GROUP_ID) {
            return true;
          } else {
            return false;
          }
      }else if(userGroups.length  ===  2 ){
         if(userGroups.filter(ug=>ug.group_id===env.USER_GROUP_IDS[0].group_id).length==1){
           if(userGroups.filter(ug=>ug.group_id!==env.USER_GROUP_IDS[0].group_id)[0].group_id===env.DM_GROUP_ID){
              return true;
           }else{
             return false
           }
             
            }else{
                return false;
            }
      } else {
        return false;
      }
      
  }
let userName = 'User'
  const userInfo = authContext.getCachedUser();
  if (userInfo) {
    userName = userInfo.profile.given_name + ' ' + userInfo.profile.family_name;
  }    return (
        <div>
            <HeaderWrapper>
                <NormalNavBarWrapper>
                    <StartWrapper>
                        <Link className="novartislogo" to="/#">
                            <img src={Novartislogo} alt="Logo" style={{width: "100%"}} />
                        </Link>
                        <Accelerate>DO Accelerate</Accelerate>
                    </StartWrapper>
                    <EndWrapper>
                       {/* <StyledIcon className="UserIcon" name='search' size='large' /> */}
                      { userAccess()?<div style = {{color: '#0460a9',fontSize: '14px',marginRight: '9px',marginTop: '4px'}}><Link to = '/document-upload'><img width = '20px' src = {settings_outline} /></Link></div>: ''}
                        <img src = {Notifications} width = "13%" alt ="notifications"/>
                        {/* <img className="usericon" src={Usericon} alt="Usericon"/> */}
                        <NameTag>{userName}</NameTag>
                        {/* <StyledIcon name='user outline' color='blue' /> */}
                        <img src={User} alt= {userName} width = "13%" alt ="name"/>
                    </EndWrapper>
                </NormalNavBarWrapper>
            </HeaderWrapper>
        </div>
    )
}
