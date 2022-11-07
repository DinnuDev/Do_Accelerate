import React from "react";
import { Card, Icon, CardGroup, Grid } from "semantic-ui-react";
import Post from "../../Store/task.json";
import {
  Heading4,
  TaskSubHeading,
  TaskDescriptor,
  TaskCardLast,
} from "../../Components/Headings/headings";
import Donut from "./donut";
import UserText from "./userText";
import styled from "styled-components";
import ImgSampleIcon from "./ImageComponent";

const DivTaskTitle = styled.div`
  display: flex;
  position: relative;
  top: -1em;
  padding-left: 1px;
`;
const DivTaskId = styled.div`
  display: flex;
  position: relative;
  top: -0.8em;
  margin-left: 90px;
`;

const DivDonut = styled.div`
  display: flex;
  position: relative;
  top: 9em;
  margin-left: 105px;
`;

const DivTaskDetails = styled.div`
  display: flex;
  margin-top: 5px;
  padding-top: 25px;
`;

const DivTaskUserText = styled.div`
  position: relative;
  display: flex;
  top: -18px;
`;

const DivTaskName = styled.div`
  position: relative;
  padding-left: 6px;
  top: -1px;
`;

const DivTaskIcon = styled.div`
  position: relative;
  margin-left: 50px;
`;

const DivTaskInfo = styled.div`
  position: relative;
  //padding-left: 10px;
`;

const DivTaskDate = styled.div`
  position: relative;
  margin-left: 40px;
`;

const DivTasksDone = styled.div`
  position: relative;
  margin-left: 80px;
  top: 20px;
  float: left;
`;

const TaskCard = styled(Card)`
  &&&& {
    padding: 25px;
    margin-bottom: -11px;
    border-radius: 0px;
  }
`;

const TaskDiv = styled.div`
  border-top: 5px solid #0460a9;
`;

/*
Function name: GRIDTASK
Author: SURBHI N
Last Updated: 24.04.2020
Description: TASK CARD WITH GRID 
Parameters: -
*/
const renderProgress = (progress) => <strong>{progress}/5</strong>;
export default function GridTask() {
  return (
    <Grid>
      <Grid.Column
        width={16}
      >
        <TaskDiv>
          {Post.map((details, index) => (
            <CardGroup>
              <TaskCard fluid>
                <TaskCard.Content>
                  <Grid columns={3}>
                    {/* IMG Icon Component */}
                    <Grid.Column width={2}>
                      <ImgSampleIcon />
                    </Grid.Column>

                    {/*Description  */}
                    <Grid.Column width={10}>
                      <Grid.Column width={16}>
                        <Grid.Column width={6}>
                          <DivTaskTitle>
                            <TaskCard.Header>
                              <Heading4>{details.title}</Heading4>
                            </TaskCard.Header>
                          </DivTaskTitle>
                        </Grid.Column>
                        <Grid.Column width={10}>
                          <DivTaskId>
                            <TaskCard.Header>
                              <TaskSubHeading>{details.Id}</TaskSubHeading>
                            </TaskCard.Header>
                          </DivTaskId>
                        </Grid.Column>
                      </Grid.Column>
                      <Grid.Column width={16}>
                        <TaskCard.Meta>
                          <TaskDescriptor>{details.Description}</TaskDescriptor>
                        </TaskCard.Meta>
                      </Grid.Column>
                      {/* Task card last row */}
                      <Grid.Row>
                        <DivTaskDetails>
                          <DivTaskUserText>
                            <UserText id={details.Id}></UserText>

                            <DivTaskName>
                              <TaskCardLast>{details.Name}</TaskCardLast>
                            </DivTaskName>

                            <DivTaskIcon>
                              {details.info === "4 due date missed" ? (
                                <TaskCardLast>
                                  <Icon
                                    circular
                                    size="small"
                                    inverted
                                    color="orange"
                                    name="exclamation"
                                  ></Icon>
                                </TaskCardLast>
                              ) : (
                                  ""
                                )}
                              {details.info === "On time" ? (
                                <TaskCardLast>
                                  <Icon
                                    circular
                                    size="small"
                                    inverted
                                    color="green"
                                    name="check"
                                  ></Icon>
                                </TaskCardLast>
                              ) : (
                                  ""
                                )}
                              {details.info === "1 due date missed" ? (
                                <TaskCardLast>
                                  <Icon
                                    circular
                                    size="small"
                                    inverted
                                    color="red"
                                    name="exclamation"
                                  ></Icon>
                                </TaskCardLast>
                              ) : (
                                  ""
                                )}
                            </DivTaskIcon>

                            <DivTaskInfo>
                              <TaskCardLast>{details.info}</TaskCardLast>
                            </DivTaskInfo>

                            <DivTaskDate>
                              <TaskCardLast>
                                Complete By: {details.Date}
                              </TaskCardLast>
                            </DivTaskDate>
                          </DivTaskUserText>
                        </DivTaskDetails>
                      </Grid.Row>
                    </Grid.Column>

                    {/* Donut chart */}
                    <Grid.Column width={4}>
                      <Grid.Row>
                        <DivDonut>
                          <Donut
                            progress={details.Progress}
                            onRender={renderProgress}
                          />
                        </DivDonut>
                        </Grid.Row>
                        <Grid.Row>
                          <DivTasksDone><TaskCardLast>Tasks Done</TaskCardLast></DivTasksDone>
                        </Grid.Row>
                    </Grid.Column>
                  </Grid>
                </TaskCard.Content>
              </TaskCard>
            </CardGroup>
          ))}
        </TaskDiv>
      </Grid.Column>
    </Grid>
  );
}
