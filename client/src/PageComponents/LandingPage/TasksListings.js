import React from "react";
import { Card, Icon, CardGroup, Grid } from "semantic-ui-react";
import Post from "../../Store/task.json";
import {
    Heading4,
    Heading5,
    TaskSubHeading,
    TaskDescriptor
} from "../../Components/Headings/headings";
import Donut from "./donut";
import UserText from "./userText";
import styled from "styled-components";
import ImgSampleIcon from './ImageComponent';

const DivTaskTitle = styled.div`
display: flex;
position: relative;
top: -1em;
padding-left: 1px;
`
const DivTaskId = styled.div`
display: flex;
position: relative;
top: -0.8em;
margin-left: 90px;`

const DivTaskDescription = styled.div`
display: flex;
position: relative;
width: 80%;`

const DivDonut = styled.div`
display: flex; 
position: relative; 
top: 4em; 
margin-left: 605px;`

const DivTaskDetails = styled.div`
display: flex; 
margin-top: -40px;`

const DivTaskUserText = styled.div`
position: relative;
top: -18px;`

const DivTaskName = styled.div`
position: relative;
padding-left: 10px;`

const DivTaskIcon = styled.div`
position: relative; 
margin-left: 150px;`

const DivTaskInfo = styled.div`
position: relative;
padding-left: 10px;`

const DivTaskDate = styled.div`
position: relative;
margin-left: 150px;`

const TaskCard = styled(Card)`
&&&&{
    padding: 35px;
    margin-bottom: -11px;
    }`

const TaskDiv = styled.div`
    border-top: 5px solid #0460a9;
`;
const renderProgress = (progress) => <strong>{progress}/5</strong>;

//not using this task component - using grid task card
export default function Task(){
    return(
    <Grid >
        
<Grid.Column width={18}>
            <TaskDiv>{
                Post.map((details, index) => (
                    <CardGroup >
                        <TaskCard fluid>
                            <TaskCard.Content>
                                <div>
                                    <DivTaskTitle>
                                        <TaskCard.Header><Heading4>{details.title}</Heading4></TaskCard.Header>
                                    </DivTaskTitle>
                                    <DivTaskId>
                                        <TaskCard.Header><TaskSubHeading>{details.Id}</TaskSubHeading></TaskCard.Header>
                                    </DivTaskId>
                                </div>
                                <DivTaskDescription>
                                    <ImgSampleIcon />
                                    <TaskCard.Meta><TaskDescriptor>{details.Description}</TaskDescriptor></TaskCard.Meta>
                                </DivTaskDescription>
                                <TaskCard.Description>
                                    <DivDonut>
                                        <Donut
                                            progress={details.Progress}
                                            onRender={renderProgress}
                                        />
                                    </DivDonut>
                                    <DivTaskDetails>
                                        <DivTaskUserText>
                                            <UserText id={details.Id}></UserText>
                                        </DivTaskUserText>
                                        <DivTaskName>
                                            <TaskSubHeading>{details.Name}</TaskSubHeading>
                                        </DivTaskName>
                                        <DivTaskIcon>
                                            { details.info === "4 due date missed" ?
                                            <TaskSubHeading>
                                                <Icon circular size="small" inverted color="orange" name="exclamation"></Icon>
                                            </TaskSubHeading> : "" }
                                            { details.info === "On time" ?
                                            <TaskSubHeading>
                                                <Icon circular size="small" inverted color="green" name="check"></Icon>
                                            </TaskSubHeading> : "" }
                                            { details.info === "1 due date missed" ?
                                            <TaskSubHeading>
                                                <Icon circular size="small" inverted color="red" name="exclamation"></Icon>
                                            </TaskSubHeading> : "" }
                                        </DivTaskIcon>
                                        <DivTaskInfo>
                                            <TaskSubHeading>{details.info}</TaskSubHeading>
                                        </DivTaskInfo>
                                        <DivTaskDate>
                                            <TaskSubHeading>
                                                Complete By: {details.Date}
                                            </TaskSubHeading>
                                        </DivTaskDate>
                                    </DivTaskDetails>
                                    <Heading5>
                                    </Heading5>
                                </TaskCard.Description>
                                <TaskCard.Description>
                                </TaskCard.Description>
                            </TaskCard.Content>
                        </TaskCard>
                    </CardGroup>
                ))
            }
            </TaskDiv>
        </Grid.Column>
    </Grid>
)};
