import React, { useState ,useEffect, useContext,useRef} from "react";
import {
  Icon,
  Grid,
  Tab,
  Popup
  
} from "semantic-ui-react";
import { TopBorderedgrid } from "../../Components/Grids/Grids";
import styled from "styled-components";
import RecommededECSMetaDataComponent from './RecommededECSMetaDataComponent';
import RecommendedALSMetaDataComponent from './RecommendedALSMetaDataComponent';
import RecommendedALSMetaDataDerivationComponent from './RecommendedALSMetaDataDerivationComponent';
import { ECSTitle, ECSSmallTitle } from "../../Components/Headings/headings";
import { getPreviewResults } from "../../Services/ECSServices";
import Roles from '../../Utils/Roles.json';
import ic_shopping_cart_24 from "../../Assets/img/ic_shopping_cart_24.svg";
import eye_outline from '../../Assets/img/eye_outline.svg';
import { AppContext } from '../../Store/AppContext';

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
  cursor: pointer;
`;

const StyledBackground = styled.div`
  background: #bce0fd;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
  position:static;
  z-index:1;
`;

const StyledPopUp = styled(Popup)`
  &&&&.ui.right.center.popup:before {
    top: 48%
  }
  &&&&.ui.popup:before {
    width: 0.9em;
    height:0.9em
  }
  &:before{
    display:none
  }
`;

const StyledTab = styled(Tab)` 
    &&&& {
        width: 480px;
        //width: 200%;
        //color: #0460a9;
    }
    &.ui.tab.active, .ui.tab.open {
        border-radius: 0px;
    }

`;

export default function RecommendedStudyCRFPopup({ flag, editData, editData1, details, handleAdd, checkname, type,role ,isAlsupdate}) {
  const { appState, appDispatch } = useContext(AppContext);
  const [activeIndex, setactiveIndex] = useState(0);
  const [isopen, setisopen] = useState(false);
  const [alsdata, setalsData] = useState([]);
  const [ecsData, setecsData] = useState([])
  const popUpRef= useRef(null);
  //const appdata = JSON.parse(localStorage.getItem('ecsdata'));
  useEffect(() => {
   
  },[])

  const closeForm = (e) => {
    setisopen(false);
    let dom = document.getElementsByClassName('close');
    setTimeout(()=>{
      if(dom.length==0){
        editData(details);
      }
    },100)
  };
  const openPopUp1 = (event, data) => {
     const _previewData = {...details }
    _previewData['target_study_code'] = typeof appState.studyCode != 'undefined' ? appState.studyCode : appState.ecs_data.study_code;
    
    getPreviewResults(_previewData).then(res => {
        if (res && res.data.result) {
            setalsData(res.data.result.als_metadata);
            setecsData(res.data.result.ecs_metadata);
            //console.log("console.log(studyModalData)", alsdata)
        }
    });
   
    editData1(details);
      setTimeout(() => {
        popUpRef.current.scrollIntoView();
      }, 100);

  }

  const handleOpen = (event, data) => {
    let dom = document.getElementsByClassName('close');
    if(dom.length > 0){
      dom[0].click();
    }
    setisopen(true)
  }
  const handleadd = () => {
    handleAdd( details)
   // closeForm()
  }
  
  const handleClick = (e, titleProps) => {
    const index = titleProps.index;
    const newIndex = activeIndex === index ? -1 : index;
    setactiveIndex(newIndex);
  }
  const panes = [
    {
      menuItem: 'ECS MetaData',
      render: () => <StyledTab.Pane attached={false} style={{'borderRadius':'0px', "boxShadow": "none", "border": "0px", "padding":"0px"}} > 
      {ecsData.Edit_checks ?
      <RecommededECSMetaDataComponent data={ecsData}/> :""}
       </StyledTab.Pane>,
    },
    {
      menuItem: 'ALS MetaData',
      render: () => <StyledTab.Pane attached={false} style={{'borderRadius':'0px', "boxShadow": "none", "border": "0px", "padding":"0px"}}> 
      { details.item_type === "derivation" ? <RecommendedALSMetaDataDerivationComponent data={alsdata}/> :<RecommendedALSMetaDataComponent data={alsdata}/>
    }</StyledTab.Pane>,
    }
   

  ]
  return (
    <>
      <StyledPopUp
        trigger={ details.in_cart === "no" || isAlsupdate ? <div onClick={ openPopUp1} style = {{marginRight: flag === 0? "18px": "9px" }}><img src={eye_outline} width= {flag === 0? "30px": "20px"} style={{ cursor: "pointer" }} /></div>         
           : null
        }
        content={
          <div style={{width:'41vw',scrollMargin:'100px'}} ref={popUpRef}>
          <TopBorderedgrid style={{'margin':'0px', 'boxShadow':'none'}}>
            <StyledBackground style={{ borderBottom: "0.5px  #0460a9 solid" }}>
              <Grid.Row style={{ display: "flex", justifyContent: "space-between" }}>
                <ECSTitle>{details.item_type === "check" ? details.CheckName : details.DerivationName}</ECSTitle>
                <CloseButton name="close" className="closepopup" size="small" circular onClick={() => closeForm()} />
              </Grid.Row>
              <Grid.Row style={{ padding: "0 0 17px 0" }}>
                <ECSSmallTitle>{details.item_type === "check" ? "Edit Check" : "Derivation"}</ECSSmallTitle>
              </Grid.Row>
            </StyledBackground>
          </TopBorderedgrid>

          <div id = "acc0" style={{ 'width': "100%",'padding':'0px', 'maxHeight':'600px', 'overflowY':'auto', overflowX:'hidden'}}>
            <Grid style={{ 'margin':'0px'}}>
                  <Grid.Row style={{  display: "flex", justifyContent: "space-between" }}>
                    <Grid.Column width="16" >
                      <StyledTab
                        menu={{
                          secondary: true,
                          pointing: true,
                          color: "blue",
                          style: { width: "100%", borderBottom: "none",fontFamily:"Segoe UI Regular" }
                        }}
                        panes={panes} 
                        style={{'width':'100%'}}
                        
                        >
                      </StyledTab>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
                {role && (role===Roles.RoleOptions[0].value) ?
            <Grid.Row >
              <Grid.Column width="16" >
                {/* <Icon circular color='blue' name='cart plus' style={{ marginLeft: "50%", cursor: "pointer" }} onClick={handleadd} /> */}
                {!isAlsupdate &&
                  <img src = {ic_shopping_cart_24} style={{ marginLeft: "50%", cursor: "pointer" , marginBottom:'10px'}} onClick={handleadd} />
                  }
              
              </Grid.Column>

            </Grid.Row>: ''}
            </div>
            
          </div>
        }
        openOnTriggerClick
        position="right center"
        size="large"
        on="click"
        open={isopen}
        onOpen={handleOpen}
        style={{ marginLeft: "8%", zIndex: "2", top: "80px", padding:'0px' }}
      />

    </>

  )
}