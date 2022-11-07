import React, { Component } from "react";
import styled from "styled-components";
import { Container, Grid, Input } from 'semantic-ui-react';
import AccordianEdit from "./AccordianEdit";
import { PrimaryButton } from "../../Components/Button/ButtonCore";
import { Headers, RegularContent, SubHeader } from "../../Components/Typography/TypographyCore";
const TypoTittle = styled.div`

padding-bottom : 10px;
justify-content:space-around;
`
const AddssContainer = styled(Container)`
&&&{
   
    height: 1100px;
    background-color: #F4F5F8;
    padding-left : 20px;
    padding-top : 10px;
   
}
`
const ButtonContainer = styled.div`
padding-left : 320px;

`
const GridContainer = styled(Grid)`
&&& {
    padding-left : 20px;
    padding-top : 10px;
    padding-bottom : 40px;
}
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`

class EditSidebar extends Component {
    state = {
        asset: "",
        domain: "",
        asstvalue: false,
        domainvalue: false,
        isenable: false,
        enable: false
    };

    handleChange = e => {
        const { value, name } = e.target;
        let errasset = "";

        let errdomain = "";
        if (name === "asset") {
            if (value.length < 1) {
                this.setState({ asstvalue: true })
                this.setState({ isenable: true })
                errasset = <ErrorMsg>Input field should not be empty</ErrorMsg>
            }
            else {
                this.setState({ asstvalue: false })
                this.setState({ isenable: false })
            }
        }
        if (name === "domain") {
            if (value.length < 1) {
                this.setState({ domainvalue: true })
                this.setState({ enable: true })
                errdomain = <ErrorMsg>Input field should not be empty</ErrorMsg>
            } else {
                this.setState({ domainvalue: false })
                this.setState({ enable: false })
            }
        }
        this.setState({ [name]: value });
        this.setState({ errmsgasset: errasset });
        this.setState({ errmsgdomain: errdomain })
    };


    render() {
        const { asstvalue } = this.state
        const { domainvalue } = this.state

        return (
            <div>
                <GridContainer>
                    <Grid column={3} padded>
                        <Grid.Column width={10}>
                            <TypoTittle>
                                <Headers>Edit
                        {/* {this.props.head} */} Asseements
                        </Headers>
                            </TypoTittle>
                        </Grid.Column>
                        <Grid.Column width={10}>
                            <TypoTittle>
                                <Headers>Type name to Add</Headers>
                            </TypoTittle>
                        </Grid.Column>
                    </Grid> </GridContainer>
                <AddssContainer>
                    {/* <GridContainertwo> */}
                    <Grid columns="equal" padded>
                        <Grid.Row stretched>
                            <Grid.Column >
                                <TypoTittle><RegularContent>Asseements name *</RegularContent>
                                </TypoTittle>

                                <Input id={this.props.id}
                                    defaultValue={this.props.title}
                                    name="asset"
                                    ref={this.state.asset}
                                    onChange={this.handleChange}
                                    error={asstvalue}
                                ></Input> {this.state.errmsgasset}
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row stretched>
                            <Grid.Column >
                                <TypoTittle><RegularContent>Domain name *</RegularContent></TypoTittle>
                                <Input defaultValue={this.props.domain}
                                    name="domain"
                                    error={domainvalue}
                                    ref={this.state.domain}
                                    onChange={this.handleChange}></Input>{this.state.errmsgdomain}
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row stretched>
                            <Grid.Column>
                                <TypoTittle>
                                    <Headers>Map Protocal Section</Headers>
                                </TypoTittle>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row stretched>
                            <Grid.Column>
                                <AccordianEdit data={this.props.mapprotocal} />
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row stretched>
                            <ButtonContainer>
                                <PrimaryButton disabled={this.state.isenable || this.state.enable}
                                    small>Save</PrimaryButton>
                            </ButtonContainer>
                        </Grid.Row>
                    </Grid>
                    {/* </GridContainertwo> */}
                </AddssContainer>
            </div>
        )
    }
}

export default EditSidebar;