import React ,{useEffect,useState}from 'react';
import { TopBorderedGrid } from "../Grids/Grids";
import { Container ,Grid} from "semantic-ui-react";
import styled from "styled-components";
import messages from '../../Utils/messages.json'
import Roles from '../../Utils/Roles.json'



const SRWrapper = styled.div`
  margin: 0px -2% 1% 0px;
`;

const MainContainer = styled(Container)`
  &&& {
    padding: 5% 1% 1% 5%;
  }
`;
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
    text-align:center;
`;


const AccessDenied = (props) => {
    const [roledisplay,setRoledisplay]=useState('')
    // useEffect(()=>{
    //   if(props.role.length<=3){
    //   let displayrole=Roles.RoleOptions.filter(r=>r.value==props.role)
    //   setRoledisplay(displayrole[0].text)
    //   }else{
    //   setRoledisplay(props.role)
    //   }
    // },[])
  return (
      <SRWrapper>
        <MainContainer>
        <TopBorderedGrid
            container
            columns={16}
            style={{ marginTop: "100px"}}
          >
            <div style={{height:'50px',overflow:'hidden',padding: '1px',width:'100%',overflowWrap:'break-word'}}>
            <Grid.Row style={{paddingLeft:'14px',paddingBottom:'25px'}}>
            <Grid.Column >
                <ErrorMsg>{messages.accessMessage}</ErrorMsg>
              </Grid.Column>
            </Grid.Row>
            </div>
            </TopBorderedGrid>
        </MainContainer>
      </SRWrapper>
    
  )
}

export default AccessDenied;