import React from "react";
import { Card, CardGroup, Icon, Progress } from "semantic-ui-react";
import PostData from "../../Store/study.json";
import { Heading5, StudySubHeading, Heading6 } from "../../Components/Headings/headings";
import { Grid } from "semantic-ui-react";
import styled from "styled-components";

const DivStudyDescription = styled.div`
padding: -2px;
position: relative;`

const DivStudyTaskDetails = styled.div`
display: flex;
position:relative;
bottom: -10px;
margin-bottom: -45px; 
padding-top: 7px;`

const DivStudyIcon = styled.div`
display: flex;`

const DivStudyTaskPending = styled.div`
position: relative;
display: flex;
top: -4em;
font-size: 8px;`

const DivStudyTaskComplete = styled.div`
position: relative;
display: flex;
top: -4em;
right: -2em;
font-size: 8px;`

const DivStudyHidden = styled.div`
margin-bottom: 15px;
visibility: hidden;`

const DivStudyCheck = styled.div`
display: flex;
position: relative;
bottom: -10px;
margin-bottom: -45px;
`

const DivStudyDate = styled.div`
position: relative;
display: flex;
top: -2.2em;`

const DivStudyProgress = styled.div`
padding-top: 10px;`

const StudyCard = styled(Card)`
&&&&{
padding: 15px;
margin-bottom: -11px;
border-radius: 0px;
}`

const StudyDiv = styled.div`
  border-top: 5px solid #0460a9;
`;

const HeaderDiv = styled.div`
border-bottom: 1px grey dashed;
width: 30%;
`;
const StudyHeader = styled.div`
&&&&{
  font-family: SegoeUI;
  font-size: 13px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.22;
  letter-spacing: 0.54px;
  text-align: left;
  color: #43465a;
}
`;

/*
Function name: STUDY
Author: SURBHI N
Last Updated: 24.04.2020
Description: COMPONENT FOR STUDY CARD WITH GRID
Parameters: -
*/

//study card component
export default function Study() {
  return(
  <Grid>
    <Grid.Column width={16}>
      <StudyDiv>
        {PostData.map((postDetails, index) => (
          <CardGroup>
            <StudyCard fluid >
              <StudyCard.Content>
                <StudyCard.Header>
                  <StudyHeader><HeaderDiv>{postDetails.Id}</HeaderDiv></StudyHeader>
                </StudyCard.Header>
                <StudyCard.Meta style={{ position: 'relative', top: '-14px' }}>
                  <StudySubHeading>{postDetails.StudyStatus}</StudySubHeading>
                </StudyCard.Meta>
                <StudyCard.Description>
                  <DivStudyDescription>
                    <Heading5>{postDetails.Description}</Heading5>
                  </DivStudyDescription>
                </StudyCard.Description>
                {/* If Tasks are there */}
                {postDetails.TasksPending !== "" ? (
                  <DivStudyTaskDetails>
                    <DivStudyIcon>
                      <Icon size="tiny" circular inverted color="red" name="exclamation"></Icon>
                    </DivStudyIcon>
                    <DivStudyTaskPending>
                      <Heading6>{postDetails.TasksPending}</Heading6>
                    </DivStudyTaskPending>
                    <DivStudyTaskComplete>
                      <Heading6>
                        <Icon size='tiny' circular inverted color="blue" name="tasks"></Icon>
                        {postDetails.TasksCompleted}
                      </Heading6>
                    </DivStudyTaskComplete>
                  </DivStudyTaskDetails>
                ) : (
                    ""
                  )}
                {/* checking both date and tasks */}
                {(postDetails.Date === "" && postDetails.TasksPending === "") ?
                  <DivStudyHidden>Hidden</DivStudyHidden> : ""}
                {/* checking the date */}
                {postDetails.Date !== "" ? (
                  <DivStudyCheck>
                    <DivStudyIcon>
                      <Icon
                        size="tiny"
                        circular
                        inverted
                        color="green"
                        name="check"
                      ></Icon>
                    </DivStudyIcon>
                    <DivStudyDate>
                      <Heading6>{postDetails.Date}</Heading6>
                    </DivStudyDate>
                  </DivStudyCheck>
                ) : (
                    ""
                  )}
                <DivStudyProgress>
                  <Progress
                    color="blue"
                    size="tiny"
                    percent={postDetails.Progress}
                  ></Progress>
                </DivStudyProgress>
                <Icon.Group size='small' >
                  <Icon flipped='horizontally' name='comment outline' />
                </Icon.Group>
              </StudyCard.Content>
            </StudyCard>
          </CardGroup>
        ))}
      </StudyDiv>
    </Grid.Column>
  </Grid>
)};
