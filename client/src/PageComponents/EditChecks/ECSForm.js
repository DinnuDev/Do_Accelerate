import React, {useState, useEffect, useContext} from 'react';
import {
    Grid,
    Segment,
    Radio,
    Icon,
    Input,
    Dropdown,
    Tab,
    Container
  } from "semantic-ui-react";
import styled from "styled-components";
import { StyledCheckBox } from "../../Components/Forms/FormFields";
import { TopBorderedGrid } from "../../Components/Grids/Grids";
import {getCRFPreviewDetails} from '../../Services/CRFServices';
import { AppContext } from '../../Store/AppContext';


export default function ECSForm({closeFullscreen}){
    const { appState } = useContext(AppContext);
    const [closePopup, setClosePopup] = useState(false);
    const [isopen, setisopen] = useState(false);
    const [flag, setFlag] = useState(0);
    const appdata = JSON.parse(localStorage.getItem('ecsdata'));
    const [formData, setformData] = useState({})

    useEffect( ()=>{
      const studyCode =  typeof appState.ecs_data != 'undefined' ? appState.ecs_data.study_code : appdata.studyCode;
      const formoid = typeof appState.ecs_data != 'undefined' ? appState.ecs_data.FormOID : appdata.formoid;
      getCRFPreviewDetails(studyCode, formoid).then( res =>{
        if(res.data.results){
        setformData(res.data.results)
        }
      })
    }, []);
    const StyledDropdown = styled(Dropdown)`
        &&&& {
            color: #0460a9;

            border-radius: 0;
        }

        &.ui.fluid.selection.dropdown {
            min-height: 0;

            height: 18px;

            width: 10px;

            line-height: 1px;
        }

        &.ui.fluid.dropdown > .dropdown.icon {
            top: 4px;
        }

        &.ui.selection.active.dropdown .menu {
        }
        `;
    const options = [
        { key: "screening", text: "Screening", value: "screening" },
        { key: "medicalHistory", text: "Medical History", value: "medicalHistory" },
        { key: "visit1", text: "Visit 1", value: "visit1" },
        { key: "visit2", text: "Visit 2", value: "visit2" },
        { key: "visit3", text: "Visit 3", value: "visit3" },
        { key: "visit4", text: "Visit 4", value: "visit4" },
      ];
      
    const StyledInput = styled(Input)`
        &.ui.input > input {
            border-radius: 0px;
        }
    `;

    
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

    const CommentIcon = styled(Icon)`
        color: #5291dd;
        cursor: pointer;
    `;

    const TextStyle = styled.span`
        font-size: 10px;
    `;
      
    const StyledInfo = styled(Icon)`
        &&&& {
          border: 1px solid #bce0fd;
          color: #0460a9;
          margin-top: 5px;
          margin-right: 10px;
        }
        cursor: pointer;
      `;

const Heading = styled.div`
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  font: Semibold 18px/24px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;

const SubHead = styled.div`
  text-align: left;
  font-size: 14px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;

const SubHeading = styled.div`
  text-align: left;
  font-size: 10px;
  font-weight: regular;
  font: Regular 16px/21px Segoe UI;
  letter-spacing: 0px;
  color: #000000;
  opacity: 1;
`;


const Title = styled.div`
  font-size: 16px;

  text-align: left;
  font: Semibold 22px/30px Segoe UI;
  letter-spacing: 0px;
  color: #0460a9;
  opacity: 1;
`;

const TitleStyle = styled.span`
  font-size: 13px;
`;
const ContentWrapper = styled(Container)`
   {
    &&&& {
      margin: 85px 0 0 0;
      padding-top: 10px;
      @media (min-width: 1200px) {
        width: 1200px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media only screen and (max-width: 991px) and (min-width: 768px) {
        width: 608px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media only screen and (max-width: 1199px) and (min-width: 992px) {
        width: 886px;
        margin-left: auto !important;
        margin-right: auto !important;
      }
    }
  }
`

const closeForm = () => {
    //crfData();
    setClosePopup(false);
    setisopen(false);
    closeFullscreen();
    //setNewWidth(false);
  };

  const back = () => {
    let flagg = 0;
    setFlag(flagg);
  };
  const submit = () => {
    let flagg = 1;
    setFlag(flagg);
  };

  const segment = () => {
    let flagg = 2;
    setFlag(flagg);
  };


    return( 
        <ContentWrapper>
            <div style={{margin: '2%'}}>
            <TopBorderedGrid style={{padding: "2% 3%"}}>
              <StyledBackground
                style={{
                  borderBottom: "0.5px #0460A9 solid",
                  padding: "inherit",
                }}
                >
                <Grid>
                  <Grid.Row
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "-webkit-fill-available",
                      color: "#0460A9",
                    }}
                  >
                    <Title>{appdata.formoid} - FORMOID</Title>
                    <CloseButton
                      name="close"
                      size="small"
                      circular
                      onClick={() => closeForm()}
                    />
                  </Grid.Row>

                  <Grid.Row style={{ marginTop: "-15px", paddingTop:"0px" }}>
                    Demographics
                  </Grid.Row>
                 
                </Grid>
              </StyledBackground>
               <Segment
                    onClick={submit}
                    style={{
                      width: "108%",
                      
                      backgroundColor: "#FAFAFA",
                      marginTop: "30px",
                      borderRadius: "0px",
                    }}
                  > 
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={4}>
                          <Heading>Age</Heading>
                        </Grid.Column>
                        <Grid.Column width={10} style={{ display: "flex" }}>
                           <StyledInfo
                            style={{ marginLeft: "5px" }}
                            name="info"
                            circular
                            size="tiny"
                          ></StyledInfo>
                        </Grid.Column>
                        
                      </Grid.Row>
                    </Grid>
                </Segment>
            
                <Segment
                    style={{
                      width: "108%",
                      
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={4}>
                          <Heading>Age Unit</Heading>
                        </Grid.Column>
                        <Grid.Column width={10} style={{ display: "flex" }}>
                          
                        </Grid.Column>
                        <Grid.Column width={2}>
                          
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                     
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row
                        style={{
                          display: "flex",
                        }}
                      >
                        <Grid.Column width={2}>
                          <Heading>Sex</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={12}
                          style={{
                            display: "flex",
                            justifyContent: "space-around",
                          }}
                        >
                          <Radio label="Male" name="radioGroup" value="this" />

                         
                        </Grid.Column>
                        <Grid.Column width={2}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Grid>
                    <Grid.Row>
                      <SubHead>If "male", record all criterion not met</SubHead>
                    </Grid.Row>
                  </Grid>
                  <Segment
                    style={{
                      width: "108%",
                    
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={4}>
                          <Heading>Country</Heading>
                        </Grid.Column>
                        <Grid.Column width={7}>
                         
                        </Grid.Column>
                        <Grid.Column width={4} style={{ display: "flex" }}>
                          <SubHeading>Values-Japan,India,USA</SubHeading>
                        </Grid.Column>
                        <Grid.Column>
                          
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                    
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row
                        style={{
                          display: "flex",
                          width: "-webkit-fill-available",
                        }}
                      >
                        <Grid.Column width={4} style={{ display: "flex" }}>
                          <Heading>Ethinicity</Heading>
                        </Grid.Column>
                        <Grid.Column width={7}>
                          <StyledInput
                            style={{ width: "75%", height: "10px" }}
                          />
                        </Grid.Column>
                        <Grid.Column width={4}>
                          <SubHeading>
                            Values-African, Asian, Indian, Japanese
                          </SubHeading>
                        </Grid.Column>

                        <Grid.Column width={1}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                     
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={2}>
                          <Heading> Race</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={12}
                          style={{
                            display: "flex",
                            justifyContent: "space-around",
                          }}
                        >
                          <StyledCheckBox />
                          Values-
                        </Grid.Column>
                        <Grid.Column width={2}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Grid>
                    <Grid.Row>
                      <SubHead>
                        Label Content Lorem Ipsum dollar sit amet
                      </SubHead>
                    </Grid.Row>
                  </Grid>
                  <Segment
                    style={{
                      width: "108%",
                    
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={14}>
                          <Heading>E2b Country</Heading>
                        </Grid.Column>
                        <Grid.Column width={2}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                     
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={4}>
                          <Heading>E2b Country</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={8}
                          style={{ display: "flex", justifyContent: "center" }}
                        >
                          <StyledInput
                            style={{ width: "10px", height: "10px" }}
                          ></StyledInput>

                          <StyledInput
                            style={{
                              width: "10px",
                              height: "10px",
                              marginLeft: "35px",
                            }}
                          ></StyledInput>
                        </Grid.Column>
                        <Grid.Column width={4}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                   
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row
                        style={{
                          display: "flex",
                          width: "-webkit-fill-available",
                        }}
                      >
                        <Grid.Column width={4}>
                          <Heading>E2bCountry</Heading>
                        </Grid.Column>
                        <Grid.Column width={10}>
                          <StyledDropdown
                            multiple
                            selection
                            options={options}
                            width="mini"
                            basic
                            style={{ width: "1%", height: "60%" }}
                          />
                        </Grid.Column>
                        <Grid.Column width={2}>
                          
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Grid>
                    <Grid.Row>
                      <SubHead>
                        Label Content Lorem Ipsum dollar sit amet
                      </SubHead>
                    </Grid.Row>
                  </Grid>
                  <Segment
                    style={{
                      width: "108%",
                     
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid>
                      <Grid.Row
                        style={{
                          display: "flex",
                          width: "-webkit-fill-available",
                        }}
                      >
                        <Grid.Column width={4}>
                          <Heading>Lorem Ipsum</Heading>
                        </Grid.Column>
                        <Grid.Column width={10} style={{ display: "flex" }}>
                          <StyledInput
                            style={{ width: "50%", height: "10px" }}
                          />
                        </Grid.Column>
                        <Grid.Column width={2}>
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      width: "108%",
                      
                      backgroundColor: "#FAFAFA",
                      marginTop: "10px",
                      borderRadius: "0px",
                    }}
                  >
                    <Grid.Row
                      style={{
                        display: "flex",
                        width: "-webkit-fill-available",
                      }}
                    >
                      <Heading> Logline Field</Heading>
                    </Grid.Row>

                    <Grid.Row
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "inherit",
                      }}
                    >
                      <Grid.Column width={3}>
                        <Heading>
                          Test Name
                          
                        </Heading>
                      </Grid.Column>
                      <Grid.Column width={3}>
                        <Heading>
                          Position{" "}
                          
                        </Heading>
                      </Grid.Column>
                      <Grid.Column width={3}>
                        <Heading>
                          Result{" "}
                         
                        </Heading>
                      </Grid.Column>
                      <Grid.Column width={3}>
                        <Heading>
                          Unit{" "}
                          
                        </Heading>
                      </Grid.Column>
                      <Grid.Column width={3}>
                        <Heading>
                          Method Of Test{" "}
                          
                        </Heading>
                      </Grid.Column>
                    </Grid.Row>

                    <Grid.Row style={{ display: "flex", marginTop: "inherit" }}>
                      <Grid.Column width={2}>
                        <TextStyle> Height </TextStyle>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "37px" }}>
                        <Grid.Row>
                          <TextStyle> Sitting</TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Standing </TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Supine </TextStyle>
                        </Grid.Row>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      &nbsp; &nbsp;
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      <Grid.Column width={4} style={{ marginLeft: "25px" }}>
                        <TextStyle>Pulse oximeter</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "20px" }}
                      >
                        <Radio />
                        <TextStyle>Yes</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "40px" }}
                      >
                        <Radio />
                        <TextStyle>No</TextStyle>
                      </Grid.Column>
                    </Grid.Row>

                    <Grid.Row style={{ display: "flex", marginTop: "inherit" }}>
                      <Grid.Column width={2}>
                        <TextStyle> Weight </TextStyle>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "35px" }}>
                        <Grid.Row>
                          <TextStyle> Sitting</TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Standing </TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Supine </TextStyle>
                        </Grid.Row>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      &nbsp; &nbsp;
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      <Grid.Column width={4} style={{ marginLeft: "25px" }}>
                        <TextStyle>Pulse oximeter</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "20px" }}
                      >
                        <Radio />
                        <TextStyle>Yes</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "40px" }}
                      >
                        <Radio />
                        <TextStyle>No</TextStyle>
                      </Grid.Column>
                    </Grid.Row>

                    <Grid.Row style={{ display: "flex", marginTop: "inherit" }}>
                      <Grid.Column width={2}>
                        <TextStyle> Temperature </TextStyle>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <Grid.Row>
                          <TextStyle> Sitting</TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Standing </TextStyle>
                        </Grid.Row>
                        <Grid.Row>
                          <TextStyle> Supine </TextStyle>
                        </Grid.Row>
                      </Grid.Column>
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      &nbsp; &nbsp;
                      <Grid.Column width={2} style={{ marginLeft: "10px" }}>
                        <StyledInput
                          style={{ width: "60px", height: "18px" }}
                        />
                      </Grid.Column>
                      <Grid.Column width={4} style={{ marginLeft: "25px" }}>
                        <TextStyle>Pulse oximeter</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "20px" }}
                      >
                        <Radio />
                        <TextStyle>Yes</TextStyle>
                      </Grid.Column>
                      <Grid.Column
                        width={2}
                        style={{ display: "flex", marginLeft: "40px" }}
                      >
                        <Radio />
                        <TextStyle>No</TextStyle>
                      </Grid.Column>
                    </Grid.Row>
                  </Segment>
                  
                  <Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "108%",
                      borderRadius: "0px",
                      marginTop: "10px"
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6}>
                          <Heading> View Restrictions</Heading>
                        </Grid.Column>
                        <Grid.Column width={6}>
                          <TitleStyle>{formData.ViewRestrictions}</TitleStyle>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  
                  <Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "108%",
                      borderRadius: "0px",
                      marginTop: "10px"
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6}>
                          <Heading> Entry Restrictions</Heading>
                        </Grid.Column>
                        <Grid.Column width={6}>
                              <TitleStyle> {formData.EntryRestrictions}</TitleStyle>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "108%",
                      borderRadius: "0px",
                      marginTop: "10px"
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={6}>
                          <Heading>Coder Configuration</Heading>
                        </Grid.Column>
                        <Grid.Column width={6}>
                          <TitleStyle> {formData.CoderConfiguration}</TitleStyle>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    onClick={segment}
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "108%",
                      borderRadius: "0px",
                      marginTop: "10px"
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={12}>
                          <Heading>Form Level Dynamic Requirements</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  <Segment
                    style={{
                      backgroundColor: "#F1F9FF",
                      border: "1px solid #BCE0FD",
                      width: "108%",
                      borderRadius: "0px",
                      marginTop: "10px"
                    }}
                  >
                    <Grid>
                      <Grid.Row>
                        <Grid.Column width={12}>
                          <Heading> Form Level Comments</Heading>
                        </Grid.Column>
                        <Grid.Column
                          width={4}
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                        
                        </Grid.Column>
                      </Grid.Row>
                    </Grid>
                  </Segment>
                  </TopBorderedGrid>
                  </div> 
                  </ContentWrapper>       
                 
                 
    )
}