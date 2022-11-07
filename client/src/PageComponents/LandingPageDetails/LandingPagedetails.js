import React, { useEffect, useState, useContext } from 'react'
import {
  Grid,
  Card,
  CardContent,
  Button
} from 'semantic-ui-react'
import styled from 'styled-components'
import LandingPageCard from './LandingPageCard'
import {
  SRHeadingOne
} from '../../Components/Headings/headings'
import { Heading5 } from '../../Components/Headings/headings'
import { getPagedata } from '../../Services/LandingPageServices'
import ECS from '../../Assets/img/ecs_small.svg'
import CRFNew from '../../Assets/img/cart_small.svg'
import task from '../../Assets/img/task.svg'
import UploadFileModal from '../UploadProtocolModal/UploadProtocol/UploadFileModal'
import { AppContext } from '../../Store/AppContext'
import envVariable from '../../appSettings.json'
import Environment from '../../config'
import { Link } from 'react-router-dom';
import {getdata} from "../../Services/LandingPageServices";
import { Container } from 'semantic-ui-react'
import ic_shopping_cart_24 from "../../Assets/img/ic_shopping_cart_24.svg";
const StyledCard = styled(Card)`
  &&& {
    height: auto;
    width: 100%;
    border-radius: 0px;
  }
`

const NoCard = styled(Card)`
  &&& {
    height: 150px;
    width: 100%;
    border-radius: 0px;
    box-shadow: 0 1px 6px 0px #DDD;
    border-top: 1px solid #DDD;
    margin: 11px 12px 0px 18px;
  }
`

const UpdateButton = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 0;
    padding: 9px 18px 11px 11px;
    position: relative;
    right: -3px;
  }
`

  const MyStudy   = styled.div`
  text-align: left;
    font-size: 18px;
    font-weight: bold;
    -webkit-letter-spacing: 0px;
    -moz-letter-spacing: 0px;
    -ms-letter-spacing: 0px;
    letter-spacing: 0px;
    color: #0460A9;
    opacity: 1;
    margin-top: 10px;
`
const LandingWrapper = styled(Container)`
{
 &&&& {
  margin: 6% 0 0 0;
 }
}
`;

const NumberSpan = styled.span`
    padding-left: 8%;
    color: black;
    font-size: 1.1rem; 
`
export default function LandingPagedetails () {
  const DM = "Data Manager";
  const DD = "DataBase Developer";
  const { appState, appDispatch } = useContext(AppContext)
  const [Data, Setdata] = useState({status: false, study : []})
  const [openModal, toggleModal] = useState(false)
  const [Pagedata, setpagedata] = useState([])
  const env = envVariable[Environment.Env]
  //const [closeModal, close] = useState(!openModal);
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

  const closeModal = () => {
    toggleModal(false);
    if(appState.protUploadStatus.uploadStatus) {
      studiesInfo();
    }
    
  }
 
  /* getting page data */
  const studiesInfo = () => {
    getPagedata().then(response => {
      if (response.data.status === "SUCCESS") {
        Setdata({ status: true, study: response.data.results });
      }
      getdata()
        .then(res => {
          if (res.data.status === "SUCCESS") {
            setpagedata(res.data.result.static_documents);
          }
        })
        .catch(err => console.log(err));
    });
  };

  useEffect(() => {
    studiesInfo();
    // getdata().then((response) => {
    //         if(response.data.status === "SUCCESS") {
    //             setpagedata(response.data.result.static_documents)    
    //         }
    // })
  }, []);
  let studyCardDetails = '';
  if(Data.status) {
     studyCardDetails = Data.study.length > 0 ? (
      Data.study.map((details, index) => {
       
        let cartLink = `/cart/${details.study_code}`;
        let dashboardLink = '';
        if(details.role === DM) {
          dashboardLink = `/dashboard/${details.study_code}`;
        } else {
          dashboardLink = cartLink;
        }
        let paddStyle = "1%";
        //   m = m+1;;
        // if (m === 3) {
        //   paddStyle = "1%";
        //   m = 0;
        // }
        return (
        <Grid.Column style={{ padding : paddStyle}} >
          <StyledCard>
            <CardContent>
              <Card.Header style={{ color: '#0460a9' }}>
                <SRHeadingOne>
                  <Link to={dashboardLink} style = {{color: '#0460A9'}}>{details.study_code}</Link>
                  <Link to = {cartLink} ><img src={ic_shopping_cart_24} style={{float:"right"}}  alt = "cart" /></Link>
                </SRHeadingOne>
              </Card.Header>
              <Card.Meta
               
              >
                {/*<StyledText>{details.study_status}</StyledText>*/}
               
              </Card.Meta>
              
              <Card.Description style={{ paddingTop: '2%' }}>
                <div style={{overflow: 'hidden' , height: "35px"}}>
                  <Heading5 style={{}}>{details.title.length > 110 ? details.title.substring(0,110) + ' ...': details.title }</Heading5>
                </div>
                <Grid style={{ marginTop: '5%' }}>
                  <Grid.Row>
                  {/*<Grid.Column width={4}>
                      <img  src={textsms} />
                      <NumberSpan>{details.comment_count}</NumberSpan>
      </Grid.Column>*/}
                    <Grid.Column width={4} style={{}}>
                   <img src={CRFNew} alt = "crf" />
                   <NumberSpan> {details.crf_cart_count}</NumberSpan>
                    </Grid.Column>
                    <Grid.Column width={4}>
                      <img src={ECS} style={{}} alt = "ecs" />
                      <NumberSpan>{details.ecs_cart_count}</NumberSpan>
                    </Grid.Column>
                    <Grid.Column width={4}>
                      {(details.role === DM || details.role === DD) ? <React.Fragment><img  alt = "task" src={task} />
                      <NumberSpan>{details.task_count}</NumberSpan></React.Fragment>: ''} 
                    </Grid.Column>
                    <Grid.Column width={4}>
                     {/* <img src={DTSNew} style={{}} />*/}
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Card.Description>
            </CardContent>
          </StyledCard>
        </Grid.Column>
      )})
    ) : (
     
        <NoCard>
          <p style = {{margin: "3% 0 0 6%"}}>Looks like no studies have been configured. Create one by
          clicking New study button</p>
        </NoCard>
      
    );
  } 
  return (
      <LandingWrapper fluid>
      <Grid>
        <Grid.Row style = {{ paddingBottom: 0}}>
          <Grid.Column width={10} >
          {Data.status? <MyStudy>My Studies</MyStudy>:''}
          </Grid.Column>
          <Grid.Column width={6} textAlign='right' >
            {Data.status? userAccess() ? (
              <UpdateButton
                style={{ cursor: 'pointer' }}
                onClick={() => toggleModal(true)}
              >
                + &nbsp;  &nbsp; New Study
              </UpdateButton>
            ) : null : ''}
          </Grid.Column>
          <UploadFileModal
            open={openModal}
            onClose={closeModal}
            closeOnDimmerClick
          />
        </Grid.Row>
      </Grid>
      <Grid  columns={3}>
        <Grid.Row style = {{paddingTop: 0, paddingBottom: 0}}>
          {studyCardDetails}
        </Grid.Row>
      </Grid>
      <Grid>
        <Grid.Row style={{ paddingBottom: '0' }}>
          <Grid.Column width={15} >
          {Pagedata.length > 0 ? <MyStudy>How to</MyStudy>: ''}
          </Grid.Column>
        </Grid.Row>
      </Grid>
      <LandingPageCard data={Pagedata}/>
    </LandingWrapper>
  )
}
