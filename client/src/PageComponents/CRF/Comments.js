import React, { useState, useEffect,useContext } from "react";
import {
  Icon,
  Grid,
  Form,
  Button,
  Segment,
  Radio,
 
 
  TextArea,
} from "semantic-ui-react";


import styled from "styled-components";

import { StyledCheckBox } from "../../Components/Forms/FormFields";

import { Divider } from "semantic-ui-react";
import { addCRFRecommendations,updateCRFRecommendations } from "../../Services/CRFServices";
import { AppContext } from "../../Store/AppContext";
import Roles from '../../Utils/Roles.json';
import messages from '../../Utils/messages.json';
import moment from 'moment';
import {dateFormatAmPm} from '../../Utils/DateFormatAmPm'





const StyledForms = styled(Form)`
  text-align: left;
  /* padding: 0px 15px 0px 15px; */
`;

const StyledBackground = styled.span`
  background: #f1f9ff;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
`;

const CommentIcon = styled(Icon)`
  color: #5291dd;
`;

const CircleIcon = styled(Icon)`
  color: #bce0fd;
`;

const TextStyle = styled.span`
  font-size: 10px;
`;

const TitleStyle = styled.span`
  font-size: 13px;
`;

const StyledInfo = styled(Icon)`
  &&&& {
    border: 1px solid #bce0fd;
    color: #0460a9;
    margin-top: 5px;
    margin-right: 10px;
  }
`;

const StyledRadio = styled(Radio)`
  background-color: blue;
`;

const StyledBorder = styled.span`
  border-bottom: 1px solid black;
`;
// const StyledSegment = styled(Segment)`
//   background-color:#E8E5E5;
// `;
const StyledDivider = styled(Divider)`
  width: 100%;
`;

const UserIcon = styled(Icon)`
  color: #8e8f8f;
  background-color: #f1f1f1;
`;

