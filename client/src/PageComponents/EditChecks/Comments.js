import React, { useState, useEffect, useContext } from 'react'
import { Icon, Grid, Button, Segment, Radio, TextArea } from 'semantic-ui-react'

import styled from 'styled-components'
import { StyledCheckBox } from '../../Components/Forms/FormFields'
import { AppContext } from '../../Store/AppContext'
import { getCartCommentDetails } from '../../Services/ECSServices'
import { updateCRFRecommendations } from '../../Services/CRFServices'
import { addECSRecommendations } from '../../Services/ECSServices'
import Roles from '../../Utils/Roles.json'
import moment from 'moment';
import {dateFormatAmPm} from '../../Utils/DateFormatAmPm'

const StyledBackground = styled.span`
  background: #f1f9ff;
  width: -webkit-fill-available;
  padding: inherit;
  margin-left: -20px;
  margin-right: -20px;
  margin-top: -20px;
`

const UserIcon = styled(Icon)`
  color: #8e8f8f;
  background-color: #f1f1f1;
`

const StyledRadio = styled(Radio)`
  margin-left: -10px;
`
export default function Comments (props) {
  const { appState, appDispatch } = useContext(AppContext)
  const [textAreaVal, handleTextArea] = useState('')
  const [task, handleTask] = useState(false)
  const [individualComment, handleIndivialComments] = useState([])
  //const appdata = JSON.parse(localStorage.getItem('ecsdata'))
  const handleTextAreaChange = (e, { value }) => {
    handleTextArea(value)
  }
  const handleCheckBoxChange = (e, { checked }) => {
    handleTask(checked)
  }

  const formatCommentDate = date => {
    let d = new Date(date),
      month = d.toLocaleString('default', { month: 'short' }),
      day = '' + d.getDate(),
      year = d.getFullYear(),
      hours = d.getHours(),
      minutes = d.getMinutes()
    if (month.length < 2) month = '0' + month
    if (day.length < 2) day = '0' + day
    let res =
      day.toString() +
      ' ' +
      month +
      ' ' +
      year +
      ',' +
      ' ' +
      hours.toString() +
      ':' +
      minutes.toString()
    res += hours >= 12 ? ' PM' : ' AM'
    return res
  }
  useEffect(() => {
    const getcommentdataParams = {
      study_code:
        appState.studyCode != undefined
          ? appState.studyCode
          : appState.ecs_data.study_code,
      doc_types: ['comments'],
      filters: { comment_type: 'ECS' }
    }
    getCartCommentDetails(getcommentdataParams).then(res => {
      const datatoPush = []
      if (res.data.status === 'SUCCESS') {
        res.data.result.comments.map(item => {
          if (item.cart_item_id === props.data.id) {
            datatoPush.push(item)
          }
        })
        datatoPush.sort(function(a,b){return moment( b.created_on , 'DD.MM.YYYY HH:mm:ss') - moment( a.created_on , 'DD.MM.YYYY HH:mm:ss')});
        handleIndivialComments(datatoPush)
      } else {
        handleIndivialComments([])
      }
    })
  }, [])

  const currentTimestamp = new Date()
  //console.log('currentTimestamp ', currentTimestamp)
  var current_date = currentTimestamp.getDate()
  var current_month = currentTimestamp.toLocaleString('default', {
    month: 'short'
  })
 /*  console.log(
    'current_month',
    currentTimestamp.toLocaleString('default', { month: 'short' })
  ) */
  var current_year = currentTimestamp.getFullYear()
  var current_hours = currentTimestamp.getHours()
  var current_minutes = currentTimestamp.getMinutes()

  const handleAddComment = () => {
        let cartlabelname='';
    let cartlabelid='';
    if(props.role==Roles.RoleOptions[0].value && appState.label_name.length>0){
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
    let comment = {
      study_code:
        appState.studyCode != undefined
          ? appState.studyCode
          : appState.ecs_data.study_code,
      doc_types: 'comments',
      cart_item_id: props.data.id,
      comment_type: 'ECS',
      comment_description: textAreaVal,
      is_task: task,
      user_id: appState.userdetails.displayName,
      user_role: props.role,
      label_name:cartlabelname,
      cart_label_id:cartlabelid
    }
    addECSRecommendations(comment).then(res => {
      comment['id'] = res.data.id;
      comment['created_by'] = res.data.created_by;
      comment["created_on"]=res.data.created_on;
      comment["_etag"] = res.data.etag[0]._etag;
      let commentFinal = individualComment
      //console.log('here at iterable', commentFinal, individualComment)
      let ic = individualComment
      handleTextArea('')
      handleTask(false)
      props.updateComments()
      ic.unshift(comment)
      handleIndivialComments([...ic]);
      appDispatch({ type: 'ECSCreatedInfo', payload: {'created_by':res.data.created_by, 'created_on':res.data.created_on} })
      appDispatch({
        type: 'ECSPageCountAdd',
        payload: { page_cmt_count: 1, page_cart_count: 0 }
      })
      appDispatch({
        type: 'ECSCheckCommentAdd',
        payload: { check_cmt_count: 1 }
      })
    })
  }
  const handleTaskChange = (e, { checked }, id) => {
    let editedComment = individualComment.find(c => c.id === id)
    let editedCommentIndex = individualComment.findIndex(c => c.id === id)
    if (editedComment && editedCommentIndex !== -1) {
      editedComment['is_task'] = checked
      // editedComment["date"] = Date.now();
      updateCRFRecommendations(editedComment).then(res => {
        editedComment['_etag'] = res.data.etag[0]['_etag'];
        console.log("in comments.js ecs etag",editedComment['_etag'],res.data.etag);
        let ic = individualComment
        ic[editedCommentIndex] = editedComment
        handleIndivialComments([...ic])
      })
    }
  }
  return (
    <>
      <div>
        <StyledBackground
          style={{ borderBottom: '1px blue solid' }}
        ></StyledBackground>

        {props &&
        props.role &&
        (props.role === Roles.RoleOptions[0].value ||
          props.labelStatus != 'Shopping') ? (
          <Grid>
            <Grid.Row>
              {/* <Grid.Column width={3}>
              <UserIcon name="user square" size="large" bordered></UserIcon>
            </Grid.Column> */}
              <Grid.Column width={16}>
                <TextArea
                  style={{
                    width: '100%',
                    height: '130%',
                    resize: 'none',
                    padding: '10px'
                  }}
                  placeholder='Enter your comments here'
                  onChange={handleTextAreaChange}
                  value={textAreaVal}
                ></TextArea>
              </Grid.Column>
            </Grid.Row>
            <Grid.Row style={{ marginTop: '3px' }}>
              <Grid.Column width={4}>
                {props &&
                props.role &&
                props.role === Roles.RoleOptions[0].value ? (
                  <React.Fragment>
                  <StyledCheckBox
                    onChange={handleCheckBoxChange}
                    value={task}
                    style={{ float: 'left', marginRight: '8px' }}
                    checked={task === true}
                  ></StyledCheckBox>
                  <b>Task</b>
                  </React.Fragment>
                ) : (
                  ''
                )}
                
              </Grid.Column>
              {/* <Grid.Column width={2} style={{paddingLeft:'0px'}}>
            {props && props.role && (props.role===Roles.RoleOptions[0].value) ? <b>Task</b> : ''}
            </Grid.Column> */}
              <Grid.Column width={12}>
                <Button
                  primary
                  disabled={textAreaVal === ''}
                  style={{ float: 'right' }}
                  onClick={handleAddComment}
                >
                  Add Comments
                </Button>
              </Grid.Column>
            </Grid.Row>
          </Grid>
        ) : (
          ''
        )}
        {individualComment.length > 0 ? (
          individualComment.map(comment =>
             (
              <Segment>
                <Grid>
                  <Grid.Row>
                    <Grid.Column width={2}>
                      <UserIcon
                        name='user square'
                        size='large'
                        bordered
                      ></UserIcon>
                    </Grid.Column>
                    <Grid.Column width={10}>
                      <Grid.Row>
                        <Grid.Column
                          width={16}
                          style={{ wordBreak: 'break-word' }}
                        >
                          <b style={{ color: '#0460A9' }}>{comment.user_id} </b>{' '}
                          <span style={{ color: '#8D8D8D' }}>
                            {comment.user_role}{' '}
                          </span>
                        </Grid.Column>
                      </Grid.Row>
                      <Grid.Row>
                      <Grid.Column
                        width={6}
                        style={{ wordBreak: 'break-word' }}
                      >
                        {comment.comment_description}
                      </Grid.Column>
                      <Grid.Column width={12} style={{ color: '#8D8D8D' }}>
                        {comment.label_name} | {dateFormatAmPm(comment.created_on)}
                      </Grid.Column>
                    </Grid.Row>
                    </Grid.Column>
                    <Grid.Column width={2}>
                      {/* <Radio toggle style={{ margin: "0 -10px"}} checked={comment.is_task} onChange={(e,data)=>handleTaskChange(e,data,comment.id)}></Radio> */}
                      <Radio
                        toggle
                        disabled={
                          props &&
                          props.role &&
                          props.role === Roles.RoleOptions[0].value
                            ? false
                            : true
                        }
                        checked={comment.is_task}
                        onChange={(e, data) =>
                          handleTaskChange(e, data, comment.id)
                        }
                      ></Radio>
                    </Grid.Column>
                    <Grid.Column width={2}>
                      <b>Task</b>
                    </Grid.Column>
                    {/* <Grid.Column width={2}>
                    {props && props.role && (props.role===Roles.RoleOptions[0].value) ? <Radio toggle style={{ margin: "0 -10px"}} checked={comment.is_task} onChange={(e,data)=>handleTaskChange(e,data,comment.id)}></Radio>: ''}
                    </Grid.Column>
                    <Grid.Column width={2}>
                    {props && props.role && (props.role===Roles.RoleOptions[0].value) ? <b>Task</b> : ''}
                    </Grid.Column> */}
                  </Grid.Row>
                </Grid>
              </Segment>
            )  
          )
        ) : (
          <Grid.Row>
            {' '}
            <Grid.Column width={16}>No comments found</Grid.Column>
          </Grid.Row>
        )}
      </div>
    </>
  )
}
