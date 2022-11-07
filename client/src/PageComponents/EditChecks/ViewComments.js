import React, { useState } from "react";
import { Icon, Grid, Tab, Popup } from "semantic-ui-react";
import { TopBorderedgrid } from "../../Components/Grids/Grids";
import styled from "styled-components";
import Comments from './Comments';
import MetaData from './MetaData';
import ALSMetaData from './ALSMetadata';
import { ECSTitle, ECSSmallTitle } from "../../Components/Headings/headings";
import { getCartCommentDetails, addECSRecommendations } from "../../Services/ECSServices";

const CloseButton = styled(Icon)`
  &&&& {
    position: relative;
    color: #0460a9;
    border: 1px solid #0460a9;
  }
  background-color: #f1f9ff;
  cursor: pointer;
`;

const StyledBackground = styled.span`
  background: #f1f9ff;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
`;

const StyledPopUp = styled(Popup)`
  width: 40%
`;

const StyledTab = styled(Tab)` 
    &&&& {
        width: 480px;
        border-radius: 0px;
    }
    &.ui.tab.active, .ui.tab.open {
        border-radius: 0px;
      
    }
    // .ui.segment {
    //   border: 1px;
    // }

`;

const StyledEyeIcon = styled(Icon)`
  border: 1px solid #0460a9;
  color: #0460a9;
  cursor: pointer;
  &:hover {
    //background: #0460a9;
    color: white;
  }
`;

export default function CRFPopup({editData, editData1, color, parameter,  from,
  cartId,
  protocolStudyCode,
  fieldOID,
  
  handleCommentsProp,
  }) 
{
    
    const [isopen,setisopen] = useState(false);
    const [textAreaVal, handleTextArea] = useState("");
    const [task, handleTask] = useState(false);
    const [comments,handleComments] = useState([]);

    const closeForm = () => {
        editData()
        setClosePopup(false);
        setisopen(false);
    };
    let comment = {
     // study_code: protocolStudyCode, // protocol code
      study_code: "CLAG525B2101",
      doc_types: "comments",
      cart_item_id: cartId,
      comment_type:
      fieldOID !== "" ? "ECS_fields" : from === "Comments" ? "ECS" : "ECS_fields", //CRF / CRF_field / ECS
      fieldOID: fieldOID !== "" ? fieldOID : from,
      comment_description: textAreaVal,
      is_task: task,
      user_id: "",
      date: Date.now(), // datetime
    };
    function getcommentList(studycode, paramid){
     const getcommentdataParams =  {
        "study_code": studycode,
        "doc_types": ["comments"],
        "filters": { "comment_type": "ECS"}
     }
      getCartCommentDetails(getcommentdataParams).then(res=> {
        if(res.data.status === "SUCCESS") {
        handleComments([...res.data.result.comments])
        } else {
          handleComments([])
        }
      });
    }
    const openPopUp1=()=>{
        console.log("parameter ", parameter.id)
        editData1();
        getcommentList(comment.study_code, parameter.id);
        addECSRecommendations(comment).then((res) => {
            comment["id"] = res.data.id
          });
  
    }
    const handleOpen = () => {
        setisopen(true)
    }
    const [closePopup, setClosePopup] = useState(false);
   
  const panes = [
    {
      menuItem: 'ECS MetaData',
      render: () => <StyledTab.Pane attached={false}> <MetaData /> </StyledTab.Pane>,
    },
    {
      menuItem: 'ALS MetaData',
      render: () => <StyledTab.Pane attached={false}> <ALSMetaData /> </StyledTab.Pane>,
    },
    {
      menuItem: 'Comments',
      render: () => <StyledTab.Pane attached={false}> <Comments comments ={'studyModalData'} from={'commentSource'} cartId={parameter.id} protocolStudyCode={'protocolStudyCode'} handleCommentsProp={handleCommentsProp} comments={comments && comments.length >0 ? comments :[]}  fieldOID='' /> </StyledTab.Pane>,
    }
  
  ]
 
  return (
    <>
        <StyledPopUp
        trigger={
        <Icon
            name="comment outline"
            size="small"
            circular
            onClick={() => openPopUp1()}
            style={{
            color: color,
            border: "1px solid",
            borderColor: color,
            cursor: "pointer",
            marginRight: "10px"
            }}
        />
        }
        content={
            <div style={{width: "540px", marginTop: "-3%"}}>
                <TopBorderedgrid>
                    <StyledBackground style={{ borderBottom: "0.5px  #0460a9 solid" }}>
                    <Grid>
                        <Grid.Row style={{ display: "flex", justifyContent: "space-between",width:"-webkit-fill-available", margin: "-1% 0 0 3%" }}>
                            <ECSTitle>GL_DER_DMG001_001</ECSTitle>
                        <CloseButton name="close" size="small" circular  onClick={() => closeForm()}/>
                        </Grid.Row>
                        <Grid.Row style={{ marginTop:"-15px", padding:"0 0 20px 3%" }}>
                            <ECSSmallTitle>Edit Check</ECSSmallTitle>
                        </Grid.Row>
                    </Grid>
                    </StyledBackground>
                
                    <div style={{width:"100%"}}>
                        <Grid padded>
                            <Grid.Row style={{marginTop:"20px", marginLeft: "inherit", display:"flex", justifyContent:"space-between"}}>
                                <Grid.Column width="8" >
                                <StyledTab
                                    menu={{
                                    secondary:true,
                                    pointing:true,
                                    color: "blue",
                                    style:{width:"40%", borderBottom: "none"}
                                    }}
                                    panes={panes}
                                    activeIndex={2}>
                                </StyledTab>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                    </div>
                    
                </TopBorderedgrid>
        </div>
        }
        openOnTriggerClick
        position="right center"
        size="large"
        flowing
        on="click"
        open={isopen}
        onOpen={handleOpen}
        style={{ marginLeft: "16%" , zindex: "2" }}
    />
    </>
    
  )
}