export default function Comments({
  crfId,
  cartstatus,
  role,
  from,
  cartId,
  protocolStudyCode,
  fieldOID,
  comments,
  handleCommentsProp,
  handleCC
}) {
  // useEffect(() => {
  //   return () => {
  //     setClosePopup(!closePopup);
  //     setNewWidth(false);
  //     console.log("crfpop1", closePopup, newWidth);
  //   };
  // }, []);
  const { appState, appDispatch } = useContext(AppContext);
  const [textAreaVal, handleTextArea] = useState("");
  const [task, handleTask] = useState(false);
  const [individualComment, handleIndivialComments] = useState([]);

  const handleTextAreaChange = (e, { value }) => {
    handleTextArea(value);
  };
  const handleCheckBoxChange = (e, { checked }) => {
    handleTask(checked);
  };

  const formatCommentDate = (date) => {
    let d = new Date(date),
        month = d.toLocaleString('default',{ month:'short'}),
        day = '' + d.getDate(),
        year = d.getFullYear(),
        hours = d.getHours(),
        minutes = d.getMinutes();
    if (month.length < 2)
        month = '0' + month;
    if (day.length < 2)
        day = '0' + day;
    let res = day.toString() +" " +month +" "+ year + "," +" " +hours.toString()+ ":"+ minutes.toString();
    res += hours >=12 ? " PM" : " AM"
    return res
  }
  useEffect(() => {
    let commentsData = [];
    if (fieldOID !== "") {
      commentsData =
        comments && comments.length > 0
          ? comments.filter((co) => co.fieldOID === fieldOID)
          : [];
      handleIndivialComments([...commentsData]);
      handleCC(commentsData.length)
    } else {
      commentsData =
      comments && comments.length > 0
        ? comments.filter((co) => co.fieldOID === from)
        : [];
    handleIndivialComments([...commentsData]);
    handleCC(commentsData.length)
    }
    return () => {};
  }, [comments, from, fieldOID]);

  const displaycreatedon=(createdon)=>{
    if(createdon && typeof createdon!=='undefined' && createdon.length>0){ 
   
     // var local = gmtDateTime.local().format('YYYY-MMM-DD h:mm A');      
        // if(typeof createdon.split(' ')&&createdon.split(' ').length>2&&typeof createdon.split(' ')[2]&&typeof createdon.split(' ')[2].split(':')&&createdon.split(' ')[2].split(':').length>2&& typeof createdon.split(' ')[2].split(':')[0] && typeof createdon.split(' ')[2].split(':')[1] ){
        // // var hours=createdon.split(' ')[2].split(':')[0]>=12?createdon.split(' ')[2].split(':')[0]-12:createdon.split(' ')[2].split(':')[0]
        // // var min=createdon.split(' ')[2].split(':')[1]
        // // var AmorPm=createdon.split(' ')[2].split(':')[0]>=12?"PM":"AM"
        // // return createdon.split(' ')[0]+' '+hours+':'+min+' '+AmorPm
          
        // }else{
        //   return createdon
        // }
         //var gmtDateTime = 
         return moment.utc(createdon, "DD-MM-YYYY hh:mm:ss").local().format('DD-MM-YYYY h:mm A'); 
     
    }else{
     return  createdon
    }

  }

  const handleAddComment = () => {
     var today=new Date();
        var dd=today.getDate()
        var mm=today.getMonth()+1
        var year=today.getFullYear()
        if(dd<10) 
       {
       dd='0'+dd;
      } 

    
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var hours = (today.getHours() < 10 ? '0' : '') +  today.getHours(); 
    var minutes = (today.getMinutes() < 10 ? '0' : '') +  today.getMinutes(); 
    var AmorPm=hours>=12?"PM":"AM"
    today = dd+" "+months[mm-1]+","+year;
    let cartlabelname='';
    let cartlabelid='';
    if(role==Roles.RoleOptions[0].value && appState.label_name.length>0){
      cartlabelname=appState.label_name;
      cartlabelid=appState.cart_label_id;
    }else{
     // debugger
     let cartlabelids=appState.cart_label.filter((cd)=>{
                 return cd.label_status=="Review"
                })
                if(cartlabelids.length>0){
            cartlabelname=cartlabelids[0].label_name
            cartlabelid=cartlabelids[0].label_id
                }
     
    }
    console.log("cartlabelname",cartlabelname,cartlabelid)
    let comment = {
      study_code: protocolStudyCode, // protocol code
      doc_types: "comments",
      cart_item_id: cartId,
      comment_type:
      fieldOID !== "" ? "CRF_fields" : from === "Comments" ? "CRF" : "CRF_fields", //CRF / CRF_field / ECS
      fieldOID: fieldOID !== "" ? fieldOID : from,
      comment_description: textAreaVal,
      label_name:cartlabelname,
      cart_label_id:cartlabelid,
      user_role:role,
      is_task: task,
      user_id: appState.userdetails.displayName,
     // display_date: today+", "+hours+":"+minutes+" "+AmorPm, // datetime
    };
    addCRFRecommendations(comment).then((res) => {
      comment["id"] = res.data.id
      comment["created_on"]=res.data.created_on
      comment["created_by"]=res.data.created_by
      comment["_etag"]= res.data.etag[0]._etag;
      let commentFinal = comments;
      let ic = individualComment;
      handleTextArea("");
      handleTask(false);
      ic.unshift(comment)
      handleIndivialComments([...ic]);
      handleCommentsProp([comment,...commentFinal])
      const {cart_crf}=appState;
      let cart_crf_index= appState.cart_crf.findIndex(cart_crf=>cart_crf.id===cartId)
      let cart_crf_data = cart_crf && cart_crf.length >0 && cart_crf.find( cart_crf => cart_crf.id === cartId)
      if(cart_crf_data){
        if(comment["comment_type"]==="CRF" && typeof cart_crf_data["cumulative_comment_count"] !='undefined'){
          cart_crf_data["cumulative_comment_count"]++
        }else if(comment["comment_type"]==="CRF_fields" && typeof cart_crf_data["global_comment_count"] !='undefined'){
          cart_crf_data["global_comment_count"]++
        }
        if(cart_crf_index !== -1){
         cart_crf[cart_crf_index]=cart_crf_data
        }
        appDispatch({type:'CART_CRF',payload:cart_crf})
      }
     
      const { crf } = appState;
      let cart_count_index=appState.crf.findIndex(crf=>crf.id==crfId)
      //debugger
     
      let cartData = crf && crf.length >0 && crf.find( crf => crf.id === crfId)
      console.log("cartData",cartData)
      if(cartData){
        cartData["cmt_count"] =cartData.cmt_count+1
       if(cart_count_index !== -1) {
        crf[cart_count_index] = cartData
      }
      appDispatch({type:'CRF_EDIT',payload:crf})
      }
     
       
    });
  };
  const handleTaskChange =(e,{checked},id) => {
    let editedComment = individualComment.find( c => c.id === id);
    let editedCommentIndex = individualComment.findIndex( c => c.id === id)
    let editedCommentEtag = individualComment[editedCommentIndex]._etag;
    if(editedComment && editedCommentIndex !== -1) {
      editedComment["is_task"] = checked;
      // editedComment["date"] = Date.now();
      editedComment["_etag"] = editedCommentEtag;
      updateCRFRecommendations(editedComment)
      .then(res => {
        if(res.data.status === "SUCCESS"){
        // editedComment['_etag'] =  res.data.etag[0]._etag; 
        console.log("in comments.js",editedComment['_etag'],res.data.etag);
        let ic = individualComment;
        ic[editedCommentIndex]._etag = res.data.etag[0]._etag;
        ic[editedCommentIndex] = editedComment;
        handleIndivialComments([...ic])}
      })
    }
  }
  return (
    <div>
      <div>
        <StyledBackground
          style={{ borderBottom: "1px blue solid" }}
        ></StyledBackground>

        
        {
            (role==Roles.RoleOptions[0].value || cartstatus!="Shopping") ? 
          <Grid>
          <Grid.Row>
            
            <Grid.Column width={16}>
              <TextArea
                style={{ width: "100%", height: "130%",resize:'none',padding:'10px' }}
                placeholder="Enter your comments here"
                onChange={handleTextAreaChange}
                value={textAreaVal}
              ></TextArea>
            </Grid.Column>
          </Grid.Row>
             <Grid.Row style={{marginTop:'5px'}} >
             <Grid.Column width={8} style={{paddingTop:'5px'}}>
                       {
                         role==Roles.RoleOptions[0].value &&
                         <div>
                           <StyledCheckBox
                onChange={handleCheckBoxChange}
                value={task}
                style={{ float: "left" }}
                checked={task === true}
              ></StyledCheckBox>
              <b style={{paddingLeft:'10px'}}>Task</b>
              </div>
                       }
            
           </Grid.Column>
         
           
             
           
            <Grid.Column width={8} textAlign="right" >
              <Button
                primary
                disabled={textAreaVal === ""}
                style={{ float: "right",marginRight:'1px' }}
                onClick={handleAddComment}
              >
                Add Comments
              </Button>
            </Grid.Column>
          </Grid.Row>
        </Grid>:null
        }
        
        {
          individualComment && individualComment.length===0?
                <Grid>
                  <Grid.Row>
                    <Grid.Column width={16} >
                    {messages.commentsMessage} 
                    </Grid.Column>
                  </Grid.Row>
                  </Grid>
                :null
        }
       
        {individualComment && individualComment.length > 0
          ? individualComment.map((comment) => (
           
              <Segment>
                <Grid>
                  <Grid.Row>
                    <Grid.Column width={2}>
                      <UserIcon
                        name="user square"
                        size="large"
                        bordered
                      ></UserIcon>
                    </Grid.Column>
                    <Grid.Column width={10}>
                      <Grid.Row>
                      <Grid.Column width={16} style={{wordBreak: "break-word"}}>
                      <b style={{ color: "#0460A9" }}>{comment.user_id} </b> <span style={{ color: "#8D8D8D" }}>{comment.user_role} </span>
                      </Grid.Column>
                       </Grid.Row>
                       <Grid.Row>
                      <Grid.Column width={6} style={{wordBreak: "break-word"}}>
                        {comment.comment_description}
                      </Grid.Column>
                      <Grid.Column  width={12} style={{ color: "#8D8D8D" }}>
                    {comment.label_name}  |  {dateFormatAmPm(comment.created_on)}
                    </Grid.Column>
                    </Grid.Row>
                      {/* <b style={{ color: "#0460A9" }}> Statistician</b>
                      <b style={{ color: "#8D8D8D" }}>12 Mar, 2020,</b>
                      <b style={{ color: "#8D8D8D" }}> 14.29 PM</b> */}
                    </Grid.Column>
                   
                
                     
                       <Grid.Column width={2}>
                      <Radio toggle disabled={role==Roles.RoleOptions[0].value?false:true} checked={comment.is_task} onChange={(e,data)=>handleTaskChange(e,data,comment.id)}></Radio>
                    </Grid.Column>
                    <Grid.Column width={2}>
                      <b>Task</b>
                    </Grid.Column>
                   {
                     /*
                     <Grid.Row
                      style={{
                        marginLeft: "15%",
                        marginTop: "-20px",
                        maxWidth: "60%",
                      }}
                    >
                      <Grid.Column width={6} style={{wordBreak: "break-word"}}>
                        {comment.comment_description}
                      </Grid.Column>
                      <Grid.Column  width={12} style={{ color: "#8D8D8D" }}>
                    {comment.label_name}  |  {comment.display_date}
                    </Grid.Column>
                    </Grid.Row>
                      */
                   }
                   
                    
                  
                  </Grid.Row>
                </Grid>
              </Segment>
            ))
          : null}
      </div>
    </div>
  );
}
